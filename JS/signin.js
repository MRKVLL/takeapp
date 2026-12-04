document.addEventListener("DOMContentLoaded", function(){
    let nomeInput = document.getElementById("name");
    let cognomeInput = document.getElementById("surname");
    let emailInput = document.getElementById("email");
    let passwordInput = document.getElementById("password");
    let passwordConfInput = document.getElementById("passwordConf");
    let form = document.getElementById("form");
    let vediBtn = document.getElementById("show");
    let vediConfBtn = document.getElementById("showConf");
    let error = false;

    form.addEventListener("submit", function(){
        checkCredenziali(nomeInput, cognomeInput, emailInput, passwordInput, passwordConfInput, error);
    })

    vediBtn.addEventListener("click", function(){
        vediPassword(passwordInput);
    })

    vediConfBtn.addEventListener("click", function(){
        vediConfPassword(passwordConfInput);
    })
})

function checkCredenziali(nomeInput, cognomeInput, emailInput, passwordInput, passwordConfInput, error){
    let nome = nomeInput.value;
    let cognome = cognomeInput.value;
    let email = emailInput.value;
    let password = passwordInput.value;
    let passwordConf = passwordConfInput.value;

    let chiocciolaPos;
    let puntoPos;

    let checkErrorePassword = false;

    let maiuscola = false;
    let minuscola = false;
    let numero = false;

    console.log(error);

    checkPasswords(passwordInput, passwordConfInput)

    //Controllo nome
    if (nome.length > 15 || nome.length < 1) {
        nomeInput.style.borderColor = "rgb(110, 0, 0)";
        nomeInput.style.backgroundColor = "rgb(173, 2, 2)";
        event.preventDefault();
    }

    
    //Controllo cognome
    if(cognome.length > 15 || cognome.length < 1){
        cognomeInput.style.borderColor = "rgb(110, 0, 0)";
        cognomeInput.style.backgroundColor = "rgb(173, 2, 2)";
        event.preventDefault();
    }

    //Controllo email
    if(email.length > 50 || email.length < 1){
        emailInput.style.borderColor = "rgb(110, 0, 0)";
        emailInput.style.backgroundColor = "rgb(173, 2, 2)";
        event.preventDefault();
    }

    if(!(email.includes('@') || email.includes('.') || email.includes(' '))){
        emailInput.style.borderColor = "rgb(110, 0, 0)";
        emailInput.style.backgroundColor = "rgb(173, 2, 2)";
        event.preventDefault();
    }

    for(let i = 0; i < email.length; i++){
        if(email.charAt(i) == '@'){
            chiocciolaPos = i;
        }else if(email.charAt(i) == '.'){
            puntoPos = i;
        }
    }

    if(chiocciolaPos >= puntoPos + 1){
        emailInput.style.borderColor = "rgb(110, 0, 0)";
        emailInput.style.backgroundColor = "rgb(173, 2, 2)";
        event.preventDefault();
    }

    if(puntoPos + 1 == email.length){
        emailInput.style.borderColor = "rgb(110, 0, 0)";
        emailInput.style.backgroundColor = "rgb(173, 2, 2)";
        event.preventDefault();
    }

    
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

    savingData(email);
}

function savingData(email){
    sessionStorage.setItem("email", email);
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