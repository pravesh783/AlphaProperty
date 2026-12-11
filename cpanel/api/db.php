<?php
declare(strict_types=1);

function ph_config(): array
{
    static $cfg = null;
    if ($cfg === null) {
        $cfg = require __DIR__ . '/config.php';
    }
    return $cfg;
}

function ph_json(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function ph_is_admin(): bool
{
    $cfg = ph_config();
    $expected = (string) ($cfg['ADMIN_ACCESS_KEY'] ?? '');
    $provided = (string) ($_SERVER['HTTP_X_ADMIN_KEY'] ?? '');
    if ($expected === '' || $provided === '') {
        return false;
    }
    return hash_equals($expected, $provided);
}

function ph_db(): array
{
    static $conn = null;
    if ($conn !== null) {
        return $conn;
    }

    $cfg = ph_config();
    $dbName = (string) ($cfg['DB_NAME'] ?? '');

    if ($dbName !== '' && $dbName !== 'YOUR_CPANEL_DB_NAME') {
        $dsn = sprintf(
            'mysql:host=%s;dbname=%s;charset=utf8mb4',
            $cfg['DB_HOST'] ?? 'localhost',
            $dbName
        );
        $pdo = new PDO($dsn, (string) $cfg['DB_USER'], (string) $cfg['DB_PASS'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS enquiries (
                id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(120) NOT NULL DEFAULT '',
                phone VARCHAR(20) NOT NULL DEFAULT '',
                email VARCHAR(160) NOT NULL DEFAULT '',
                city VARCHAR(100) NOT NULL DEFAULT '',
                message VARCHAR(1000) NOT NULL DEFAULT '',
                project_interest VARCHAR(120) NOT NULL DEFAULT 'Property Haven',
                purpose VARCHAR(80) NOT NULL DEFAULT '',
                budget VARCHAR(80) NOT NULL DEFAULT '',
                timeline VARCHAR(80) NOT NULL DEFAULT '',
                financing VARCHAR(80) NOT NULL DEFAULT '',
                requested_document VARCHAR(120) NOT NULL DEFAULT 'General Enquiry',
                form_type VARCHAR(80) NOT NULL DEFAULT 'Website Enquiry',
                status VARCHAR(24) NOT NULL DEFAULT 'new',
                submission_state VARCHAR(24) NOT NULL DEFAULT 'submitted',
                draft_token VARCHAR(64) NOT NULL DEFAULT '',
                draft_opted_in TINYINT(1) NOT NULL DEFAULT 0,
                notes TEXT NOT NULL,
                ip_address VARCHAR(64) NOT NULL DEFAULT '',
                user_agent VARCHAR(240) NOT NULL DEFAULT '',
                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX idx_status (status),
                INDEX idx_submission_state (submission_state),
                INDEX idx_draft_token (draft_token),
                INDEX idx_created_at (created_at)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");

        $existingCols = [];
        foreach ($pdo->query('SHOW COLUMNS FROM enquiries')->fetchAll() as $colRow) {
            $existingCols[$colRow['Field']] = true;
        }
        $missingCols = [
            'message' => "VARCHAR(1000) NOT NULL DEFAULT '' AFTER city",
            'project_interest' => "VARCHAR(120) NOT NULL DEFAULT 'Property Haven' AFTER message",
            'purpose' => "VARCHAR(80) NOT NULL DEFAULT '' AFTER project_interest",
            'budget' => "VARCHAR(80) NOT NULL DEFAULT '' AFTER purpose",
            'timeline' => "VARCHAR(80) NOT NULL DEFAULT '' AFTER budget",
            'financing' => "VARCHAR(80) NOT NULL DEFAULT '' AFTER timeline",
            'submission_state' => "VARCHAR(24) NOT NULL DEFAULT 'submitted' AFTER status",
            'draft_token' => "VARCHAR(64) NOT NULL DEFAULT '' AFTER submission_state",
            'draft_opted_in' => "TINYINT(1) NOT NULL DEFAULT 0 AFTER draft_token",
            'updated_at' => "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at",
        ];
        foreach ($missingCols as $colName => $colDef) {
            if (!isset($existingCols[$colName])) {
                $pdo->exec("ALTER TABLE enquiries ADD COLUMN `$colName` $colDef");
            }
        }

        $conn = ['pdo' => $pdo, 'driver' => 'mysql'];
        return $conn;
    }

    $dataDir = dirname(__DIR__) . '/data';
    if (!is_dir($dataDir)) {
        mkdir($dataDir, 0750, true);
    }
    $pdo = new PDO('sqlite:' . $dataDir . '/propertyhaven.db', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL DEFAULT '',
            phone TEXT NOT NULL DEFAULT '',
            email TEXT NOT NULL DEFAULT '',
            city TEXT NOT NULL DEFAULT '',
            message TEXT NOT NULL DEFAULT '',
            project_interest TEXT NOT NULL DEFAULT 'Property Haven',
            purpose TEXT NOT NULL DEFAULT '',
            budget TEXT NOT NULL DEFAULT '',
            timeline TEXT NOT NULL DEFAULT '',
            financing TEXT NOT NULL DEFAULT '',
            requested_document TEXT NOT NULL DEFAULT 'General Enquiry',
            form_type TEXT NOT NULL DEFAULT 'Website Enquiry',
            status TEXT NOT NULL DEFAULT 'new',
            submission_state TEXT NOT NULL DEFAULT 'submitted',
            draft_token TEXT NOT NULL DEFAULT '',
            draft_opted_in INTEGER NOT NULL DEFAULT 0,
            notes TEXT NOT NULL DEFAULT '',
            ip_address TEXT NOT NULL DEFAULT '',
            user_agent TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL DEFAULT (datetime('now')),
            updated_at TEXT NOT NULL DEFAULT (datetime('now'))
        );
    ");

    $conn = ['pdo' => $pdo, 'driver' => 'sqlite'];
    return $conn;
}
