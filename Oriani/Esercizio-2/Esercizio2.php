<?php
    if(!isset($_COOKIE["contatore"])){
        setcookie("contatore", 1, time() + 60);
    } else {
        $value = $_COOKIE["contatore"] + 1;
        setcookie("contatore", $value, time() + 60);
        echo("Hai eseguito l'accesso: ".$_COOKIE["contatore"]);
    }
?>