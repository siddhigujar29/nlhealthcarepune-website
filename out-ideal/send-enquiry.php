<?php
/**
 * NL Healthcare Pune – Enquiry Form Handler & Mailer
 * Target Emails:
 *   1. satararoad.nl@gmail.com (Primary Management)
 *   2. gujarsiddhi2003@gmail.com (Confirmation & Tracking)
 *   3. Customer email (Confirmation copy)
 *
 * Hosted at: https://idealocean.tech/nlhealthcarepune/send-enquiry.php
 * Handles enquiries from the Enquiry Cart Drawer.
 */

// ── 1. CORS & HEADERS (Allow requests from idealocean.tech, localhost, etc.) ──
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Content-Type: application/json; charset=UTF-8');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Ensure POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method Not Allowed. Please send a POST request.'
    ]);
    exit();
}

// ── 2. PARSE INPUT DATA ──
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!is_array($data) || empty($data)) {
    $data = $_POST;
}

$name     = isset($data['name']) ? trim($data['name']) : '';
$email    = isset($data['email']) ? trim($data['email']) : '';
$phone    = isset($data['phone']) ? trim($data['phone']) : '';
$area     = isset($data['area']) ? trim($data['area']) : '';
$subject  = isset($data['subject']) ? trim($data['subject']) : 'New Equipment Enquiry from Website';
$message  = isset($data['message']) ? trim($data['message']) : '';
$source   = isset($data['source']) ? trim($data['source']) : 'Website Lead';
$products = isset($data['products']) && is_array($data['products']) ? $data['products'] : [];

// ── 3. BASIC VALIDATION ──
// Name and Phone are required; Email is optional on Contact Us page
if (empty($name) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please provide your Full Name and Mobile Number.'
    ]);
    exit();
}

if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please provide a valid email address.'
    ]);
    exit();
}

// ── 4. SANITIZE DATA ──
$safeName    = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safeEmail   = !empty($email) ? htmlspecialchars($email, ENT_QUOTES, 'UTF-8') : 'Not Provided';
$safePhone   = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$safeArea    = htmlspecialchars($area, ENT_QUOTES, 'UTF-8');
$safeSubject = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
$safeSource  = htmlspecialchars($source, ENT_QUOTES, 'UTF-8');
$safeMessage = !empty($message) ? nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8')) : '<em>No additional message provided</em>';

$dateStr     = date('d M Y, h:i A') . ' (IST)';
$clientIp    = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'Unknown';

// ── 5. BUILD PRODUCTS HTML TABLE (IF ANY) ──
$productsHtml = '';
$productCount = count($products);

if ($productCount > 0) {
    $productsHtml .= '<table style="width: 100%; border-collapse: collapse; margin-top: 14px; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Arial, sans-serif;">';
    $productsHtml .= '<thead><tr style="background-color: #1f0b3e; color: #ffffff; text-align: left;">';
    $productsHtml .= '<th style="padding: 10px 12px; font-size: 13px; text-transform: uppercase;">Product</th>';
    $productsHtml .= '<th style="padding: 10px 12px; font-size: 13px; text-transform: uppercase;">Availability &amp; Price</th>';
    $productsHtml .= '</tr></thead><tbody>';

    $i = 0;
    foreach ($products as $prod) {
        $pTitle = isset($prod['title']) ? htmlspecialchars($prod['title'], ENT_QUOTES, 'UTF-8') : (isset($prod['name']) ? htmlspecialchars($prod['name'], ENT_QUOTES, 'UTF-8') : 'Equipment Item');
        $pPrice = isset($prod['price']) && !empty($prod['price']) ? htmlspecialchars($prod['price'], ENT_QUOTES, 'UTF-8') : (isset($prod['displayPrice']) && !empty($prod['displayPrice']) ? htmlspecialchars($prod['displayPrice'], ENT_QUOTES, 'UTF-8') : 'Contact for Quote');
        $pCat   = isset($prod['category']) ? htmlspecialchars($prod['category'], ENT_QUOTES, 'UTF-8') : (isset($prod['categoryLabel']) ? htmlspecialchars($prod['categoryLabel'], ENT_QUOTES, 'UTF-8') : 'Medical Equipment');
        $pImg   = isset($prod['image']) ? $prod['image'] : '';

        if (!empty($pImg) && strpos($pImg, 'http') !== 0) {
            $pImg = 'https://idealocean.tech/nlhealthcarepune' . (strpos($pImg, '/') === 0 ? '' : '/') . $pImg;
        }

        $rowBg = ($i % 2 === 0) ? '#ffffff' : '#f8fafc';
        $productsHtml .= '<tr style="background-color: ' . $rowBg . '; border-bottom: 1px solid #e2e8f0;">';
        $productsHtml .= '<td style="padding: 10px 12px; vertical-align: middle;">';
        $productsHtml .= '<div style="display: flex; align-items: center; gap: 10px;">';
        if (!empty($pImg)) {
            $productsHtml .= '<img src="' . htmlspecialchars($pImg, ENT_QUOTES, 'UTF-8') . '" alt="' . $pTitle . '" style="width: 44px; height: 44px; object-fit: contain; border-radius: 6px; border: 1px solid #e2e8f0; background: #ffffff; padding: 2px;" />';
        }
        $productsHtml .= '<div><strong style="color: #1f0b3e; font-size: 13.5px;">' . $pTitle . '</strong><br><span style="color: #64748b; font-size: 11px;">' . $pCat . '</span></div>';
        $productsHtml .= '</div></td>';
        $productsHtml .= '<td style="padding: 10px 12px; vertical-align: middle;">';
        $productsHtml .= '<strong style="color: #ea580c; font-size: 13px;">' . $pPrice . '</strong>';
        $productsHtml .= '</td>';
        $productsHtml .= '</tr>';
        $i++;
    }
    $productsHtml .= '</tbody></table>';
}

$areaRowHtml = '';
if (!empty($safeArea)) {
    $areaRowHtml = <<<AROW
    <tr>
      <td style="padding: 7px 0; color: #64748b; font-size: 13px; font-weight: 600;">Pune Area:</td>
      <td style="padding: 7px 0; color: #1e293b; font-size: 13.5px; font-weight: 600;">📍 {$safeArea}</td>
    </tr>
AROW;
}

$productsSectionHtml = '';
if ($productCount > 0) {
    $productsSectionHtml = <<<PHTML
    <!-- ENQUIRED PRODUCTS SECTION -->
    <h2 style="color: #1f0b3e; font-size: 15px; margin: 16px 0 6px 0; border-bottom: 2px solid #ea580c; padding-bottom: 5px; display: inline-block;">
      Enquired Products ({$productCount})
    </h2>
    {$productsHtml}
PHTML;
} else {
    $productsHtml = '<p style="color: #64748b; font-style: italic; margin-top: 8px;">General Equipment Enquiry</p>';
}

// ── 6. ASSEMBLE FULL HTML EMAIL BODY (Direct to Inbox Design with Logo) ──
$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Product Enquiry - NL Healthcare Pune</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f1f5f9; padding: 24px 10px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width: 620px; width: 100%; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); border: 1px solid #e2e8f0;">
          
          <!-- BRAND HEADER WITH LOGO -->
          <tr>
            <td style="background: linear-gradient(135deg, #1f0b3e 0%, #3b1473 100%); padding: 24px 28px; text-align: left;">
              <table width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="background: #ffffff; padding: 5px 10px; border-radius: 6px; display: inline-block; margin-bottom: 8px;">
                      <img src="https://nlhealthcarepune.com/wp-content/uploads/2025/08/logo_n.png" alt="NL Healthcare" style="height: 34px; width: auto; display: block; border: 0;" />
                    </div>
                    <h1 style="color: #ffffff; margin: 0; font-size: 19px; font-weight: 700; letter-spacing: 0.5px;">
                      NL HEALTHCARE PUNE
                    </h1>
                    <p style="color: #fbd5c0; margin: 3px 0 0 0; font-size: 12.5px;">
                      Hospital Equipment &bull; Rental &amp; Purchase &bull; Pune &amp; PCMC
                    </p>
                  </td>
                  <td align="right" style="vertical-align: top;">
                    <span style="background: #ea580c; color: #ffffff; font-size: 11px; font-weight: 700; padding: 5px 12px; border-radius: 16px; text-transform: uppercase;">
                      Website Lead
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- NOTICE BANNER -->
          <tr>
            <td style="background-color: #fff7ed; border-bottom: 2px solid #ffedd5; padding: 12px 28px;">
              <p style="margin: 0; color: #9a3412; font-size: 13px; font-weight: 600;">
                🔔 You received a new customer lead from idealocean.tech/nlhealthcarepune. Please respond promptly.
              </p>
            </td>
          </tr>

          <!-- CONTENT BODY -->
          <tr>
            <td style="padding: 24px 28px;">
              
              <!-- CUSTOMER DETAILS SECTION -->
              <h2 style="color: #1f0b3e; font-size: 15px; margin: 0 0 12px 0; border-bottom: 2px solid #ea580c; padding-bottom: 5px; display: inline-block;">
                Customer Contact Details
              </h2>
              
              <table width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; margin-bottom: 22px;">
                <tr>
                  <td style="padding: 7px 0; width: 130px; color: #64748b; font-size: 13px; font-weight: 600;">Full Name:</td>
                  <td style="padding: 7px 0; color: #1e293b; font-size: 14px; font-weight: 700;">{$safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 7px 0; color: #64748b; font-size: 13px; font-weight: 600;">Phone Number:</td>
                  <td style="padding: 7px 0; color: #1e293b; font-size: 14px; font-weight: 700;">
                    <a href="tel:{$safePhone}" style="color: #ea580c; text-decoration: none;">📞 {$safePhone}</a>
                    &nbsp;&nbsp;
                    <a href="https://wa.me/91{$safePhone}" style="color: #16a34a; font-size: 12px; text-decoration: none; font-weight: 600;">(WhatsApp)</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 7px 0; color: #64748b; font-size: 13px; font-weight: 600;">Email Address:</td>
                  <td style="padding: 7px 0; color: #1e293b; font-size: 13.5px;">
                    <a href="mailto:{$safeEmail}" style="color: #2563eb; text-decoration: none;">✉️ {$safeEmail}</a>
                  </td>
                </tr>
{$areaRowHtml}
                <tr>
                  <td style="padding: 7px 0; color: #64748b; font-size: 13px; font-weight: 600;">Subject / Topic:</td>
                  <td style="padding: 7px 0; color: #1e293b; font-size: 13.5px; font-weight: 600;">{$safeSubject}</td>
                </tr>
                <tr>
                  <td style="padding: 7px 0; vertical-align: top; color: #64748b; font-size: 13px; font-weight: 600;">Message / Details:</td>
                  <td style="padding: 7px 0; color: #334155; font-size: 13.5px; line-height: 1.6; background: #f8fafc; border-radius: 6px; padding: 10px;">
                    {$safeMessage}
                  </td>
                </tr>
              </table>

              {$productsSectionHtml}

              <!-- SUBMISSION METADATA -->
              <table width="100%" cellspacing="0" cellpadding="0" style="margin-top: 22px; padding-top: 14px; border-top: 1px dashed #cbd5e1;">
                <tr>
                  <td style="color: #94a3b8; font-size: 11.5px;">
                    📅 Received: <strong>{$dateStr}</strong> &nbsp;|&nbsp; 🌐 IP: {$clientIp}
                  </td>
                  <td align="right" style="color: #94a3b8; font-size: 11.5px;">
                    Source: <strong>{$safeSource}</strong>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background-color: #1f0b3e; color: #cbd5e1; padding: 20px 28px; font-size: 12px; line-height: 1.6; text-align: center;">
              <strong style="color: #ffffff; font-size: 13px;">NL Healthcare Pune</strong><br>
              Survey No. 30, Laxmi Narayan Apartment, Swargate, Pune - 411037<br>
              Helpline: <a href="tel:+918380021916" style="color: #fbd5c0; text-decoration: none;">+91 8380-021916</a> / <a href="tel:02024420606" style="color: #fbd5c0; text-decoration: none;">020 24420606</a><br>
              Notifications sent to: <strong>satararoad.nl@gmail.com</strong>, <strong>gujarsiddhi2003@gmail.com</strong>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

// ── 7. EMAIL CONFIGURATION & HEADERS ──
$recipients = [
    'satararoad.nl@gmail.com',
    'gujarsiddhi2003@gmail.com'
];

// If customer typed an email other than above (e.g. gujarsiddhi21@gmail.com), also send them a copy!
if (!empty($safeEmail) && !in_array($safeEmail, $recipients)) {
    $recipients[] = $safeEmail;
}

$emailSubj = 'NL Healthcare Enquiry: ' . $safeName . ' (' . $safePhone . ')';

// Detect domain dynamically from Hostinger host (idealocean.tech)
$hostDomain = !empty($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : (!empty($_SERVER['SERVER_NAME']) ? $_SERVER['SERVER_NAME'] : 'idealocean.tech');
$hostDomain = preg_replace('/:\d+$/', '', $hostDomain);
if ($hostDomain === 'localhost' || $hostDomain === '127.0.0.1' || empty($hostDomain)) {
    $hostDomain = 'idealocean.tech';
}

$fromEmail = 'info@' . $hostDomain;
$messageId = '<' . time() . '.' . md5(uniqid(rand(), true)) . '@' . $hostDomain . '>';

$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/html; charset=UTF-8';
$headers[] = 'From: NL Healthcare Pune <' . $fromEmail . '>';
$headers[] = 'Reply-To: ' . $safeName . ' <' . $safeEmail . '>';
$headers[] = 'Return-Path: <' . $fromEmail . '>';
$headers[] = 'Message-ID: ' . $messageId;
$headers[] = 'X-Mailer: PHP/' . phpversion();

$headersStr = implode("\r\n", $headers);

// ── 8. SEND EMAIL TO ALL TARGET RECIPIENTS ──
$sentResults = [];
$mailSent = false;

foreach ($recipients as $to) {
    try {
        // Sendmail envelope flag format without space: -fnoreply@domain.com
        $status = @mail($to, $emailSubj, $htmlBody, $headersStr, '-f' . $fromEmail);
        $sentResults[$to] = $status;
        if ($status) {
            $mailSent = true;
        }
    } catch (Exception $e) {
        $sentResults[$to] = false;
    }
}

// ── 9. PERSISTENT LOCAL BACKUP LOG ──
$logFile = __DIR__ . '/enquiry_submissions.log';
$logEntry = [
    'timestamp'    => date('Y-m-d H:i:s'),
    'name'         => $safeName,
    'email'        => $safeEmail,
    'phone'        => $safePhone,
    'subject'      => $safeSubject,
    'message'      => $message,
    'products'     => $products,
    'recipients'   => $recipients,
    'sent_results' => $sentResults,
    'mail_sent'    => $mailSent,
    'client_ip'    => $clientIp,
];

@file_put_contents($logFile, json_encode($logEntry, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

// ── 10. SUCCESS RESPONSE ──
echo json_encode([
    'success'      => true,
    'message'      => 'Thank you! Your enquiry has been sent to satararoad.nl@gmail.com and gujarsiddhi2003@gmail.com. Our team will contact you shortly.',
    'mail_sent'    => $mailSent,
    'recipients'   => $recipients,
    'lead_id'      => time(),
]);
exit();
