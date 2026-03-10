<?php
$host = "localhost";
$user = "root"; // default user
$pass = "";     // default password is empty in XAMPP
$dbname = "portfolio_db";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
