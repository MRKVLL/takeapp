<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    $sql = "SELECT Destinazione FROM Destinazioni ORDER BY Destinazione ASC";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();

    $result = $stmt -> get_result();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            echo $row["Destinazione"] . "/";
        }
    } else {
        echo json_encode(array("message" => "No destination found."));
    }

    $conn->close();
?>
