function validateForm() {
    if(!checkEmails()) {
        return false;
    }

    if (!checkDate()) {
        return false;
    }

    // collect all form data
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let date = new Date(document.getElementById("date").value);
    let duration = document.getElementById("duration").value;
    let contactMethod = document.querySelector('input[name="contactMethod"]:checked')?.value || "Not selected";

    // show confirmation pop-up
    alert(
        `Please confirm your submission:\n\n` +
        `To: yourAstonEmail@aston.ac.uk\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: ${phone}\n` +
        `Project Date: ${date.toLocaleDateString()}\n` +
        `Duration: ${duration} days\n` +
        `Preferred Contact Method: ${contactMethod}`
    );

    return false; // prevent actual submission
}


function checkDate() {
    let selectedDate = new Date(document.getElementById("date").value);
    let today = new Date();
    today.setHours(0,0,0,0); // ignore the time part
    selectedDate.setHours(0,0,0,0);

    // should be at least 1 day in the future
    if (selectedDate <= today) {
        alert("Project date must be at least 1 day in the future.");
        return false;
    }

    return true;
}