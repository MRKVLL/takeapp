<?php    
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $destinazione = $_GET["destinazione"];

    $sql = "SELECT Destinazione, Path FROM Destinazioni WHERE ID=?";
    $stmt = $conn -> prepare($sql);
    $stmt -> bind_param("i", $destinazione);
    $stmt -> execute();

    $result = $stmt -> get_result();

    $img = array();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $img[] = $row;
        }

        echo json_encode($img);
    } else {
        echo json_encode(array("message" => "No destination found."));
    }

    $conn->close();
?>