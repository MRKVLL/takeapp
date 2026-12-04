<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $sql = "SELECT ID, Destinazione, Proprietario, Foto FROM Viaggi_vw ORDER BY DataCreazione DESC LIMIT 20";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();
    
    $result = $stmt -> get_result();

    $viaggi = array();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $viaggi[] = $row;
        }

        echo json_encode($viaggi);
    } else {
        echo json_encode(array("message" => "No trip found."));
    }

    $conn->close();
?>