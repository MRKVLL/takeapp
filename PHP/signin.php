<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    $nome = $_POST["name"];
    $cognome = $_POST["surname"];
    $email = $_POST["email"];
    $password = $_POST["password"];
    $token = rand(1111, 9999);

    $check = true;

    $sql = "SELECT * FROM Utenti";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();

    $result = $stmt -> get_result();

    foreach($result as $utente){
        if($utente["Email"] == strtolower($email)){
            $check = false;
        }
    }

    $insertEmail = strtolower($email);

    if($check){

        echo "if";

        $sql = "INSERT INTO Utenti (Nome, Cognome, Email, Password, Token) VALUES (?, ?, ?, ?, ?)";
        $stmt = $conn -> prepare($sql);
        $stmt -> bind_param("ssssi", $nome, $cognome, $insertEmail, $password, $token);
        $stmt -> execute();

        $result = $stmt -> get_result();

        header('Location: https://www.takeapp.it/HTML/home');

    }else{
        echo "Questo utente esiste di già";
    }

    mysqli_close($conn);
?>
