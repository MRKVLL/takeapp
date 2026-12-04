<?php
    $conn = new mysqli("31.11.39.146", "Sql1765227", "NonCambia21!", "Sql1765227_1");

    $token = $_POST["token"];
    $password = $_POST["password"];
    $newToken = rand(1111, 9999);

    $check = false;

    $sql = "SELECT * FROM Utenti";
    $stmt = $conn -> prepare($sql);
    $stmt -> execute();

    $result = $stmt -> get_result();

    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            if($row["Token"] == $token){
                $check = true;
                break;
            }
        }
    }

    if($check){
        $sql = "UPDATE Utenti SET Password=? WHERE Token=?";
        $stmt = $conn -> prepare($sql);
        $stmt -> bind_param("si", $password, $token);
        $stmt -> execute();
        
        $sql = "UPDATE Utenti SET Token=? WHERE Token=?";
        $stmt = $conn -> prepare($sql);
        $stmt -> bind_param("ii", $newToken, $token);
        $stmt -> execute();
    }

    mysqli_close($conn);
?>