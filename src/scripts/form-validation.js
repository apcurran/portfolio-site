export function initFormValidation() {
    const form = document.forms.contact;

    if (!form) {
        console.error("Could not retrieve form");

        return;
    }

    const username = form.querySelector(".contact-input--username");
    const email = form.querySelector(".contact-input--email");
    const message = form.querySelector(".contact-input--message");
    const allUserInputs = form.querySelectorAll(".contact-user-input");

    if (!username || !email || !message) {
        console.error("Could not retrieve username, email, or message form fields");

        return;
    }

    function finalValidity(event) {
        allUserInputs.forEach((input) => {
            if (!input.validity.valid || input.value.trim() === "") {
                event.preventDefault();

                const error = input.nextElementSibling;

                if (!error) {
                    console.error(`Missing error element for "${input.name}" field`);

                    return;
                }

                if (input.name === "name") {
                    error.textContent = "Please enter your full name.";
                } else if (input.name === "email") {
                    error.textContent = "Please enter a valid email address.";
                } else if (input.name === "message") {
                    error.textContent = "Please include a message before submitting.";
                }

                error.classList.add("error-active");
            }
        });
    }

    username.addEventListener("blur", checkValidity);
    username.addEventListener("input", checkValidity);
    email.addEventListener("blur", checkValidity);
    email.addEventListener("input", checkValidity);
    message.addEventListener("blur", checkValidity);
    message.addEventListener("input", checkValidity);

    form.addEventListener("submit", finalValidity);
}

function checkValidity(event) {
    if (event.currentTarget.validity.valid && event.currentTarget.value.trim() !== "") {
        const currentEl = event.currentTarget;
        const error = currentEl.nextElementSibling;

        if (!error) return;

        error.textContent = "";
        error.classList.remove("error-active");
    }
}
