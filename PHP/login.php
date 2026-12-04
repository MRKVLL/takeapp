<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $email = $_POST["email"];
    $password = $_POST["password"];

    $email = strtolower($email);

    $check = false;

    $sql = "SELECT * FROM Utenti";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();

    $result = $stmt -> get_result();

    while ($utente = $result->fetch_assoc()) {
        if ($utente["Email"] == $email) {
            echo $utente["Email"];
            if ($utente["Password"] == $password) {
                echo $utente["Password"];
                $check = true;
                break;
            }
        }
    }

    if($check){
        header('Location: https://www.takeapp.it/HTML/home');
    }else{
        header('Location: https://www.takeapp.it');
    }
?>