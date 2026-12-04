$(document).ready(function () {
    ajaxCallTrips();

    let submit = document.getElementById("filterTripSubmit");

    submit.addEventListener("click", function(){
        event.preventDefault();
        ajaxCallTripsFilter();
    });
})

function ajaxCallTrips(){
    $.ajax({
        url: '/PHPQuery/queryViaggi.php',
        type: 'GET',
        dataType: 'json',
        success: function (data) {
            displayTrips(data);
        },
        error: function (error) {
            console.log('Errore nella chiamata AJAX:', error);
        }
    });
}

function displayTrips(data) {
    let container = $(".menu");
    let cont = 0;
    let divRow;

    data.forEach(function(trip) {
        if (cont % 2 == 0) {
            divRow = $('<div class="tripRow"></div>');
        }

        let tripHTML = $('<div class="trip" onclick="openPopupCall(' + trip.ID + ')"></div>');

        let tripImg = $('<div class="tripImg"></div>');
        tripImg.css('background-image', 'url(' + trip.Foto + ')');
        tripHTML.append(tripImg);

        let innerDiv = $('<div class="tripInfo"></div>');
        innerDiv.append('<p class="tripTitle">' + trip.Destinazione + ' by ' + trip.Proprietario + '</p>');

        tripHTML.append(innerDiv);
        divRow.append(tripHTML);

        if (cont % 2 == 0) {
            container.append(divRow);
        }

        cont++;
    });
}

function ajaxCallTripsFilter(){
    let owner = document.getElementById("tripOwner").value;
    let destination = document.getElementById("filterTripDest").value;

    let string = {"owner": owner, "destination": destination};

    $.ajax({
        url: '/PHP/filters.php',
        type: 'GET',
        dataType: 'json',
        data: string,
        success: function (data) {
            removeTrips();
            displayTrips(data);
        },
        error: function (error) {
            console.log('Errore nella chiamata AJAX:', error);
        }
    });


}

function removeTrips(){
    let tripRows = document.getElementsByClassName("tripRow");

    for(let i = tripRows.length - 1; i >= 0; i--){
        tripRows[i].remove();
    }
}

function openPopupCall(tripID) {
    let trip = {"id": tripID};

    $.ajax({
        url: '/PHPQuery/queryViaggiInfo.php',
        type: 'GET',
        dataType: 'json',
        data: trip,
        success: function (data) {
            
            if (data && data.length > 0) {
                let tripInfo = data[0];
                createPopup(tripInfo);
            } else {
                console.log('Nessun dato trovato per il viaggio.');
            }
        },
        error: function (error) {
            console.log('Errore nella chiamata AJAX:', error);
        }
    });
}

function createPopup(tripInfo) {
    let popupInner = document.getElementById("inner");
    popupInner.innerHTML = '';

    let header = document.createElement('div');
    header.classList.add('header');
    header.innerHTML = '<h3><strong>' + tripInfo.Destinazione + '</strong><em> by ' + tripInfo.Proprietario + '</em></h3>';

    let closeButton = document.createElement('i');
    closeButton.id = 'closePopup';
    closeButton.classList.add("fas");
    closeButton.classList.add("fa-xmark");
    closeButton.addEventListener('click', function() {
        let popup = document.getElementById("popup");
        popup.classList.remove("open");
        let overlay = document.querySelector('.overlay');
        overlay.style.display = 'none';
    });
    header.appendChild(closeButton);

    popupInner.appendChild(header);

    let partecipanti = document.createElement('div');
    partecipanti.classList.add("divPartecipanti");
    partecipanti.innerHTML = "Partecipanti: " + tripInfo.Partecipanti;
    popupInner.appendChild(partecipanti);

    let about = document.createElement('div');
    about.classList.add('about');
    about.classList.add('bio');

    let aboutHeader = document.createElement('h4');
    aboutHeader.classList.add("about");
    aboutHeader.textContent = 'About';
    about.appendChild(aboutHeader);

    let bioLines = tripInfo.Bio.split('\n');
    bioLines.forEach(function(line) {
        let p = document.createElement('p');
        p.textContent = line;
        about.appendChild(p);
    });

    popupInner.appendChild(about);

    let button = document.createElement('button');
    button.classList.add('accept');
    button.textContent = 'TAKE A TRIP';
    popupInner.appendChild(button);

    let popup = document.getElementById("popup");
    popup.classList.add("open");

    let overlay = document.querySelector('.overlay');
    overlay.style.display = 'block';
}