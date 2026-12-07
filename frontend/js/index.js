const form = document.getElementById("sign-up-form");
const emailInput = form.querySelector("#email-entry");
const emailError = form.querySelector("#label-error");

if (sessionStorage.getItem("email")) {
    sessionStorage.removeItem("email");
}

const emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const isValidEmail = () => {
    const validity = emailInput.value.length !== 0 && emailRegExp.test(emailInput.value);
    return validity;
};

function showError() {
    if (emailInput.value.length === 0) {
        // If empty
        emailError.textContent = "Email required";

    } else if (!emailRegExp.test(emailInput.value)) {
        // If it's not an email address,
        emailError.textContent = "Valid email required";
    }

    emailInput.classList.add("entry--error");
}; 

function setErrorAtts(isValid) {
    if (!isValid) {
        emailInput.setAttribute("aria-invalid", "true");
        emailInput.setAttribute("aria-describedby", "label-error")
    } else {
        emailInput.setAttribute("aria-invalid", "false");
        emailInput.removeAttribute("aria-describedby");
    }
}

async function postEmail() {

    const formData = new FormData(form);

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json", 
        },
        body: JSON.stringify({email: formData.get("email")}),
    }

    try {
        const response = await fetch("http://localhost:8000", options);
        
        if(!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);
        }

        const data = await response.json(); 
        sessionStorage.setItem("email", data.email);
        location = "message.html";

    } catch (error) {
        console.error("An error has occurred: ", error.message);
    }
}

emailInput.addEventListener("input", (e)=> {

    const validity = isValidEmail();

    if (validity) {
        emailError.textContent = "";
        emailInput.classList.remove("entry--error");
        setErrorAtts(validity);
    } else {
        showError();
    }
});

form.addEventListener('submit', (e)=> {
    e.preventDefault();
    
    const validity = isValidEmail();

    if (!validity) {
        showError();     
        setErrorAtts(validity);
    } else {
        setErrorAtts(false);
        postEmail();
    }
});