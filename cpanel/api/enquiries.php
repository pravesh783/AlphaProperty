<?php
declare(strict_types=1);

require __DIR__ . '/db.php';

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $payload = [];
    if (is_string($raw) && $raw !== '' && str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            $payload = $decoded;
        }
    } else {
        $payload = $_POST;
    }

    if (trim((string) ($payload['botcheck'] ?? '')) !== '') {
        ph_json(['success' => true]);
    }

    $name = mb_substr(trim((string) ($payload['name'] ?? '')), 0, 120);
    $digits = preg_replace('/\D+/', '', (string) ($payload['phone'] ?? '')) ?? '';
    $phone = strlen($digits) >= 10 ? substr($digits, -10) : $digits;
    $email = mb_substr(trim((string) ($payload['email'] ?? '')), 0, 160);
    $city = mb_substr(trim((string) ($payload['city'] ?? '')), 0, 100);
    $projectInterest = mb_substr(trim((string) ($payload['project_interest'] ?? $payload['projectInterest'] ?? 'Property Haven')), 0, 120);
    $purpose = mb_substr(trim((string) ($payload['purpose'] ?? '')), 0, 80);
    $budget = mb_substr(trim((string) ($payload['budget'] ?? '')), 0, 80);
    $timeline = mb_substr(trim((string) ($payload['timeline'] ?? '')), 0, 80);
    $financing = mb_substr(trim((string) ($payload['financing'] ?? '')), 0, 80);
    $requestedDoc = mb_substr(
        trim((string) ($payload['requested_document'] ?? $payload['requestedDocument'] ?? 'General Enquiry')),
        0,
        120
    );
    $formType = mb_substr(
        trim((string) ($payload['form_type'] ?? $payload['formType'] ?? 'Website Enquiry')),
        0,
        80
    );

    if (mb_strlen($name) < 2) {
        ph_json(['success' => false, 'field' => 'name', 'message' => 'Please enter your full name (at least 2 characters).'], 422);
    }
    if (!preg_match('/^[6-9]\d{9}$/', $phone)) {
        ph_json(['success' => false, 'field' => 'phone', 'message' => 'Please enter a valid 10-digit Indian mobile number.'], 422);
    }
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        ph_json(['success' => false, 'field' => 'email', 'message' => 'Please enter a valid email address.'], 422);
    }
    if ($city !== '' && mb_strlen($city) < 2) {
        ph_json(['success' => false, 'field' => 'city', 'message' => 'Please enter a valid city name.'], 422);
    }

    $ip = mb_substr((string) ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? ''), 0, 64);
    $ua = mb_substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 240);

    try {
        ['pdo' => $pdo] = ph_db();
        $stmt = $pdo->prepare(
            'INSERT INTO enquiries (name, phone, email, city, project_interest, purpose, budget, timeline, financing, requested_document, form_type, status, notes, ip_address, user_agent)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $name,
            $phone,
            $email,
            $city,
            $projectInterest !== '' ? $projectInterest : 'Property Haven',
            $purpose,
            $budget,
            $timeline,
            $financing,
            $requestedDoc !== '' ? $requestedDoc : 'General Enquiry',
            $formType !== '' ? $formType : 'Website Enquiry',
            'new',
            '',
            $ip,
            $ua,
        ]);

        $id = (int) $pdo->lastInsertId();
        ph_json(['success' => true, 'id' => $id]);
    } catch (Throwable $e) {
        ph_json(['success' => false, 'message' => 'Unable to save your enquiry right now.'], 500);
    }
}

if ($method === 'GET') {
    if (!ph_is_admin()) {
        ph_json(['success' => false, 'message' => 'Unauthorized'], 401);
    }

    try {
        ['pdo' => $pdo] = ph_db();
        $status = trim((string) ($_GET['status'] ?? 'all'));
        $search = trim((string) ($_GET['search'] ?? ''));
        $limit = min(max((int) ($_GET['limit'] ?? 200), 1), 1000);

        $clauses = [];
        $params = [];

        if ($status !== '' && $status !== 'all') {
            $clauses[] = 'status = ?';
            $params[] = $status;
        }
        if ($search !== '') {
            $q = '%' . $search . '%';
            $clauses[] = '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR city LIKE ? OR project_interest LIKE ? OR purpose LIKE ? OR budget LIKE ? OR requested_document LIKE ?)';
            array_push($params, $q, $q, $q, $q, $q, $q, $q, $q);
        }

        $where = count($clauses) > 0 ? ('WHERE ' . implode(' AND ', $clauses)) : '';
        $sql = "SELECT * FROM enquiries $where ORDER BY id DESC LIMIT $limit";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $enquiries = $stmt->fetchAll();

        $counts = ['total' => 0, 'new' => 0, 'contacted' => 0, 'site_visit' => 0, 'closed' => 0];
        $cRows = $pdo->query('SELECT status, COUNT(*) AS cnt FROM enquiries GROUP BY status')->fetchAll();
        foreach ($cRows as $row) {
            $st = (string) $row['status'];
            $cnt = (int) $row['cnt'];
            if (array_key_exists($st, $counts)) {
                $counts[$st] = $cnt;
            }
            $counts['total'] += $cnt;
        }

        ph_json(['success' => true, 'counts' => $counts, 'enquiries' => $enquiries]);
    } catch (Throwable $e) {
        ph_json([
            'success' => false,
            'message' => 'Database query failed: ' . $e->getMessage(),
            'detail' => $e->getMessage(),
        ], 500);
    }
}

ph_json(['success' => false, 'message' => 'Method not allowed'], 405);
