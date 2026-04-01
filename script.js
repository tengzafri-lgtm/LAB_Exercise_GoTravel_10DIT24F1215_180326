
function loginUser(event) {
    event.preventDefault();

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

   
    if (password.length < 4) {
        alert("Password must be at least 4 characters!");
        return;
    }

    alert("Login Successful!");
    window.location.href = "home.html";
}



function validateForm(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let gender = document.querySelector('input[name="gender"]:checked');
    let range = document.getElementById("range").value;

    if (name === "" || email === "" || !gender) {
        alert("Please complete all required fields!");
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email!");
        return;
    }

  
    alert("Booking Successful!\n\nName: " + name +
          "\nEmail: " + email +
          "\nTravellers/Days: " + range);
}



document.addEventListener("DOMContentLoaded", function () {
    let tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    
    tooltipTriggerList.forEach(function (tooltipTriggerEl) {
        new bootstrap.Tooltip(tooltipTriggerEl);
    });
});



function updateRangeValue(val) {
    document.getElementById("rangeValue").innerText = val;
}