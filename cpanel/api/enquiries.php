<?php
declare(strict_types=1);

require __DIR__ . '/db.php';

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');

if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    $payload = [];
    if (is_string($raw) && $raw !== '' && (str_contains($contentType, 'application/json') || str_contains($contentType, 'text/plain'))) {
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

    $rawState = trim((string) ($payload['submission_state'] ?? $payload['submissionState'] ?? 'submitted'));
    $submissionState = $rawState === 'incomplete' ? 'incomplete' : 'submitted';

    $rawToken = trim((string) ($payload['draft_token'] ?? $payload['draftToken'] ?? ''));
    $draftToken = preg_match('/^[A-Za-z0-9_-]{8,64}$/', $rawToken) ? $rawToken : '';

    $optVal = $payload['draft_opted_in'] ?? $payload['draftOptedIn'] ?? false;
    $draftOptedIn = ($optVal === true || $optVal === 1 || $optVal === '1' || $optVal === 'true') ? 1 : 0;

    $name = mb_substr(trim((string) ($payload['name'] ?? '')), 0, 120);
    $digits = preg_replace('/\D+/', '', (string) ($payload['phone'] ?? '')) ?? '';
    if ($submissionState === 'incomplete') {
        $phone = substr($digits, 0, 15);
    } else {
        $phone = strlen($digits) >= 10 ? substr($digits, -10) : $digits;
    }
    $email = mb_substr(trim((string) ($payload['email'] ?? '')), 0, 160);
    $city = mb_substr(trim((string) ($payload['city'] ?? '')), 0, 100);
    $message = mb_substr(trim((string) ($payload['message'] ?? '')), 0, 1000);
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

    if ($submissionState === 'incomplete') {
        if ($draftOptedIn !== 1 || $draftToken === '') {
            ph_json(['success' => false, 'message' => 'Draft recovery requires explicit opt-in and a valid draft token.'], 400);
        }
        $hasContent = ($name !== '' || $phone !== '' || $email !== '' || $city !== '' || $message !== '');
        if (!$hasContent) {
            ph_json(['success' => false, 'message' => 'No contact details entered to save as draft.'], 400);
        }
    } else {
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
    }

    $ip = mb_substr((string) ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? ''), 0, 64);
    $ua = mb_substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 240);

    try {
        ['pdo' => $pdo, 'driver' => $driver] = ph_db();
        $nowExpr = $driver === 'mysql' ? 'CURRENT_TIMESTAMP' : "datetime('now')";

        if ($draftToken !== '') {
            $find = $pdo->prepare('SELECT * FROM enquiries WHERE draft_token = ? ORDER BY id DESC LIMIT 1');
            $find->execute([$draftToken]);
            $existing = $find->fetch();

            if ($existing) {
                if (($existing['submission_state'] ?? 'submitted') === 'submitted' && $submissionState === 'incomplete') {
                    ph_json(['success' => true, 'id' => (int) $existing['id'], 'submissionState' => 'submitted']);
                }

                $upd = $pdo->prepare(
                    "UPDATE enquiries SET
                        name = ?, phone = ?, email = ?, city = ?, message = ?,
                        project_interest = ?, purpose = ?, budget = ?, timeline = ?, financing = ?,
                        requested_document = ?, form_type = ?, submission_state = ?,
                        draft_opted_in = CASE WHEN ? = 1 THEN 1 ELSE draft_opted_in END,
                        ip_address = CASE WHEN ? <> '' THEN ? ELSE ip_address END,
                        user_agent = CASE WHEN ? <> '' THEN ? ELSE user_agent END,
                        updated_at = $nowExpr
                     WHERE id = ?"
                );
                $upd->execute([
                    $name,
                    $phone,
                    $email,
                    $city,
                    $message,
                    $projectInterest !== '' ? $projectInterest : 'Property Haven',
                    $purpose,
                    $budget,
                    $timeline,
                    $financing,
                    $requestedDoc !== '' ? $requestedDoc : 'General Enquiry',
                    $formType !== '' ? $formType : 'Website Enquiry',
                    $submissionState,
                    $draftOptedIn,
                    $ip,
                    $ip,
                    $ua,
                    $ua,
                    (int) $existing['id'],
                ]);

                ph_json([
                    'success' => true,
                    'id' => (int) $existing['id'],
                    'submissionState' => $submissionState,
                ]);
            }
        }

        $stmt = $pdo->prepare(
            "INSERT INTO enquiries (name, phone, email, city, message, project_interest, purpose, budget, timeline, financing, requested_document, form_type, status, submission_state, draft_token, draft_opted_in, notes, ip_address, user_agent, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, $nowExpr)"
        );
        $stmt->execute([
            $name,
            $phone,
            $email,
            $city,
            $message,
            $projectInterest !== '' ? $projectInterest : 'Property Haven',
            $purpose,
            $budget,
            $timeline,
            $financing,
            $requestedDoc !== '' ? $requestedDoc : 'General Enquiry',
            $formType !== '' ? $formType : 'Website Enquiry',
            'new',
            $submissionState,
            $draftToken,
            $draftOptedIn,
            '',
            $ip,
            $ua,
        ]);

        $id = (int) $pdo->lastInsertId();
        ph_json(['success' => true, 'id' => $id, 'submissionState' => $submissionState]);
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
        $rawState = trim((string) ($_GET['submission_state'] ?? 'submitted'));
        $submissionState = ($rawState === 'incomplete' || $rawState === 'all') ? $rawState : 'submitted';
        $search = trim((string) ($_GET['search'] ?? ''));
        $limit = min(max((int) ($_GET['limit'] ?? 200), 1), 1000);

        $clauses = [];
        $params = [];

        if ($submissionState !== 'all') {
            $clauses[] = 'submission_state = ?';
            $params[] = $submissionState;
        }
        if ($status !== '' && $status !== 'all') {
            $clauses[] = 'status = ?';
            $params[] = $status;
        }
        if ($search !== '') {
            $q = '%' . $search . '%';
            $clauses[] = '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR city LIKE ? OR message LIKE ? OR project_interest LIKE ? OR purpose LIKE ? OR budget LIKE ? OR requested_document LIKE ?)';
            array_push($params, $q, $q, $q, $q, $q, $q, $q, $q, $q);
        }

        $where = count($clauses) > 0 ? ('WHERE ' . implode(' AND ', $clauses)) : '';
        $sql = "SELECT * FROM enquiries $where ORDER BY id DESC LIMIT $limit";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $enquiries = $stmt->fetchAll();

        $counts = [
            'total' => 0,
            'submitted_total' => 0,
            'incomplete_total' => 0,
            'new' => 0,
            'contacted' => 0,
            'site_visit' => 0,
            'closed' => 0,
        ];

        if ($submissionState === 'all') {
            $cRows = $pdo->query('SELECT status, COUNT(*) AS cnt FROM enquiries GROUP BY status')->fetchAll();
        } else {
            $cStmt = $pdo->prepare('SELECT status, COUNT(*) AS cnt FROM enquiries WHERE submission_state = ? GROUP BY status');
            $cStmt->execute([$submissionState]);
            $cRows = $cStmt->fetchAll();
        }
        foreach ($cRows as $row) {
            $st = (string) $row['status'];
            $cnt = (int) $row['cnt'];
            if (array_key_exists($st, $counts)) {
                $counts[$st] = $cnt;
            }
            $counts['total'] += $cnt;
        }

        $stateRows = $pdo->query('SELECT submission_state, COUNT(*) AS cnt FROM enquiries GROUP BY submission_state')->fetchAll();
        foreach ($stateRows as $sRow) {
            if (($sRow['submission_state'] ?? 'submitted') === 'incomplete') {
                $counts['incomplete_total'] = (int) $sRow['cnt'];
            } else {
                $counts['submitted_total'] += (int) $sRow['cnt'];
            }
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
