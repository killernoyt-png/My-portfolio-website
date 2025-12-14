<?php
// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Check if form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $name = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name'])) : '';
    $email = isset($_POST['email']) ? htmlspecialchars(trim($_POST['email'])) : '';
    $subject = isset($_POST['subject']) ? htmlspecialchars(trim($_POST['subject'])) : '';
    $message = isset($_POST['message']) ? htmlspecialchars(trim($_POST['message'])) : '';
    
    // Validate data
    $errors = [];
    
    if (empty($name)) {
        $errors[] = "Name is required.";
    }
    
    if (empty($email)) {
        $errors[] = "Email is required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid email address.";
    }
    
    if (empty($subject)) {
        $errors[] = "Subject is required.";
    }
    
    if (empty($message)) {
        $errors[] = "Message is required.";
    }
    
    // If no errors, process the form
    if (empty($errors)) {
        // Save to a text file
        $data = "=== Contact Form Submission ===\n";
        $data .= "Date: " . date('Y-m-d H:i:s') . "\n";
        $data .= "Name: $name\n";
        $data .= "Email: $email\n";
        $data .= "Subject: $subject\n";
        $data .= "Message: $message\n";
        $data .= "=============================\n\n";
        
        $file = 'contact_submissions.txt';
        
        // Create file if it doesn't exist
        if (!file_exists($file)) {
            file_put_contents($file, '');
        }
        
        // Save data
        if (file_put_contents($file, $data, FILE_APPEND | LOCK_EX)) {
            $success = true;
            $response_message = "Thank you for your message! I will get back to you soon.";
        } else {
            $errors[] = "There was an error saving your message. Please try again.";
        }
    }
    
    // Prepare JSON response
    header('Content-Type: application/json');
    
    if (!empty($errors)) {
        echo json_encode([
            'success' => false,
            'errors' => $errors
        ]);
    } else {
        echo json_encode([
            'success' => true,
            'message' => $response_message
        ]);
    }
    exit;
}
?>