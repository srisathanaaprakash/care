// Paw Heaven Pet Care Website

document.addEventListener("DOMContentLoaded", function () {

    // Booking Form

    const bookingForm = document.getElementById("bookingForm");

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const ownerName =
            document.getElementById("ownerName").value;

        const petName =
            document.getElementById("petName").value;

        const petType =
            document.getElementById("petType").value;

        const service =
            document.getElementById("service").value;

        const date =
            document.getElementById("date").value;


        if (
            ownerName === "" ||
            petName === "" ||
            petType === "" ||
            service === "" ||
            date === ""
        ) {

            alert("Please fill in all the details.");

        } else {

            document.getElementById("message").innerHTML =
                "Thank you " + ownerName +
                "! Your appointment request for " +
                petName + " has been received.";

            bookingForm.reset();

        }

    });

});