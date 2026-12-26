
// Registration popup
const openButton = document.getElementById("openRegistration");
const closeButton = document.getElementById("closeRegistration");
const registrationModal = document.getElementById("registrationModal");

openButton.addEventListener("click", function() {
    registrationModal.style.display = "flex";
});

closeButton.addEventListener("click", function() {
    registrationModal.style.display = "none";
});

registrationModal.addEventListener("click", function(event) {
    if (event.target === registrationModal) {
        registrationModal.style.display = "none";
    }
});

// Registration form
const donorForm = document.getElementById("donorForm");



// Find Donor popup
const openFindDonor = document.getElementById("openFindDonor");
const closeFindDonor = document.getElementById("closeFindDonor");
const findDonorModal = document.getElementById("findDonorModal");

openFindDonor.addEventListener("click", function() {
    findDonorModal.style.display = "flex";
});

closeFindDonor.addEventListener("click", function() {
    findDonorModal.style.display = "none";
});

// Find Donor form
const findDonorForm = document.getElementById("findDonorForm");

findDonorForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const bloodGroup = document.getElementById("searchBloodGroup").value;
    const city = document.getElementById("searchCity").value;

    

const matchingDonors = donors.filter(function(donor) {
    return donor.bloodGroup === bloodGroup &&
           donor.city.toLowerCase() === city.toLowerCase();
});

const resultsArea = document.getElementById("donorResults");

if (matchingDonors.length > 0) {
    resultsArea.innerHTML = "<h3>Matching Donors</h3>";

    matchingDonors.forEach(function(donor) {
        resultsArea.innerHTML += `
    <div class="donor-card">
        <h4>${donor.name}</h4>
        <p>Blood Group: ${donor.bloodGroup}</p>
        <p>City: ${donor.city}</p>
        <button class="call-btn" onclick="alert('Contact feature coming soon!')">
            Contact Donor
        </button>
    </div>
`;
    });
} else {
    resultsArea.innerHTML = "<p>No matching sample donors found.</p>";
}

findDonorForm.reset();
});
// Emergency Request Popup

const openEmergency = document.getElementById("openEmergency");
const emergencyModal = document.getElementById("emergencyModal");
const closeEmergency = document.getElementById("closeEmergency");

openEmergency.addEventListener("click", function() {
    emergencyModal.style.display = "flex";
});

closeEmergency.addEventListener("click", function() {
    emergencyModal.style.display = "none";
});

emergencyModal.addEventListener("click", function(event) {
    if (event.target === emergencyModal) {
        emergencyModal.style.display = "none";
    }
});

const emergencyForm = document.getElementById("emergencyForm");


// Volunteer Registration Popup

const openVolunteer = document.getElementById("openVolunteer");
const volunteerModal = document.getElementById("volunteerModal");
const closeVolunteer = document.getElementById("closeVolunteer");

openVolunteer.addEventListener("click", function() {
    volunteerModal.style.display = "flex";
});

closeVolunteer.addEventListener("click", function() {
    volunteerModal.style.display = "none";
});

volunteerModal.addEventListener("click", function(event) {
    if (event.target === volunteerModal) {
        volunteerModal.style.display = "none";
    }
});

const volunteerForm = document.getElementById("volunteerForm");

