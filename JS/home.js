$(document).ready(function () {
  if (sessionStorage.getItem("email") == null) {
    window.location = "https://takeapp.it";
  }

  let createTripBtn = document.getElementById("createTrip");
  createTripBtn.addEventListener("click", createTrip);

  scrolling();
  viaggiShow();
  inEvidenzaShow();
  userInfo();
});

function createTrip() {
  window.location = "https://takeapp.it/HTML/creazioneViaggio";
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

function viaggiShow() {
  $.ajax({
    url: "/PHPQuery/queryViaggi.php",
    type: "GET",
    dataType: "json",
    success: function (data) {
      displayTrips(data);
    },
    error: function (error) {
      console.log("Errore nella chiamata AJAX:", error);
    },
  });

  function displayTrips(trips) {
    let container = document.getElementById("tripSlider");

    trips.forEach(function (trip) {

      let tripHtml = document.createElement("div");
      tripHtml.id = trip.ID;
      tripHtml.classList.add("trip");
      tripHtml.classList.add("tripTiles");
      tripHtml.onclick = function () {
        openPopupCall(trip.ID);
      };
      tripHtml.style.backgroundImage = "url(" + trip.Foto + ")";

      let tripDataHtml = document.createElement("div");
      tripDataHtml.classList.add("tripData");

      let tripTitle = document.createElement("p");
      tripTitle.classList.add("tripTitle");
      tripTitle.textContent = trip.Destinazione;

      let br = document.createElement("br");

      let tripOwner = document.createElement("p");
      tripOwner.classList.add("tripOwner");
      tripOwner.textContent = "by " + trip.Proprietario;

      let br2 = document.createElement("br");

      tripDataHtml.appendChild(tripTitle);
      tripDataHtml.appendChild(br);
      tripDataHtml.appendChild(tripOwner);
      tripDataHtml.appendChild(br2);

      tripHtml.appendChild(tripDataHtml);

      container.append(tripHtml);
    });
  }
}

function inEvidenzaShow() {
  $.ajax({
    url: "/PHPQuery/queryDestinazioni.php",
    type: "GET",
    dataType: "json",
    success: function (data) {
      displayDestinazioni(data);
    },
    error: function (error) {
      console.log("Errore nella chiamata AJAX:", error);
    },
  });

  function displayDestinazioni(dests) {
    let container = $("#destSlider");

    dests.forEach(function (dest) {
      /*let destHtml = $('<div id="'+ dest.ID +'" class="destination destTiles">');
      
                destHtml.css('background-image', 'url(' + dest.Path + ')');
      
                let destInfo = $('<div class="destInfo">');
      
                destInfo.append('<i class="fas fa-location-pin"></i>')
      
                destInfo.append('<p class="destText">' + dest.Destinazione + '</p><br>');
      
                let destInteractions = $('<div class="destInteractions">');
      
                destInteractions.append('<i class="fa-regular fa-heart" onclick=addLike("'+ dest.ID+'")></i>');
                destInteractions.append('<p id="like-'+ dest.ID +'">' + dest.Likes + '</p>');
      
                destInteractions.append('<i class="fa-regular fa-bookmark" onclick=addBookmark("'+ dest.ID+'")></i>');
                destInteractions.append('<p id="bookmark-'+ dest.ID +'">' + dest.Salvati + '</p>');
      
                destInfo.append(destInteractions);
      
                destHtml
                
                container.append(destHtml);*/

      let destHtml = document.createElement("div");
      destHtml.id = dest.ID;
      destHtml.classList.add("destination");
      destHtml.classList.add("destTiles");
      destHtml.style.backgroundImage = "url(" + dest.Path + ")";

      let destInfo = document.createElement("div");
      destInfo.classList.add("destInfo");

      let locationPin = document.createElement("i");
      locationPin.classList.add("fas");
      locationPin.classList.add("fa-location-pin");

      let destText = document.createElement("p");
      destText.classList.add("destText");
      destText.textContent = dest.Destinazione;

      let br = document.createElement("br");

      let destInteractions = document.createElement("div");
      destInteractions.classList.add("destInteractions");

      let likeImg = document.createElement("i");
      likeImg.classList.add("fa-regular");
      likeImg.classList.add("fa-heart");
      likeImg.onclick = addLike(dest.ID);

      let likeText = document.createElement("p");
      likeText.id = "like-" + dest.ID;
      likeText.textContent = dest.Likes;

      let saveImg = document.createElement("i");
      saveImg.classList.add("fa-regular");
      saveImg.classList.add("fa-bookmark");
      saveImg.onclick = addBookmark(dest.ID);

      let saveText = document.createElement("p");
      saveText.id = "like-" + dest.ID;
      saveText.textContent = dest.Salvati;

      destInteractions.appendChild(likeImg);
      destInteractions.appendChild(likeText);

      destInteractions.appendChild(saveImg);
      destInteractions.appendChild(saveText);

      destInfo.appendChild(locationPin);
      destInfo.appendChild(destText);
      destInfo.appendChild(br);
      destInfo.appendChild(destInteractions);

      destHtml.appendChild(destInfo);

      container.append(destHtml);
    });
  }
}

function addLike(id) {
  /*let elementID = "like-" + id;
      console.log(elementID);
      let like = document.getElementById(elementID).textContent;
      //console.log(like);
      like = parseInt(like);
      like++;
      document.getElementById(elementID).textContent = like;*/
}

function addBookmark() { }

function userInfo() {
  let email = { email: sessionStorage.getItem("email") };

  $.ajax({
    url: "/PHPQuery/queryUserInfo.php",
    type: "POST",
    dataType: "json",
    data: email,
    success: function (data) {
      let helloElement = document.getElementById("hello");
      helloElement.textContentText += " " + data[0]["Nome"] + "!";
    },
    error: function (error) {
      console.log("Errore nella chiamata AJAX:", error);
    },
  });
}

function openPopupCall(tripID) {
  let trip = { id: tripID };

  $.ajax({
    url: "/PHPQuery/queryViaggiInfo.php",
    type: "GET",
    dataType: "json",
    data: trip,
    success: function (data) {
      if (data && data.length > 0) {
        let tripInfo = data[0];
        createPopup(tripInfo);
      } else {
        console.log("Nessun dato trovato per il viaggio.");
      }
    },
    error: function (error) {
      console.log("Errore nella chiamata AJAX:", error);
    },
  });
}

function createPopup(tripInfo) {
  let popupInner = document.getElementById("inner");
  popupInner.textContent = "";

  let header = document.createElement("div");
  header.classList.add("header");
  header.innerHTML =
    "<h3><strong>" +
    tripInfo.Destinazione +
    "</strong><em> by " +
    tripInfo.Proprietario +
    "</em></h3>";

  let closeButton = document.createElement("i");
  closeButton.id = "closePopup";
  closeButton.classList.add("fas");
  closeButton.classList.add("fa-xmark");
  closeButton.addEventListener("click", function () {
    let popup = document.getElementById("popup");
    popup.classList.remove("open");
    let overlay = document.querySelector(".overlay");
    overlay.style.display = "none";
  });
  header.appendChild(closeButton);

  popupInner.appendChild(header);

  let partecipanti = document.createElement("div");
  partecipanti.classList.add("divPartecipanti");
  let textPartecipanti = document.createElement("p");
  textPartecipanti.textContent = "Partecipanti: " + tripInfo.Partecipanti;
  partecipanti.appendChild(textPartecipanti);
  popupInner.appendChild(partecipanti);

  let dataInizio = document.createElement("div");

  let about = document.createElement("div");
  about.classList.add("about");
  about.classList.add("bio");

  let aboutHeader = document.createElement("h4");
  aboutHeader.classList.add("about");
  aboutHeader.textContent = "About";
  about.appendChild(aboutHeader);

  let bioLines = tripInfo.Bio.split("\n");
  bioLines.forEach(function (line) {
    let p = document.createElement("p");
    p.textContent = line;
    about.appendChild(p);
  });

  popupInner.appendChild(about);

  let button = document.createElement("button");
  button.classList.add("accept");
  button.textContent = "TAKE A TRIP";
  popupInner.appendChild(button);

  let popup = document.getElementById("popup");
  popup.classList.add("open");

  let overlay = document.querySelector(".overlay");
  overlay.style.display = "block";
}
