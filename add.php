<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$text = $data['text'];
$amount = $data['amount'];

if ($text && $amount != "") {
  // Insert new transaction
  $stmt = $conn->prepare("INSERT INTO transactions (text, amount) VALUES (?, ?)");
  $stmt->bind_param("sd", $text, $amount);
  $stmt->execute();

  // Update salary
  $conn->query("UPDATE salary SET amount = amount + $amount WHERE id = 1");

  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "message" => "Missing fields"]);
}

$conn->close();
?>
