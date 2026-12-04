<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $id = $_GET["id"];

    $sql = "SELECT * FROM Viaggi_vw WHERE ID=?";
    $stmt = $conn -> prepare($sql);
    $stmt -> bind_param("i", $id);
    $stmt -> execute();

    $result = $stmt -> get_result();

    $trip = array();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $trip[] = $row;
        }

        echo json_encode($trip);
    } else {
        echo json_encode(array("message" => "No trip found."));
    }

    $conn->close();
?>