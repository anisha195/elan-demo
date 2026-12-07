<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

// Collect and trim input
$first_name  = trim($_POST['first_name'] ?? '');
$last_name   = trim($_POST['last_name'] ?? '');
$email       = trim($_POST['email'] ?? '');
$phone       = trim($_POST['phone'] ?? '');
$address     = trim($_POST['address'] ?? '');
$requirement = trim($_POST['requirement'] ?? '');

// Server-side validation (never rely only on HTML "required")
$errors = [];
if ($first_name === '')  $errors[] = 'First name is required.';
if ($last_name === '')   $errors[] = 'Last name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email is required.';
if ($phone === '')       $errors[] = 'Phone number is required.';
if ($address === '')     $errors[] = 'Address is required.';
if ($requirement === '') $errors[] = 'Requirement is required.';

if ($errors) {
    echo '<h3>Please fix the following:</h3><ul>';
    foreach ($errors as $e) {
        echo '<li>' . htmlspecialchars($e) . '</li>';
    }
    echo '</ul><a href="index.html">Go back</a>';
    exit;
}

// Save using a prepared statement (protects against SQL injection)
$stmt = $pdo->prepare(
    "INSERT INTO enquiries (first_name, last_name, email, phone, address, requirement)
     VALUES (:first_name, :last_name, :email, :phone, :address, :requirement)"
);

$stmt->execute([
    ':first_name'  => $first_name,
    ':last_name'   => $last_name,
    ':email'       => $email,
    ':phone'       => $phone,
    ':address'     => $address,
    ':requirement' => $requirement,
]);

echo '<h2>Thank you!</h2>';
echo '<p>Your enquiry has been received. We will get back to you shortly.</p>';
echo '<a href="index.html">Back to site</a>';