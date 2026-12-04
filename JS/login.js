document.addEventListener("DOMContentLoaded", function(){
    let emailInput = document.getElementById("email");
    let passwordInput = document.getElementById("password");
    let form = document.getElementById("form");
    let vediBtn = document.getElementById("vedi");

    form.addEventListener("submit", function(){
        check(emailInput, passwordInput);
    })

    vediBtn.addEventListener("click", function(){
        vediPassword(passwordInput);
    })
})

function check(emailInput, passwordInput){
    let email = emailInput.value;
    let password = passwordInput.value;

    let chiocciolaPos;
    let puntoPos;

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
        event.preventDefault();
    }

    savingData(email);
}

function savingData(email){
    sessionStorage.setItem("email", email);
}

function vediPassword(passwordInput){
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
    }else{
        passwordInput.type = "password";
    }
}