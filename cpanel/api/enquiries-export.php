<?php
declare(strict_types=1);

require __DIR__ . '/db.php';

if (!ph_is_admin()) {
    ph_json(['success' => false, 'message' => 'Unauthorized'], 401);
}

['pdo' => $pdo] = ph_db();
$rows = $pdo->query('SELECT * FROM enquiries ORDER BY id DESC LIMIT 1000')->fetchAll();

header('Content-Type: text/csv; charset=UTF-8');
header('Content-Disposition: attachment; filename="property-haven-enquiries.csv"');

$out = fopen('php://output', 'wb');
fputcsv($out, ['ID', 'Name', 'Phone', 'Email', 'City', 'Project Interest', 'Purpose', 'Budget', 'Timeline', 'Financing', 'Requested Document', 'Form Type', 'Status', 'Notes', 'Created At']);
foreach ($rows as $r) {
    fputcsv($out, [
        $r['id'],
        $r['name'],
        $r['phone'],
        $r['email'],
        $r['city'],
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
    ]);
}
fclose($out);
