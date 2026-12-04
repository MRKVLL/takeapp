document.addEventListener("DOMContentLoaded", function(){
    let tokenInput = document.getElementById("token");
    let vediBtn = document.getElementById("show");
    let vediConfBtn = document.getElementById("showConf");
    let passwordInput = document.getElementById("password");
    let passwordConfInput = document.getElementById("passwordConf");
    let form = document.getElementById("form");
    let error = false;

    vediBtn.addEventListener("click", function(){
        vediPassword(passwordInput);
    })

    vediConfBtn.addEventListener("click", function(){
        vediConfPassword(passwordConfInput);
    })

    form.addEventListener("submit", function(){
        checkCredenziali(tokenInput, passwordInput, passwordConfInput, error);
    })
})

function checkCredenziali(tokenInput, passwordInput, passwordConfInput, error){
    let token = tokenInput.value;
    let password = passwordInput.value;
    let passwordConf = passwordConfInput.value;

    console.log(typeof token)

    let checkErrorePassword = false;

    let maiuscola = false;
    let minuscola = false;
    let numero = false;

    console.log(error);

    if(token.match(/^[0-9]+$/) != null){
        tokenInput.style.borderColor = "rgb(110, 0, 0)";
        tokenInput.style.backgroundColor = "rgb(173, 2, 2)";
        error = true;
        event.preventDefault();
    }

    checkPasswords(passwordInput, passwordConfInput)
    
    //controllo password
    if(password.length > 20 || password < 5){
        passwordInput.style.borderColor = "rgb(110, 0, 0)";
        passwordInput.style.backgroundColor = "rgb(173, 2, 2)";
        checkErrorePassword = true;
        event.preventDefault();
    }

    
    for(let i = 0; i < password.length; i++){
        
        if(password.charAt(i) == password.charAt(i).toUpperCase()){
            maiuscola = true;
        }else{
            minuscola = true;
        }

        if(/\d/.test(password)){
           numero = true; 
        }
    }

    if(!(maiuscola && minuscola && numero)){
        passwordInput.style.borderColor = "rgb(110, 0, 0)";
        passwordInput.style.backgroundColor = "rgb(173, 2, 2)";
        checkErrorePassword = true;
        event.preventDefault();
    }

    //controllo password di conferma
    if(passwordConf.length > 20 || passwordConf < 5){
        passwordConfInput.style.borderColor = "rgb(110, 0, 0)";
        passwordConfInput.style.backgroundColor = "rgb(173, 2, 2)";
        checkErrorePassword = true;
        event.preventDefault();
    }

    
    for(let i = 0; i < passwordConf.length; i++){
        
        if(passwordConf.charAt(i) == passwordConf.charAt(i).toUpperCase()){
            maiuscola = true;
        }else{
            minuscola = true;
        }

        if(/\d/.test(passwordConf)){
           numero = true; 
        }
    }

    if(!(maiuscola && minuscola && numero)){
        passwordConfInput.style.borderColor = "rgb(110, 0, 0)";
        passwordConfInput.style.backgroundColor = "rgb(173, 2, 2)";
        checkErrorePassword = true;
        event.preventDefault();
    }

    if(checkErrorePassword && !error){
        criteriPassword();
        error = true;
    }
}

function checkPasswords(passwordInput, passwordConfInput){
    let password = passwordInput.value;
    let passwordConf = passwordConfInput.value;

    if(!(password === passwordConf)){
        passwordConfInput.style.borderColor = "rgb(110, 0, 0)";
        passwordConfInput.style.backgroundColor = "rgb(173, 2, 2)";
        event.preventDefault();
    }
}

function criteriPassword(){
    let passwordDiv = document.getElementById("passwords");
    let requisitiPass = document.createElement("p");
    requisitiPass.style.color = "rgb(173, 2, 2)";
    requisitiPass.innerHTML = "Requisiti password:<br>almeno 5 caratteri<br>(almeno 1 lettera maiuscola - 1 lettera minuscola - 1 numero)"

    passwordDiv.appendChild(requisitiPass);
}

function vediPassword(passwordInput){
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
    }else{
        passwordInput.type = "password";
    }
}

function vediConfPassword(passwordConfInput){
    if(passwordConfInput.type === "password"){
        passwordConfInput.type = "text";
    }else{
        passwordConfInput.type = "password";
    }
}