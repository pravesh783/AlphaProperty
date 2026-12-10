<?php
declare(strict_types=1);

/**
 * Property Haven — cPanel Database & Admin Configuration
 *
 * 1. Create a MySQL database + user in cPanel -> MySQL Database Wizard.
 * 2. Fill in DB_NAME, DB_USER, and DB_PASS below.
 * 3. Change ADMIN_ACCESS_KEY to a strong private password for /admin/.
 *
 * If DB_NAME is left as 'YOUR_CPANEL_DB_NAME', the scripts automatically
 * fall back to a local SQLite database file (protected via .htaccess).
 */
return [
    'DB_HOST' => 'localhost',
    'DB_NAME' => 'YOUR_CPANEL_DB_NAME',
    'DB_USER' => 'YOUR_CPANEL_DB_USER',
    'DB_PASS' => 'YOUR_CPANEL_DB_PASSWORD',
    'ADMIN_ACCESS_KEY' => 'propertyhaven-admin-2026',
];
