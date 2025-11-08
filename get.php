<?php
include "db.php";

// Fetch transactions
$sql = "SELECT * FROM transactions ORDER BY date DESC";
$result = $conn->query($sql);

$transactions = [];
while ($row = $result->fetch_assoc()) {
  $transactions[] = $row;
}

// Fetch salary
$salaryResult = $conn->query("SELECT amount FROM salary LIMIT 1");
$salary = $salaryResult->fetch_assoc()["amount"];

echo json_encode([
  "transactions" => $transactions,
  "salary" => $salary
]);

$conn->close();
?>
