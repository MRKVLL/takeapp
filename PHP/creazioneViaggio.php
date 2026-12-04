<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connessione al database fallita: " . $conn->connect_error);
    }

    $destinazione = $_POST["destinazione"];
    $inizio = $_POST["inizio"];
    $fine = $_POST["fine"];
    $partecipanti = $_POST["partecipanti"];
    $descrizione = $_POST["descrizione"];
    $proprietario = $_POST["proprietario"];

    $nomeImg = $_FILES["imgViaggio"]["name"];
    $tmpImg = $_FILES["imgViaggio"]["tmp_name"];
    $percorsoImg = "/Foto/Viaggi/$nomeImg";

    if (move_uploaded_file($tmpImg, $_SERVER['DOCUMENT_ROOT'] . $percorsoImg)) {
        echo "Immagine caricata con successo. ";
    } else {
        echo "Errore durante il caricamento dell'immagine. ";
    }

    $sql = "SELECT ID FROM Viaggi ORDER BY ID DESC LIMIT 1";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();

    $result = $stmt -> get_result();

    $idViaggio = 1;
    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        $idViaggio = intval($row["ID"]) + 1;
    }

    $idProprietario = "NOT FOUND";

    $sql = "SELECT ID FROM Utenti WHERE Email = ?";
    $stmt = $conn -> prepare($sql);
    $stmt -> bind_param("s", $proprietario);
    $stmt -> execute();

    $result = $stmt -> get_result();

    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        $idProprietario = $row["ID"];
    }

    $sql = "INSERT INTO Viaggi (Destinazione, Proprietario, Inizio, Fine, Partecipanti, Foto, Bio)
            VALUES (?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conn -> prepare($sql);
    $stmt -> bind_param("iississ", $destinazione, $idProprietario, $inizio, $fine, $partecipanti, $percorsoImg, $descrizione);
    $stmt -> execute();

    $result = $stmt -> get_result();

    if ($result) {
        echo "Viaggio inserito con successo nel database.";
    } else {
        echo "Errore durante l'inserimento del viaggio nel database: " . $conn->error;
    }

    $conn->close();
?>