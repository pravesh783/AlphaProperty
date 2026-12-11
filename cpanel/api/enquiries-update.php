<?php
declare(strict_types=1);

require __DIR__ . '/db.php';

if (!ph_is_admin()) {
    ph_json(['success' => false, 'message' => 'Unauthorized'], 401);
}

$raw = file_get_contents('php://input');
$body = is_string($raw) && $raw !== '' ? (json_decode($raw, true) ?: []) : [];
$action = (string) ($body['_action'] ?? 'update');
$id = (int) ($body['id'] ?? $_GET['id'] ?? 0);

if ($action === 'delete' || strtoupper($_SERVER['REQUEST_METHOD'] ?? '') === 'DELETE') {
    ph_json(['success' => false, 'message' => 'Deleting enquiries is disabled.'], 405);
}

if ($id <= 0) {
    ph_json(['success' => false, 'message' => 'Invalid enquiry ID.'], 400);
}

['pdo' => $pdo, 'driver' => $driver] = ph_db();

$validStatuses = ['new', 'contacted', 'site_visit', 'closed'];
$existingStmt = $pdo->prepare('SELECT * FROM enquiries WHERE id = ?');
$existingStmt->execute([$id]);
$existing = $existingStmt->fetch();

if (!$existing) {
    ph_json(['success' => false, 'message' => 'Enquiry not found.'], 404);
}

$nextStatus = $existing['status'];
if (isset($body['status'])) {
    $st = (string) $body['status'];
    if (!in_array($st, $validStatuses, true)) {
        ph_json(['success' => false, 'message' => 'Invalid status value.'], 422);
    }
    $nextStatus = $st;
}

$nextNotes = isset($body['notes']) ? mb_substr((string) $body['notes'], 0, 1000) : (string) $existing['notes'];
$nowExpr = $driver === 'mysql' ? 'CURRENT_TIMESTAMP' : "datetime('now')";

$upd = $pdo->prepare("UPDATE enquiries SET status = ?, notes = ?, updated_at = $nowExpr WHERE id = ?");
$upd->execute([$nextStatus, $nextNotes, $id]);

$existingStmt->execute([$id]);
$updated = $existingStmt->fetch();

ph_json(['success' => true, 'enquiry' => $updated]);
