const addEventBtn = document.getElementById("addEventBtn");
const eventsContainer = document.getElementById("eventsContainer");
const clearEventsBtn = document.getElementById("clearEvents");
const addSampleBtn = document.getElementById("addSample");

const titleInput = document.getElementById("eventTitle");
const dateInput = document.getElementById("eventDate");
const categoryInput = document.getElementById("eventCategory");
const descriptionInput = document.getElementById("eventDescription");

const keyDisplay = document.getElementById("keyDisplay");

// Add Event
addEventBtn.addEventListener("click", function () {

    if (titleInput.value === "" || dateInput.value === "") {
        alert("Please fill required fields!");
        return;
    }

    const eventCard = document.createElement("div");
    eventCard.classList.add("event-card");

    eventCard.innerHTML = `
        <h3>${titleInput.value}</h3>
        <p><strong>Date:</strong> ${dateInput.value}</p>
        <p><strong>Category:</strong> ${categoryInput.value}</p>
        <p>${descriptionInput.value}</p>
    `;

    if (eventsContainer.querySelector(".empty-message")) {
        eventsContainer.innerHTML = "";
    }

    eventsContainer.appendChild(eventCard);

    // Clear fields
    titleInput.value = "";
    dateInput.value = "";
    descriptionInput.value = "";
});

// Clear All Events
clearEventsBtn.addEventListener("click", function () {
    eventsContainer.innerHTML = '<p class="empty-message">No events yet. Add your first event!</p>';
});

// Add Sample Events
addSampleBtn.addEventListener("click", function () {

    const samples = [
        { title: "Tech Conference", date: "2026-02-10", category: "Conference", desc: "Annual tech meet." },
        { title: "JS Workshop", date: "2026-03-05", category: "Workshop", desc: "Hands-on JavaScript training." }
    ];

    eventsContainer.innerHTML = "";

    samples.forEach(event => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p><strong>Category:</strong> ${event.category}</p>
            <p>${event.desc}</p>
        `;

        eventsContainer.appendChild(card);
    });
});

// Key Press Demo
document.addEventListener("keydown", function (e) {
    keyDisplay.textContent = e.key;
});