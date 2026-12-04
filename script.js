document.getElementById("bookingForm").addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get form values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let checkin = document.getElementById("checkin").value;
    let checkout = document.getElementById("checkout").value;
    let room = document.getElementById("room").value;
    let guests = document.getElementById("guests").value;
    let payment = document.getElementById("payment").value;

    // Validate dates
    if (new Date(checkout) <= new Date(checkin)) {
        alert("Check-out date must be after check-in date!");
        return;
    }

    // Display success message
    document.getElementById("message").innerHTML =
        "Booking Successful!<br>" +
        "Welcome " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Phone: " + phone + "<br>" +
        "Room: " + room + "<br>" +
        "Guests: " + guests + "<br>" +
        "Payment: " + payment;

    // Clear form
    this.reset();

});