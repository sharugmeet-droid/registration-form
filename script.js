const form = document.getElementById("regForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
        message.style.color = "red";
        message.textContent = "Please fill out the form correctly!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Form Submitted Successfully!";
});
