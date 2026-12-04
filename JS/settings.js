document.addEventListener("DOMContentLoaded", function(){
    let modifyNameBtn = document.getElementById("modifyNameBtn");
    let modifySurnameBtn = document.getElementById("modifySurnameBtn");
    let modifyEmailBtn = document.getElementById("modifyEmailBtn");
    let modifySexBtn = document.getElementById("modifySexBtn");

    let nomeSetting = document.getElementById("nomeSetting");

    modifyNameBtn.addEventListener("click", function(){
        modifyName(nomeSetting, modifyNameBtn);
    })
})

function modifyName(nomeSetting, modifyNameBtn){
    let nomeSettingValue = nomeSetting.textContent;
    let nameTextSetting = document.getElementById("nameTextSetting");

    nomeSetting.style.display = "none";

    let input = document.createElement("input");
    nameTextSetting.after(input);
    input.classList.add("inputModifyName");
    input.value = nomeSettingValue;

    modifyNameBtn.textContent = "Conferma";

    modifyNameBtn.addEventListener("click", function(){
        modifyNameConfirm(input);
    })
}

function modifyNameConfirm(input){

}