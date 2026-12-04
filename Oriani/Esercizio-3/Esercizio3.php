<?php
    if(isset($_POST["selezionaTema"])){
        if(isset($_COOKIE["tema"])){
            setcookie("tema", $_POST["selezionaTema"], time() + 3600);
            echo '<body style="background-color:'.$_COOKIE["tema"].';">';
        } else {
            echo '<body style="background-color:'.$_POST["selezionaTema"].';">';
            setcookie("tema", $_POST["selezionaTema"], time() + 3600);
        }
    }
?>
