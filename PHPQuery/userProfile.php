<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $email = $_POST["user"];

    $email = strtolower($email);

    $sql = "SELECT * FROM Utenti WHERE Email=?";
    $stmt = $conn -> prepare($sql);
    $stmt -> bind_param("s", $email);
    $stmt -> execute();

    $result = $stmt -> get_result();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            echo json_encode($row);
        }
        
    } else {
        echo json_encode(array("message" => "No user found."));
    }

    $conn->close();
?>