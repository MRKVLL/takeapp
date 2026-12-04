$(document).ready(function () {

    if (sessionStorage.getItem("email") == null) {
        window.location = "https://takeapp.it";
    }

    ajaxProfile();
    scrolling();
});

function ajaxProfile() {
    let user = sessionStorage.getItem("email");

    let stringa = { "user": user };

    $.ajax({
        url: '/PHPQuery/userProfile.php',
        type: 'POST',
        dataType: 'json',
        data: stringa,
        success: function (data) {
            showUserInfo(data);
        },
        error: function (error) {
            console.log('Errore nella chiamata AJAX:', error);
        }
    });

    $.ajax({
        url: '/PHPQuery/queryViaggiUtente.php',
        type: 'POST',
        dataType: 'json',
        data: stringa,
        success: function (data) {
            showUserTrips(data);
        },
        error: function (error) {
            console.log('Errore nella chiamata AJAX:', error);
        }
    });
}

function showUserInfo(user) {
    let divProfilePic = document.getElementById("divFotoProfilo");
    let profilePic = document.createElement("img");
    profilePic.src = user.FotoProfilo;
    profilePic.classList.add("imgProfilo");
    divProfilePic.appendChild(profilePic);

    let divUsername = document.getElementById("divNomeProfilo");
    let username = document.createElement("p");
    username.textContent = user.Nome + " " + user.Cognome;
    username.classList.add("textUsername");
    divUsername.appendChild(username);

    let divViaggi = document.getElementById("divViaggi");
    let viaggi = document.createElement("p");
    viaggi.classList.add("numViaggi");
    viaggi.textContent = user.NumeroViaggi;
    divViaggi.appendChild(viaggi);

    let divIscrizione = document.getElementById("divIscrizione");
    let iscrizione = document.createElement("p");
    iscrizione.classList.add("numIscrizione");
    let data = user.DataIscrizione.split(' ')[0];
    iscrizione.textContent = data;
    divIscrizione.appendChild(iscrizione);

    let divBio = document.getElementById("divBio");
    let bio = document.createElement("p");
    bio.textContent = user.Bio;
    divBio.appendChild(bio);
}

function showUserTrips(trips) {
    let container = $('#tripSlider');

    trips.forEach(function (trip) {
        let tripHtml = document.createElement('div');
        tripHtml.id = trip.ID;
        tripHtml.classList.add('trip');
        tripHtml.classList.add('tripTiles');
        tripHtml.style.backgroundImage = 'url(' + trip.Foto + ')';

        let tripDataHtml = document.createElement('div');
        tripDataHtml.classList = 'tripData';

        let tripTitle = document.createElement('p');
        tripTitle.textContent = trip.Destinazione;
        tripTitle.classList.add('tripTitle');

        let br = document.createElement('br');

        let tripOwner = document.createElement('p');
        tripOwner.textContent = 'by ' + trip.Proprietario;
        tripOwner.classList.add('tripOwner');

        let br2 = document.createElement('br');

        tripDataHtml.appendChild(tripTitle);
        tripDataHtml.appendChild(br);
        tripDataHtml.appendChild(tripOwner);
        tripDataHtml.appendChild(br2);

        tripHtml.append(tripDataHtml);

        container.append(tripHtml);
    });
}

function scrolling() {
    let isDragging = false;
    let touchStartX;
  
    $(".slider-container").on({
      wheel: function (e) {
        if (e.originalEvent.deltaY > 0) {
          $(this).scrollLeft($(this).scrollLeft() + 30);
          e.preventDefault();
        } else {
          $(this).scrollLeft($(this).scrollLeft() - 30);
          e.preventDefault();
        }
      },
      touchstart: function (e) {
        isDragging = true;
        touchStartX = e.originalEvent.touches[0].clientX;
      },
      touchmove: function (e) {
        if (!isDragging) return;
  
        let touchDeltaX = e.originalEvent.touches[0].clientX - touchStartX;
  
        if (touchDeltaX > 0) {
          $(this).scrollLeft($(this).scrollLeft() - 7);
          e.preventDefault();
        } else {
          $(this).scrollLeft($(this).scrollLeft() + 7);
          e.preventDefault();
        }
  
        touchStartX = e.originalEvent.touches[0].clientX;
      },
      "touchend touchcancel": function () {
        isDragging = false;
      },
    });
  }