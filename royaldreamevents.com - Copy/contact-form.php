<?php
/**
 * Royal Dream Events - Contact Form Handler
 * This script processes contact form submissions and sends emails
 */

// Security headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    die('Method not allowed');
}

// Configuration
$config = [
    'to_email' => 'info@royaldreamevents.com', // Change this to your email
    'from_email' => 'noreply@royaldreamevents.com',
    'subject_prefix' => '[Royal Dream Events] ',
    'max_message_length' => 5000,
    'required_fields' => ['firstName', 'lastName', 'email', 'eventType'],
    'allowed_event_types' => [
        'princess-party', 'baby-shower', 'corporate-event', 
        'birthday-party', 'bridal-event', 'custom-event', 'other'
    ]
];

// Initialize response
$response = ['success' => false, 'message' => ''];

try {
    // Validate and sanitize input
    $data = validateInput($_POST, $config);
    
    // Check for spam (simple honeypot and rate limiting)
    if (isSpam($data)) {
        throw new Exception('Spam detected');
    }
    
    // Send email
    $emailSent = sendContactEmail($data, $config);
    
    if ($emailSent) {
        $response['success'] = true;
        $response['message'] = 'Thank you for your message! We\'ll get back to you within 24 hours.';
        
        // Log successful submission
        logSubmission($data, 'success');
    } else {
        throw new Exception('Failed to send email');
    }
    
} catch (Exception $e) {
    $response['message'] = 'Sorry, there was an error processing your request. Please try again.';
    
    // Log error (but don't expose details to user)
    error_log('Contact form error: ' . $e->getMessage());
    logSubmission($_POST, 'error', $e->getMessage());
}

// Return JSON response
header('Content-Type: application/json');
echo json_encode($response);
exit;

/**
 * Validate and sanitize form input
 */
function validateInput($input, $config) {
    $data = [];
    
    // Check required fields
    foreach ($config['required_fields'] as $field) {
        if (empty($input[$field])) {
            throw new Exception("Required field missing: $field");
        }
    }
    
    // Sanitize and validate each field
    $data['firstName'] = sanitizeText($input['firstName'], 50);
    $data['lastName'] = sanitizeText($input['lastName'], 50);
    $data['email'] = sanitizeEmail($input['email']);
    $data['phone'] = sanitizeText($input['phone'] ?? '', 20);
    $data['eventType'] = sanitizeEventType($input['eventType'], $config['allowed_event_types']);
    $data['eventDate'] = sanitizeDate($input['eventDate'] ?? '');
    $data['guestCount'] = sanitizeText($input['guestCount'] ?? '', 20);
    $data['budget'] = sanitizeText($input['budget'] ?? '', 20);
    $data['message'] = sanitizeText($input['message'] ?? '', $config['max_message_length']);
    $data['newsletter'] = !empty($input['newsletter']);
    
    // Additional validation
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Invalid email address');
    }
    
    return $data;
}

/**
 * Sanitize text input
 */
function sanitizeText($input, $maxLength = 255) {
    $text = trim(strip_tags($input));
    return substr($text, 0, $maxLength);
}

/**
 * Sanitize email input
 */
function sanitizeEmail($input) {
    return filter_var(trim($input), FILTER_SANITIZE_EMAIL);
}

/**
 * Sanitize event type
 */
function sanitizeEventType($input, $allowedTypes) {
    $eventType = sanitizeText($input, 50);
    if (!in_array($eventType, $allowedTypes)) {
        throw new Exception('Invalid event type');
    }
    return $eventType;
}

/**
 * Sanitize date input
 */
function sanitizeDate($input) {
    if (empty($input)) return '';
    
    $date = DateTime::createFromFormat('Y-m-d', $input);
    if (!$date) return '';
    
    return $date->format('Y-m-d');
}

/**
 * Basic spam detection
 */
function isSpam($data) {
    // Check for common spam patterns
    $spamKeywords = ['viagra', 'casino', 'loan', 'mortgage', 'crypto'];
    $message = strtolower($data['message']);
    
    foreach ($spamKeywords as $keyword) {
        if (strpos($message, $keyword) !== false) {
            return true;
        }
    }
    
    // Check for excessive links
    if (substr_count($message, 'http') > 2) {
        return true;
    }
    
    // Rate limiting (simple file-based)
    $ip = $_SERVER['REMOTE_ADDR'];
    $rateLimitFile = sys_get_temp_dir() . '/rde_rate_limit_' . md5($ip);
    
    if (file_exists($rateLimitFile)) {
        $lastSubmission = filemtime($rateLimitFile);
        if (time() - $lastSubmission < 60) { // 1 minute rate limit
            return true;
        }
    }
    
    touch($rateLimitFile);
    return false;
}

/**
 * Send contact email
 */
function sendContactEmail($data, $config) {
    $eventTypes = [
        'princess-party' => 'Princess Party',
        'baby-shower' => 'Baby Shower',
        'corporate-event' => 'Corporate Event',
        'birthday-party' => 'Birthday Party',
        'bridal-event' => 'Bridal Event',
        'custom-event' => 'Custom Event',
        'other' => 'Other'
    ];
    
    $eventTypeName = $eventTypes[$data['eventType']] ?? 'Unknown';
    
    $subject = $config['subject_prefix'] . 'New Contact Form Submission - ' . $eventTypeName;
    
    $message = "New contact form submission from Royal Dream Events website:\n\n";
    $message .= "Name: {$data['firstName']} {$data['lastName']}\n";
    $message .= "Email: {$data['email']}\n";
    $message .= "Phone: " . ($data['phone'] ?: 'Not provided') . "\n";
    $message .= "Event Type: $eventTypeName\n";
    $message .= "Event Date: " . ($data['eventDate'] ?: 'Not provided') . "\n";
    $message .= "Guest Count: " . ($data['guestCount'] ?: 'Not provided') . "\n";
    $message .= "Budget: " . ($data['budget'] ?: 'Not provided') . "\n";
    $message .= "Newsletter: " . ($data['newsletter'] ? 'Yes' : 'No') . "\n\n";
    $message .= "Message:\n" . $data['message'] . "\n\n";
    $message .= "---\n";
    $message .= "Submitted: " . date('Y-m-d H:i:s') . "\n";
    $message .= "IP Address: " . $_SERVER['REMOTE_ADDR'] . "\n";
    
    $headers = [
        'From: ' . $config['from_email'],
        'Reply-To: ' . $data['email'],
        'X-Mailer: Royal Dream Events Contact Form',
        'Content-Type: text/plain; charset=UTF-8'
    ];
    
    return mail($config['to_email'], $subject, $message, implode("\r\n", $headers));
}

/**
 * Log form submissions
 */
function logSubmission($data, $status, $error = null) {
    $logFile = __DIR__ . '/logs/contact_submissions.log';
    $logDir = dirname($logFile);
    
    // Create logs directory if it doesn't exist
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    
    $timestamp = date('Y-m-d H:i:s');
    $ip = $_SERVER['REMOTE_ADDR'];
    $email = $data['email'] ?? 'unknown';
    
    $logEntry = "[$timestamp] $status - IP: $ip - Email: $email";
    if ($error) {
        $logEntry .= " - Error: $error";
    }
    $logEntry .= "\n";
    
    file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);
}
?>
