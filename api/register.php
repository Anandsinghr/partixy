<?php
require_once 'db.php';
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["success" => false, "message" => "Invalid request"]);
    exit;
}

/* ✅ JSON input */
$data = json_decode(file_get_contents("php://input"), true);

$email     = $data['email'] ?? '';
$password  = $data['password'] ?? '';
$name      = $data['name'] ?? '';
$phone     = $data['phone'] ?? '';
$user_type = $data['type'] ?? 'customer';

if (empty($email) || empty($password) || empty($name)) {
    echo json_encode(["success" => false, "message" => "All fields are required"]);
    exit;
}

try {
    /* ✅ Check email exists */
    $check_sql = "SELECT id FROM users WHERE email = :email";
    $check_stmt = $conn->prepare($check_sql);
    $check_stmt->execute([':email' => $email]);

    if ($check_stmt->rowCount() > 0) {
        echo json_encode(["success" => false, "message" => "Email already registered"]);
        exit;
    }

    /* ✅ Hash password */
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    /* ✅ Insert user */
    $sql = "INSERT INTO users (email, password, user_type, full_name, phone)
            VALUES (:email, :password, :user_type, :name, :phone)";

    $stmt = $conn->prepare($sql);
    $stmt->execute([
        ':email'     => $email,
        ':password'  => $hashed_password,
        ':user_type' => $user_type,
        ':name'      => $name,
        ':phone'     => $phone
    ]);

    $user_id = $conn->lastInsertId();

    /* ✅ If worker, insert extra data */
    if ($user_type === 'worker') {
        $category = $data['category'] ?? '';
        $rate     = $data['rate'] ?? 0;

        $worker_sql = "INSERT INTO workers (user_id, category, hourly_rate)
                       VALUES (:user_id, :category, :rate)";
        $worker_stmt = $conn->prepare($worker_sql);
        $worker_stmt->execute([
            ':user_id'  => $user_id,
            ':category' => $category,
            ':rate'     => $rate
        ]);
    }

    echo json_encode([
        "success" => true,
        "message" => "Registration successful",
        "user_id" => $user_id
    ]);

} catch (PDOException $e) {
    echo json_encode([
        "success" => false,
        "message" => "Server error",
        "error" => $e->getMessage()
    ]);
}


