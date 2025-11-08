<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$amount = $data['amount'];

if ($amount >= 0) {
  $conn->query("UPDATE salary SET amount = $amount WHERE id = 1");
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "message" => "Invalid amount"]);
}
$conn->close();
?>
