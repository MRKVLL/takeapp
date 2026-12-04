<?php

    if(isset($_COOKIE["username"])){
        echo('Il cookie esiste, benvenuto '.$_COOKIE["username"]);
    } else {
        echo('<form action="Esercizio1.php" method="POST">
        <input type="text" id="username" name="username" required>
        <input type="submit" id="invio" name="invio" value="INVIO">
        </form>');

        
        setcookie("username", $_POST["username"]);
    }
?>