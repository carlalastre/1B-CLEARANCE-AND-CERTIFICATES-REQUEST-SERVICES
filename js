// SAMPLE REQUESTS

let requests = [
    {
        id: "REQ-001",
        service: "Barangay Clearance",
        date: "October 1, 2026",
        status: "Pending"
    },

    {
        id: "REQ-002",
        service: "Certificate of Residency",
        date: "October 2, 2026",
        status: "Processing"
    },

    {
        id: "REQ-003",
        service: "Certificate of Indigency",
        date: "October 3, 2026",
        status: "Approved"
    }
];


// SHOW PAGE

function showPage(pageName) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    // Show selected page
    document.getElementById(pageName).classList.remove("hidden");


    // Change title

    const titles = {
        dashboard: "Dashboard",
        request: "Request Service",
        requests: "My Requests",
        profile: "My Profile",
        settings: "Settings"
    };

    document.getElementById("pageTitle").textContent =
        titles[pageName];


    // Refresh requests

    if (pageName === "requests") {
        displayRequests();
    }

    if (pageName === "dashboard") {
        updateStatistics();
    }
}


// OPEN REQUEST FORM

function openRequest(serviceName) {

    showPage("request");

    document.getElementById("service").value =
        serviceName;
}


// SUBMIT REQUEST

function submitRequest(event) {

    event.preventDefault();

    const service =
        document.getElementById("service").value;

    const name =
        document.getElementById("fullName").value;

    const purpose =
        document.getElementById("purpose").value;


    if (!service || !name || !purpose) {

        alert("Please complete all fields.");

        return;
    }


    // Generate ID

    const newID =
        "REQ-" +
        String(requests.length + 1).padStart(3, "0");


    // Current date

    const date =
        new Date().toLocaleDateString(
            "en-US",
            {
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );


    // Add request

    requests.push({

        id: newID,

        service: service,

        date: date,

        status: "Pending"

    });


    alert(
        "Request submitted successfully!\n\nRequest ID: " +
        newID
    );


    // Clear form

    document.getElementById("service").value = "";

    document.getElementById("purpose").value = "";


    // Update dashboard

    updateStatistics();


    // Open requests

    showPage("requests");
}


// DISPLAY REQUESTS

function displayRequests() {

    const table =
        document.getElementById("requestTable");


    table.innerHTML = "";


    requests.forEach(request => {

        let statusClass =
            request.status.toLowerCase();


        table.innerHTML += `

            <tr>

                <td class="table-cell">
                    ${request.id}
                </td>

                <td class="table-cell">
                    ${request.service}
                </td>

                <td class="table-cell">
                    ${request.date}
                </td>

                <td class="table-cell">

                    <span class="status ${statusClass}">
                        ${request.status}
                    </span>

                </td>

            </tr>

        `;

    });
}


// UPDATE STATISTICS

function updateStatistics() {

    const total =
        requests.length;


    const pending =
        requests.filter(
            r => r.status === "Pending"
        ).length;


    const processing =
        requests.filter(
            r => r.status === "Processing"
        ).length;


    const approved =
        requests.filter(
            r => r.status === "Approved"
        ).length;


    document.getElementById("totalRequests")
        .textContent = total;

    document.getElementById("pendingRequests")
        .textContent = pending;

    document.getElementById("processingRequests")
        .textContent = processing;

    document.getElementById("approvedRequests")
        .textContent = approved;
}


// SETTINGS

function saveSettings() {

    const enabled =
        document.getElementById("notifications").checked;


    if (enabled) {

        alert("Notifications enabled.");

    } else {

        alert("Notifications disabled.");

    }
}


// LOGOUT

function logout() {

    const confirmLogout =
        confirm("Are you sure you want to logout?");


    if (confirmLogout) {

        alert("You have been logged out.");

        showPage("dashboard");

    }
}


// INITIAL LOAD

displayRequests();

updateStatistics(); no 