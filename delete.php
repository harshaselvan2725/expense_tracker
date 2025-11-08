<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data['id'];

if ($id) {
  $stmt = $conn->prepare("DELETE FROM transactions WHERE id = ?");
  $stmt->bind_param("i", $id);
  $stmt->execute();
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false]);
}

$conn->close();
?>
