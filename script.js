
/* =========================================
   BLOOD NETWORK - MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    setupRegister();
    setupLogin();
    setupDashboard();
});

/* =========================================
   REGISTER
========================================= */

function setupRegister() {
    const form = document.getElementById("registerForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const phone = document.getElementById("registerPhone").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const bloodGroup = document.getElementById("registerBloodGroup").value;
        const password = document.getElementById("registerPassword").value;
        const message = document.getElementById("registerMessage");

        if (!name || !phone || !email || !bloodGroup || !password) {
            message.textContent = "Please fill all fields.";
            message.style.color = "red";
            return;
        }

        let users = JSON.parse(localStorage.getItem("bloodUsers")) || [];

        if (users.some(user => user.email === email)) {
            message.textContent = "Email already registered.";
            message.style.color = "red";
            return;
        }

        users.push({
            id: Date.now(),
            name: name,
            phone: phone,
            email: email,
            bloodGroup: bloodGroup,
            password: password
        });

        localStorage.setItem("bloodUsers", JSON.stringify(users));

        message.textContent = "Registration successful!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    });
}

/* =========================================
   LOGIN
========================================= */

function setupLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const users = JSON.parse(localStorage.getItem("bloodUsers")) || [];

        const user = users.find(item =>
            item.email === email && item.password === password
        );

        if (!user) {
            message.textContent = "Invalid email or password.";
            message.style.color = "red";
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));

        message.textContent = "Login successful!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 500);
    });
}

/* =========================================
   DEMO DONORS
========================================= */

const donors = [
    { name: "Rahul Krishnan", phone: "9876543210", bloodGroup: "O+" },
    { name: "Anu Maria", phone: "9847123456", bloodGroup: "A+" },
    { name: "Arjun Raj", phone: "9567123489", bloodGroup: "B+" },
    { name: "Meera S", phone: "9632587410", bloodGroup: "O-" },
    { name: "Vishnu Kumar", phone: "9746123580", bloodGroup: "AB+" },
    { name: "Fathima Rahman", phone: "9895123476", bloodGroup: "A-" }
];

/* =========================================
   BLOOD COMPATIBILITY
========================================= */

const compatibility = {
    "A+": ["A+", "O+"],
    "A-": ["A-", "O-"],
    "B+": ["B+", "O+"],
    "B-": ["B-", "O-"],
    "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    "AB-": ["A-", "B-", "AB-", "O-"],
    "O+": ["O+"],
    "O-": ["O-"]
};

/* =========================================
   FIND MATCHING DONORS
========================================= */

function findMatchingDonors() {
    const bloodInput = document.getElementById("requiredBlood");
    const results = document.getElementById("matchingResults");

    if (!bloodInput || !results) return;

    if (!bloodInput.value) {
        results.textContent = "Please select a blood group.";
        return;
    }

    const matches = donors.filter(donor =>
        compatibility[bloodInput.value].includes(donor.bloodGroup)
    );

    results.innerHTML = "";

    if (matches.length === 0) {
        results.textContent = "No matching donors found.";
        return;
    }

    matches.forEach(donor => {
        const card = document.createElement("div");
        card.className = "donor-result";

        const info = document.createElement("div");
        info.className = "donor-info";

        const name = document.createElement("h3");
        name.textContent = donor.name;

        const group = document.createElement("p");
        group.textContent = "Blood Group: " + donor.bloodGroup;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + donor.phone;

        const call = document.createElement("a");
        call.href = "tel:" + donor.phone;
        call.className = "call-btn";
        call.textContent = "Call";

        info.append(name, group, phone);
        card.append(info, call);
        results.appendChild(card);
    });
}

/* =========================================
   HOSPITAL DATA
========================================= */

const hospitals = [
    {
        id: 1,
        name: "City Care Hospital",
        location: "Thrissur",
        phone: "0487-2420000"
    },
    {
        id: 2,
        name: "Amala Institute of Medical Sciences",
        location: "Amalanagar, Thrissur",
        phone: "0487-2304000"
    },
    {
        id: 3,
        name: "Jubilee Mission Medical College",
        location: "Thrissur",
        phone: "0487-2425121"
    },
    {
        id: 4,
        name: "Mother Hospital",
        location: "Olari, Thrissur",
        phone: "0487-2423516"
    },
    {
        id: 5,
        name: "Elite Mission Hospital",
        location: "Koorkenchery, Thrissur",
        phone: "0487-2430100"
    },
    {
        id: 6,
        name: "District General Hospital",
        location: "Thrissur",
        phone: "0487-2420400"
    }
];

/* =========================================
   DISPLAY HOSPITALS ON DASHBOARD
========================================= */

function loadHospitals() {
    const hospitalList = document.getElementById("hospitalList");
    if (!hospitalList) return;

    hospitalList.innerHTML = "";

    hospitals.forEach(hospital => {
        const card = document.createElement("div");
        card.className = "hospital-card";

        const name = document.createElement("h3");
        name.textContent = "🏥 " + hospital.name;

        const location = document.createElement("p");
        location.textContent = "📍 " + hospital.location;

        const phone = document.createElement("p");
        phone.append("📞 ");

        const link = document.createElement("a");
        link.href = "tel:" + hospital.phone;
        link.textContent = hospital.phone;

        phone.appendChild(link);
        card.append(name, location, phone);
        hospitalList.appendChild(card);
    });
}

/* =========================================
   HOSPITAL DROPDOWN - BLOOD REQUEST FORM
========================================= */

function loadHospitalsIntoRequestForm() {
    const hospitalSelect = document.getElementById("requestHospital");

    if (!hospitalSelect) {
        console.log("Hospital dropdown not found. Check dashboard.html ID.");
        return;
    }

    hospitalSelect.innerHTML = '<option value="">Select hospital</option>';

    hospitals.forEach(hospital => {
        const option = document.createElement("option");
        option.value = hospital.id;
        option.textContent = hospital.name + " - " + hospital.location;
        hospitalSelect.appendChild(option);
    });

    console.log("Hospital dropdown loaded:", hospitals.length, "hospitals");
}

/* =========================================
   DEMO PATIENTS
========================================= */

const patients = [
    { name: "Akhil", reason: "Accident Injury", bloodGroup: "O+", hospitalId: 1 },
    { name: "Anjali", reason: "Severe Anaemia", bloodGroup: "A+", hospitalId: 2 },
    { name: "Muhammed", reason: "Surgery", bloodGroup: "B+", hospitalId: 3 },
    { name: "Devika", reason: "Emergency Treatment", bloodGroup: "O-", hospitalId: 4 },
    { name: "Nikhil", reason: "Blood Loss", bloodGroup: "AB+", hospitalId: 5 },
    { name: "Fathima", reason: "Medical Emergency", bloodGroup: "A-", hospitalId: 6 }
];

/* =========================================
   LOAD PATIENTS
========================================= */

function loadPatients() {
    const patientList = document.getElementById("patientList");
    if (!patientList) return;

    patientList.innerHTML = "";

    patients.forEach(patient => {
        const hospital = hospitals.find(item => item.id === patient.hospitalId);

        const card = document.createElement("div");
        card.className = "patient-card";

        const name = document.createElement("h3");
        name.textContent = patient.name;

        const blood = document.createElement("p");
        blood.textContent = "Blood Group: " + patient.bloodGroup;

        const reason = document.createElement("p");
        reason.textContent = "Requirement: " + patient.reason;

        const hospitalName = document.createElement("p");
        hospitalName.textContent = "Hospital: " +
            (hospital ? hospital.name : "Not specified");

        card.append(name, blood, reason, hospitalName);
        patientList.appendChild(card);
    });
}

/* =========================================
   BLOOD REQUEST FORM
========================================= */

function setupBloodRequestForm() {
    const form = document.getElementById("bloodRequestForm");

    loadHospitalsIntoRequestForm();
    displayBloodRequests();

    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        const message = document.getElementById("requestMessage");

        if (!currentUser) {
            if (message) message.textContent = "Please log in first.";
            return;
        }

        const patientName = document.getElementById("requestPatientName").value.trim();
        const bloodGroup = document.getElementById("requestBloodGroup").value;
        const units = Number(document.getElementById("requestUnits").value);
        const hospitalId = Number(document.getElementById("requestHospital").value);
        const urgency = document.getElementById("requestUrgency").value;
        const contact = document.getElementById("requestContact").value.trim();

        if (
            !patientName ||
            !bloodGroup ||
            !hospitalId ||
            !urgency ||
            !/^\d{10}$/.test(contact) ||
            units < 1 ||
            units > 20
        ) {
            if (message) {
                message.textContent = "Please check all fields and enter a valid 10-digit phone number.";
                message.style.color = "red";
            }
            return;
        }

        const selectedHospital = hospitals.find(hospital => hospital.id === hospitalId);

        const request = {
            id: Date.now(),
            patientName: patientName,
            bloodGroup: bloodGroup,
            units: units,
            hospitalId: hospitalId,
            hospitalName: selectedHospital.name,
            urgency: urgency,
            contact: contact,
            status: "Pending",
            createdBy: currentUser.email,
            createdAt: new Date().toLocaleString()
        };

        const requests = JSON.parse(localStorage.getItem("bloodRequests")) || [];
        requests.unshift(request);

        localStorage.setItem("bloodRequests", JSON.stringify(requests));

        if (message) {
            message.textContent = "Blood request submitted successfully!";
            message.style.color = "green";
        }

        form.reset();
        loadHospitalsIntoRequestForm();
        displayBloodRequests();
    });
}

/* =========================================
   DISPLAY BLOOD REQUESTS
========================================= */

function displayBloodRequests() {
    const requestList = document.getElementById("bloodRequestList");
    if (!requestList) return;

    const requests = JSON.parse(localStorage.getItem("bloodRequests")) || [];
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    requestList.innerHTML = "";

    if (requests.length === 0) {
        requestList.textContent = "No blood requests submitted yet.";
        return;
    }

    requests.forEach(request => {
        const card = document.createElement("div");
        card.className = "patient-card";

        const title = document.createElement("h3");
        title.textContent = "🩸 " + request.patientName;

        const details = document.createElement("p");
        details.textContent =
            "Blood Group: " + request.bloodGroup +
            " | Units: " + request.units;

        const hospital = document.createElement("p");
        hospital.textContent = "Hospital: " + request.hospitalName;

        const urgency = document.createElement("p");
        urgency.textContent = "Emergency Level: " + request.urgency;

        const status = document.createElement("p");
        status.textContent = "Status: " + request.status;

        const contact = document.createElement("p");
        contact.textContent = "Contact: " + request.contact;

        card.append(title, details, hospital, urgency, status, contact);

        if (currentUser && request.createdBy === currentUser.email) {
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "logout-btn";
            deleteButton.textContent = "Delete Request";

            deleteButton.addEventListener("click", function () {
                if (!confirm("Delete this blood request?")) return;

                const updatedRequests = (
                    JSON.parse(localStorage.getItem("bloodRequests")) || []
                ).filter(item => item.id !== request.id);

                localStorage.setItem("bloodRequests", JSON.stringify(updatedRequests));
                displayBloodRequests();
            });

            card.appendChild(deleteButton);
        }

        requestList.appendChild(card);
    });
}

/* =========================================
   USER PROFILE
========================================= */

function displayUserProfile(user) {
    const fields = {
        userName: user.name,
        profileName: user.name,
        profilePhone: user.phone,
        profileEmail: user.email,
        profileBlood: user.bloodGroup
    };

    Object.keys(fields).forEach(id => {
        const element = document.getElementById(id);
        if (element) element.textContent = fields[id];
    });
}

/* =========================================
   DASHBOARD STATISTICS
========================================= */

function displayStatistics() {
    const donorCount = document.getElementById("donorCount");
    const hospitalCount = document.getElementById("hospitalCount");
    const patientCount = document.getElementById("patientCount");

    if (donorCount) donorCount.textContent = donors.length;
    if (hospitalCount) hospitalCount.textContent = hospitals.length;
    if (patientCount) patientCount.textContent = patients.length;
}

/* =========================================
   SETUP DASHBOARD
========================================= */

function setupDashboard() {
    const dashboard = document.querySelector(".dashboard-container");

    if (!dashboard) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location.href = "index.html";
        return;
    }

    displayUserProfile(currentUser);
    displayStatistics();
    loadHospitals();
    loadHospitalsIntoRequestForm();
    loadPatients();
    setupBloodRequestForm();
}

/* =========================================
   LOGOUT
========================================= */

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// ADD NEW HOSPITAL
const addHospitalForm = document.getElementById("addHospitalForm");

if (addHospitalForm) {
    addHospitalForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("newHospitalName").value.trim();
        const location = document.getElementById("newHospitalLocation").value.trim();
        const phone = document.getElementById("newHospitalPhone").value.trim();

        if (hospitals.some(h => h.name.toLowerCase() === name.toLowerCase())) {
            document.getElementById("addHospitalMessage").textContent =
                "Hospital already exists!";
            return;
        }

        const hospital = {
            id: Date.now(),
            name: name,
            location: location,
            phone: phone
        };

        hospitals.push(hospital);

        localStorage.setItem("extraHospitals", JSON.stringify(
            hospitals.filter(h => typeof h.id === "number")
        ));

        loadHospitals();
        loadHospitalsIntoRequestForm();
        loadNewPatientHospitalOptions();
        displayStatistics();

        document.getElementById("addHospitalMessage").textContent =
            "Hospital added successfully!";

        addHospitalForm.reset();
    });
}


// LOAD HOSPITALS INTO PATIENT FORM
function loadNewPatientHospitalOptions() {
    const select = document.getElementById("newPatientHospital");

    if (!select) return;

    select.innerHTML = '<option value="">Select hospital</option>';

    hospitals.forEach(function (hospital) {
        const option = document.createElement("option");
        option.value = hospital.id;
        option.textContent = hospital.name + " - " + hospital.location;
        select.appendChild(option);
    });
}


// ADD NEW PATIENT
const addPatientForm = document.getElementById("addPatientForm");

if (addPatientForm) {
    addPatientForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("newPatientName").value.trim();
        const bloodGroup = document.getElementById("newPatientBlood").value;
        const hospitalId = Number(
            document.getElementById("newPatientHospital").value
        );
        const contact = document.getElementById("newPatientContact").value.trim();

        const hospital = hospitals.find(h => h.id === hospitalId);

        if (!hospital) {
            document.getElementById("addPatientMessage").textContent =
                "Please select a hospital.";
            return;
        }

        const patient = {
            id: Date.now(),
            name: name,
            bloodGroup: bloodGroup,
            hospitalId: hospitalId,
            hospitalName: hospital.name,
            contact: contact
        };

        patients.push(patient);

        localStorage.setItem("extraPatients", JSON.stringify(
            patients.filter(p => typeof p.id === "number")
        ));

        loadPatients();
        displayStatistics();

        document.getElementById("addPatientMessage").textContent =
            "Patient added successfully!";

        addPatientForm.reset();
    });
}


// LOAD SAVED DATA
function loadExtraBloodNetworkData() {
    const savedHospitals = JSON.parse(
        localStorage.getItem("extraHospitals") || "[]"
    );

    savedHospitals.forEach(function (hospital) {
        if (!hospitals.some(h => h.id === hospital.id)) {
            hospitals.push(hospital);
        }
    });

    const savedPatients = JSON.parse(
        localStorage.getItem("extraPatients") || "[]"
    );

    savedPatients.forEach(function (patient) {
        if (!patients.some(p => p.id === patient.id)) {
            patients.push(patient);
        }
    });
}


// INITIALIZE ADD FORMS
loadExtraBloodNetworkData();
loadNewPatientHospitalOptions();
