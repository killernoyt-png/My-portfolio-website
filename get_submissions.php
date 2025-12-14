<?php
// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

$file = 'contact_submissions.txt';

if (!file_exists($file)) {
    echo json_encode([]);
    exit;
}

$content = file_get_contents($file);
// Split records by separator
$records = preg_split('/=== Contact Form Submission ===/', $content, -1, PREG_SPLIT_NO_EMPTY);

$result = [];
foreach ($records as $rec) {
    $lines = preg_split('/\r?\n/', trim($rec));
    $entry = [
        'name' => '',
        'email' => '',
        'subject' => '',
        'message' => '',
        'date' => ''
    ];
    
    foreach ($lines as $line) {
        if (preg_match('/^Date:\s*(.*)$/i', $line, $m)) {
            $entry['date'] = trim($m[1]);
        } elseif (preg_match('/^Name:\s*(.*)$/i', $line, $m)) {
            $entry['name'] = trim($m[1]);
        } elseif (preg_match('/^Email:\s*(.*)$/i', $line, $m)) {
            $entry['email'] = trim($m[1]);
        } elseif (preg_match('/^Subject:\s*(.*)$/i', $line, $m)) {
            $entry['subject'] = trim($m[1]);
        } elseif (preg_match('/^Message:\s*(.*)$/i', $line, $m)) {
            $entry['message'] = trim($m[1]);
        } else {
            // Append continuation lines to message
            if (!empty($entry['message']) && trim($line) !== '=============================') {
                $entry['message'] .= "\n" . trim($line);
            }
        }
    }
    
    // Only include if at least one field set
    if (!empty($entry['name'])) {
        $result[] = $entry;
    }
}

echo json_encode($result, JSON_PRETTY_PRINT);
?>