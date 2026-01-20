<?php
require_once "db.php";
header("Content-Type: application/json");

/* 🔹 Optional filter (category id ya name dono handle karega) */
$category = $_GET['category'] ?? '';

$sql = "
SELECT 
    u.id,
    u.full_name,
    u.phone,
    c.name AS category,
    w.hourly_rate
FROM workers w
JOIN users u ON u.id = w.user_id
JOIN category c ON c.id = w.category_id
";

$params = [];

/* 🔹 Category filter apply only if passed */
if (!empty($category)) {
    $sql .= " WHERE c.name = :category";
    $params[':category'] = $category;
}

/* 🔹 Latest workers first */
$sql .= " ORDER BY w.id DESC";

$stmt = $conn->prepare($sql);
$stmt->execute($params);
$workers = $stmt->fetchAll(PDO::FETCH_ASSOC);

/* 🔹 Final JSON response */
echo json_encode([
    "success" => true,
    "count"   => count($workers),
    "workers" => $workers
]);
