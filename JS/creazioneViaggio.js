$(document).ready(function () {
  if (sessionStorage.getItem("email") == null) {
    window.location = "https://takeapp.it";
  }

  getDestinazioni();
  getInfo();
});

function getDestinazioni() {
  let selectDestinazione = $("#destinazione");

  $.ajax({
    url: "/PHPQuery/queryCreazioneViaggio.php",
    type: "GET",
    dataType: "text",
    success: function (data) {
      let array = data.split("/");
      for (let i = 0; i < array.length - 1; i++) {
        selectDestinazione.append(
          $("<option></option>")
            .attr("value", i + 1)
            .text(array[i])
        );
      }
    },
    error: function (error) {
      console.log("Errore nella chiamata AJAX:", error);
    },
  });
}

function getInfo() {
  let selectDestinazione = document.getElementById("destinazione");
  let nomeDestinazione = document.getElementById("destText");

  selectDestinazione.addEventListener("change", function () {
    let destinazione = selectDestinazione.value;
    stringa = { destinazione: destinazione };

    let img = document.getElementById("outputImage");

    $.ajax({
      url: "/PHPQuery/queryCreazioneViaggioImg.php",
      type: "GET",
      dataType: "json",
      data: stringa,
      success: function (data) {
        img.style.backgroundImage = "url(" + data[0].Path + ")";
        nomeDestinazione.textContent = data[0].Destinazione;
      },
      error: function (error) {
        console.log("Errore nella chiamata AJAX:", error);
      },
    });
  });
}

function submitForm() {
  let destinazione = $("#destinazione").val();
  let inizio = $("#inizioViaggio").val();
  let fine = $("#fineViaggio").val();
  let partecipanti = $("#numPartecipanti").val();
  let descrizione = $("#descViaggio").val();
  let imgInput = $("#imgViaggio")[0].files[0];
  let proprietario = sessionStorage.getItem("email");

  let formData = new FormData();
  formData.append("destinazione", destinazione);
  formData.append("inizio", inizio);
  formData.append("fine", fine);
  formData.append("partecipanti", partecipanti);
  formData.append("descrizione", descrizione);
  formData.append("imgViaggio", imgInput);
  formData.append("proprietario", proprietario);

  $.ajax({
    url: "/PHP/creazioneViaggio.php",
    type: "POST",
    data: formData,
    processData: false,
    contentType: false,
    success: function (data) {
      console.log("Risposta AJAX:", data);
      window.location = "https://takeapp.it/HTML/home";
    },
    error: function (xhr, status, error) {
      console.log("Errore nella chiamata AJAX:", error);
      console.log("Dettagli:", xhr.responseText);
    },
  });
}
