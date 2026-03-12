<?php
// Start session for CSRF protection
session_start();

// Set security headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// CSRF Protection
if (!isset($_POST['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Invalid security token']);
    exit;
}

// Rate limiting (basic implementation)
$ip = $_SERVER['REMOTE_ADDR'];
$rate_limit_file = sys_get_temp_dir() . '/contact_form_' . md5($ip);
if (file_exists($rate_limit_file)) {
    $last_request = filemtime($rate_limit_file);
    if (time() - $last_request < 60) { // 1 minute cooldown
        http_response_code(429);
        echo json_encode(['success' => false, 'message' => 'Too many requests. Please wait before submitting again.']);
        exit;
    }
}
touch($rate_limit_file);

// Enhanced input validation
function validateInput($input, $type) {
    $input = trim($input);
    
    switch ($type) {
        case 'name':
            if (empty($input) || strlen($input) > 100 || !preg_match('/^[a-zA-Z\s\-\'\.]+$/', $input)) {
                return false;
            }
            break;
        case 'email':
            if (empty($input) || !filter_var($input, FILTER_VALIDATE_EMAIL) || strlen($input) > 254) {
                return false;
            }
            break;
        case 'phone':
            // Allow various phone formats
            $phone_clean = preg_replace('/[^\d\+\-\(\)\s]/', '', $input);
            if (empty($phone_clean) || strlen($phone_clean) < 10 || strlen($phone_clean) > 20) {
                return false;
            }
            break;
        case 'message':
            if (empty($input) || strlen($input) > 2000) {
                return false;
            }
            break;
    }
    return true;
}

// Validate all inputs
$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$message = $_POST['message'] ?? '';

if (!validateInput($name, 'name') ||
    !validateInput($email, 'email') ||
    !validateInput($phone, 'phone') ||
    !validateInput($message, 'message')) {
    
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please check your input and try again.']);
    exit;
}

// Sanitize inputs
$name = htmlspecialchars(strip_tags($name), ENT_QUOTES, 'UTF-8');
$email_address = filter_var($email, FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars(strip_tags($phone), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(strip_tags($message), ENT_QUOTES, 'UTF-8');

// Prevent email header injection
$forbidden_patterns = ['/\r/', '/\n/', '/\0/', '/Content-Type:/i', '/MIME-Version:/i', '/Content-Transfer-Encoding:/i'];
foreach ([$name, $email_address, $phone] as $field) {
    foreach ($forbidden_patterns as $pattern) {
        if (preg_match($pattern, $field)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Invalid characters detected.']);
            exit;
        }
    }
}

// Create the email and send the message
$to = 'yourname@yourdomain.com'; // Add your email address here
$email_subject = 'Website Contact Form: ' . $name;
$email_body = "You have received a new message from your website contact form.\n\n" .
              "Here are the details:\n\n" .
              "Name: " . $name . "\n\n" .
              "Email: " . $email_address . "\n\n" .
              "Phone: " . $phone . "\n\n" .
              "Message:\n" . $message . "\n\n" .
              "---\n" .
              "Sent from: " . $_SERVER['HTTP_HOST'] . "\n" .
              "IP Address: " . $_SERVER['REMOTE_ADDR'] . "\n" .
              "Timestamp: " . date('Y-m-d H:i:s');

// Safe headers construction
$headers = array(
    'From: noreply@yourdomain.com',
    'Reply-To: ' . $email_address,
    'X-Mailer: PHP/' . phpversion(),
    'Content-Type: text/plain; charset=UTF-8'
);
$headers_string = implode("\r\n", $headers);

// Send email
if (mail($to, $email_subject, $email_body, $headers_string)) {
    echo json_encode(['success' => true, 'message' => 'Your message has been sent successfully!']);
} else {
    error_log('Contact form mail failed for: ' . $email_address);
    echo json_encode(['success' => false, 'message' => 'Sorry, there was an error sending your message. Please try again later.']);
}
?>
