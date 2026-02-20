// ✅ Final login form handler (fixed)
document.getElementById("login-form")?.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();

    // Validation checks
    if (!email || !password) {
        alert("Please fill in all fields: email and password.");
        return;
    }

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
       alert("Password must be at least 8 characters long, include one uppercase, one lowercase, one digit, and one special character.");

        return;
    }

    // Post data to server
    fetch('http://127.0.0.1:5000/api/users/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            password: password,
        }),
    })
    .then((response) => response.json())
    .then((data) => {
        if (data.success) {
    const storedName = localStorage.getItem('user:' + email.toLowerCase());
    localStorage.setItem('username', storedName || 'Logged In User');
    localStorage.setItem('loggedInEmail', email.toLowerCase());
    window.location.href = 'dashboard.html';
}
 else {
            alert(data.message);
        }
    })
    .catch(err => {
        console.error('❌ Login error:', err);
        alert('Server error. Please try again.');
    });
});

// ✅ Final registration form handler
document.getElementById("register-form")?.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();

    // Validation checks
    if (!name || !email || !password) {
        alert("Please fill in all fields: name, email, and password.");
        return;
    }

   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
       alert("Password must be at least 8 characters long, include one uppercase, one lowercase, one digit, and one special character.");

        return;
    }

    fetch('http://127.0.0.1:5000/api/users/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
    })
    .then((response) => response.json())
    .then((data) => {
        if (data.success) {
            alert("Registration successful!");
localStorage.setItem('username', name);              // For dashboard
localStorage.setItem('user:' + email, name);         // For future login to find it
 // Store name after successful registration
window.location.href = 'dashboard.html'; // Redirect directly to dashboard


          
        } else {
            alert(data.message);
        }
    })
    .catch((error) => {
        console.error('Error:', error);
        alert('Something went wrong. Please try again.');
    });
});



// ✅ Event booking form
document.getElementById("event-booking-form")?.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("booking-name")?.value.trim();
    const email = document.getElementById("booking-email")?.value.trim();
    const eventDate = document.getElementById("booking-event-date")?.value.trim();

    if (!name || !email || !eventDate) {
        alert("Please fill in all fields: name, email, and event date.");
        return;
    }

    fetch('http://127.0.0.1:5000/api/bookings/book-event', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, eventDate }),
    })
    .then((response) => response.json())
    .then((data) => {
    console.log("Booking response:", data);
    
    if (data.success || data.message === "Event booked successfully") {
        const qrCodeData = `Name: ${name}, Email: ${email}, Event Date: ${eventDate}`;
        generateQRCode(qrCodeData);
        alert("Event booked successfully! QR code generated.");
    } else {
        alert(data.message || "Booking failed.");
    }
})

    })
    .catch((error) => {
        console.error('Error:', error);
        alert('Something went wrong. Please try again.');
    });




function generateQRCode(data) {
    const qrContainer = document.getElementById("qrContainer");
    if (!qrContainer) {
        console.error("❌ QR Code container not found!");
        return;
    }

    qrContainer.innerHTML = ''; // Clear old code

    
    // 🔍 DEBUG: Check if QRCode is loaded
    console.log("QRCode object type:", typeof QRCode);

        // Log before generating QR code
    console.log("🚀 Preparing to generate QR code...");
    try {
        new QRCode(qrContainer, {
            text: data,
            width: 128,
            height: 128,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: 1 // ✅ FIXED: use 1 for Low error correction
        });
        console.log("✅ QR code generated!");
    } catch (err) {
        console.error("❌ Error generating QR code:", err);
    }
}




// ✅ Display name on dashboard
document.addEventListener("DOMContentLoaded", () => {
    const userName = localStorage.getItem("username");
    if (userName && document.getElementById("displayName")) {
        document.getElementById("displayName").textContent = userName;
    }
});



document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector('.password-toggle');
    const passwordInput = document.querySelector('#password');
    if (toggle && passwordInput) {
        toggle.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }
});



document.getElementById("addEventForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const description = document.getElementById("eventDescription").value.trim();
    const date = document.getElementById("eventDate").value.trim();
    const slots = document.getElementById("eventSlots").value.trim();
    const imageInput = document.getElementById("eventImage");

    if (!name || !description || !date || !slots) {
        alert("Please fill in all required fields.");
        return;
    }

    // Handle image
    let imageUrl = "images/default.png"; // fallback
    if (imageInput.files && imageInput.files[0]) {
        imageUrl = URL.createObjectURL(imageInput.files[0]);
    }

    // Create new event object
    const newEvent = { name, description, date, slots, imageUrl };

    // Save to localStorage
    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.push(newEvent);
    localStorage.setItem("events", JSON.stringify(events));

    // Add event to UI immediately
    addEventCard(newEvent);

    // Reset form + close modal
    document.getElementById("addEventForm").reset();
    const modal = bootstrap.Modal.getInstance(document.getElementById("addEventModal"));
    modal.hide();
});

// ✅ Function to create and append event card
function addEventCard(event) {
    const eventContainer = document.querySelector(".row"); // parent div of cards
    const newCard = document.createElement("div");
    newCard.className = "col-md-4 mb-4";
    newCard.innerHTML = `
        <div class="card">
            <img src="${event.imageUrl}" class="card-img-top" alt="${event.name}">
            <div class="card-body">
                <h5 class="card-title">${event.name}</h5>
                <p class="card-text">${event.description}</p>
                <p><small><b>Date:</b> ${event.date}</small></p>
                <p><small><b>Slots:</b> ${event.slots}</small></p>
                <a href="book-event.html" class="btn btn-primary">Book Now</a>
            </div>
        </div>
    `;
    eventContainer.appendChild(newCard);
}

// ✅ Load saved events on page load
document.addEventListener("DOMContentLoaded", () => {
    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.forEach(event => addEventCard(event));
});