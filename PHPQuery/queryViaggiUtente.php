<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connessione al database fallita: " . $conn->connect_error);
    }

    $utente = $_POST["user"];

    $sql = "SELECT Nome, Cognome FROM Utenti WHERE Email = ?";
    $stmt = $conn -> prepare($sql);
    $stmt -> bind_param("s", $utente);
    $stmt -> execute();

    $result = $stmt -> get_result();

    $row = $result -> fetch_assoc();

    $proprietario = $row["Nome"] . " " . $row["Cognome"];

    $sql = "SELECT * FROM Viaggi_vw WHERE Proprietario = ? ORDER BY DataCreazione DESC";
    $stmt = $conn -> prepare($sql);
    $stmt -> bind_param("s", $proprietario);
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