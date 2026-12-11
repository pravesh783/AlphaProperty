<?php
declare(strict_types=1);

require __DIR__ . '/db.php';

if (!ph_is_admin()) {
    ph_json(['success' => false, 'message' => 'Unauthorized'], 401);
}

['pdo' => $pdo] = ph_db();

$rawState = trim((string) ($_GET['submission_state'] ?? 'submitted'));
$submissionState = ($rawState === 'incomplete' || $rawState === 'all') ? $rawState : 'submitted';

if ($submissionState === 'all') {
    $rows = $pdo->query('SELECT * FROM enquiries ORDER BY id DESC LIMIT 1000')->fetchAll();
} else {
    $stmt = $pdo->prepare('SELECT * FROM enquiries WHERE submission_state = ? ORDER BY id DESC LIMIT 1000');
    $stmt->execute([$submissionState]);
    $rows = $stmt->fetchAll();
}

$filename = $submissionState === 'incomplete'
    ? 'property-haven-incomplete-drafts.csv'
    : 'property-haven-submitted-leads.csv';

header('Content-Type: text/csv; charset=UTF-8');
header("Content-Disposition: attachment; filename=\"$filename\"");

$out = fopen('php://output', 'wb');
fputcsv($out, [
    'ID',
    'Submission State',
    'Name',
    'Phone',
    'Email',
    'City',
    'Message',
    'Project Interest',
    'Purpose',
    'Budget',
    'Timeline',
    'Financing',
    'Requested Document',
    'Form Type',
    'Status',
    'Notes',
    'Created At',
    'Updated At',
]);
foreach ($rows as $r) {
    fputcsv($out, [
        $r['id'],
        $r['submission_state'] ?? 'submitted',
        $r['name'],
        $r['phone'],
        $r['email'],
        $r['city'],
        $r['message'] ?? '',
        $r['project_interest'] ?? '',
        $r['purpose'] ?? '',
        $r['budget'] ?? '',
        $r['timeline'] ?? '',
        $r['financing'] ?? '',
        $r['requested_document'],
        $r['form_type'],
        $r['status'],
        $r['notes'],
        $r['created_at'],
        $r['updated_at'] ?? $r['created_at'],
    ]);
}
fclose($out);
