<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    $email = $_POST["email"];
    $oggetto = "Recupero password Take";

    $check = false;

    $sql = "SELECT * FROM Utenti";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();

    $result = $stmt -> get_result();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            if($row["Email"] == $email){
                $check = true;
                $token = $row["Token"];
            }
        }
    }else{
        echo "Nessuna riga trovata";
    }

    //echo json_encode($result);

    $messaggio = "Accedi a questo link per recuperare la password: https://www.takeapp.it/HTML/reimpostaPassword.html. Utilizza questo codice quando ti verrà chiesto: $token";

    if($check){
        mail($email, $oggetto, $messaggio);
    }else{
        echo "L'utente non esiste";
    }

    mysqli_close($conn);
?>