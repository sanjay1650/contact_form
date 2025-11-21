document.getElementById("myForm").addEventListener("submit", function(event) {

    event.preventDefault(); // stops form from submitting

    // Get input values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Error message tags
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let successMsg = document.getElementById("successMsg");

    // Clear old messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Name cannot be empty";
        isValid = false;
    }

    // Email regex validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        emailError.textContent = "Enter a valid email";
        isValid = false;
    }

    // Message validation
    if (message.length < 5) {
        messageError.textContent = "Message must be at least 5 characters";
        isValid = false;
    }

    // If everything is valid
    if (isValid) {
        successMsg.textContent = "Form submitted successfully!";
        
        // Reset form
        document.getElementById("myForm").reset();
    }
});
