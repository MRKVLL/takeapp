<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $sql = "SELECT ID, Destinazione, Likes, Salvati, Path FROM Destinazioni ORDER BY Likes DESC LIMIT 10";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();

    $result = $stmt -> get_result();

    $inEvidenza = array();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $inEvidenza[] = $row;
        }

        echo json_encode($inEvidenza);
    } else {
        echo json_encode(array("message" => "No destination found."));
    }

    $conn->close();
?>