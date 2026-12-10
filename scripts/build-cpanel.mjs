import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, execSync } from 'node:child_process';

const root = process.cwd();
const stageDir = path.join(root, '.cpanel-stage');
const outDist = path.join(root, 'cpanel-dist');
const outZip = path.join(root, 'propertyhaven-cpanel-upload.zip');

function copyDir(src, dst, skipSet = new Set()) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skipSet.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d, skipSet);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

try {
  fs.rmSync(stageDir, { recursive: true, force: true });
  fs.rmSync(outDist, { recursive: true, force: true });
  fs.rmSync(outZip, { force: true });

  fs.mkdirSync(stageDir, { recursive: true });

  // Copy project sources excluding src/app/api (PHP replaces Node API routes on cPanel)
  copyDir(path.join(root, 'src'), path.join(stageDir, 'src'), new Set(['api']));
  copyDir(path.join(root, 'public'), path.join(stageDir, 'public'));
  for (const file of ['package.json', 'tsconfig.json', 'next.config.ts']) {
    fs.copyFileSync(path.join(root, file), path.join(stageDir, file));
  }

  // Link node_modules without duplicating files
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(stageDir, 'node_modules'), 'junction');

  const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');
  execFileSync(process.execPath, [nextBin, 'build'], {
    cwd: stageDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      NEXT_EXPORT: 'true',
      NEXT_PUBLIC_API_MODE: 'php'
    }
  });

  copyDir(path.join(stageDir, 'out'), outDist);
  copyDir(path.join(root, 'cpanel'), outDist);

  // Create ready-to-upload zip for cPanel File Manager (include dotfiles like .htaccess,
  // using forward slashes and file-only entries so Linux unzip never sets 0000 dir modes)
  if (process.platform === 'win32') {
    const psScript = [
      'Add-Type -AssemblyName System.IO.Compression',
      'Add-Type -AssemblyName System.IO.Compression.FileSystem',
      `$src = (Resolve-Path '${outDist}').Path`,
      `$zipPath = '${outZip}'`,
      'if (Test-Path $zipPath) { Remove-Item -Force $zipPath }',
      '$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)',
      'try {',
      '  Get-ChildItem -LiteralPath $src -Recurse -File -Force | ForEach-Object {',
      '    $rel = $_.FullName.Substring($src.Length).TrimStart("\\", "/").Replace("\\", "/")',
      '    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null',
      '  }',
      '} finally {',
      '  $zip.Dispose()',
      '}'
    ].join('; ');
    execFileSync('powershell', ['-NoProfile', '-Command', psScript], { stdio: 'inherit' });
  }

  console.log('\ncPanel package ready:');
  console.log('  Folder:', outDist);
  if (fs.existsSync(outZip)) {
    const mb = (fs.statSync(outZip).size / (1024 * 1024)).toFixed(2);
    console.log(`  Zip:    ${outZip} (${mb} MB)`);
  }
} finally {
  fs.rmSync(stageDir, { recursive: true, force: true });
}
