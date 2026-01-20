<?php
require_once 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $email = $data['email'] ?? '';
    $password = $data['password'] ?? '';
    $user_type = $data['user_type'] ?? '';
    
    if (empty($email) || empty($password)) {
        echo json_encode(["success" => false, "message" => "Email and password required"]);
        exit();
    }
    
    try {
        $sql = "SELECT * FROM users WHERE email = :email";
        $stmt = $conn->prepare($sql);
        $stmt->bindParam(':email', $email);
        $stmt->execute();
        
        if ($stmt->rowCount() > 0) {
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
         
            if (password_verify($password, $user['password'])) {
               
                if (!empty($user_type) && $user['user_type'] != $user_type) {
                    echo json_encode(["success" => false, "message" => "Invalid user type"]);
                    exit();
                }
                
                unset($user['password']);
                
               
                if ($user['user_type'] == 'worker') {
                    $worker_sql = "SELECT * FROM workers WHERE user_id = :user_id";
                    $worker_stmt = $conn->prepare($worker_sql);
                    $worker_stmt->bindParam(':user_id', $user['id']);
                    $worker_stmt->execute();
                    
                    if ($worker_stmt->rowCount() > 0) {
                        $worker_data = $worker_stmt->fetch(PDO::FETCH_ASSOC);
                        $user = array_merge($user, $worker_data);
                    }
                }
                
                echo json_encode([
                    "success" => true,
                    "message" => "Login successful",
                    "user" => $user
                ]);
            } else {
                echo json_encode(["success" => false, "message" => "Invalid password"]);
            }
        } else {
            echo json_encode(["success" => false, "message" => "User not found"]);
        }
        
    } catch(PDOException $e) {
        echo json_encode(["success" => false, "message" => "Error: " . $e->getMessage()]);
    }
}


?>