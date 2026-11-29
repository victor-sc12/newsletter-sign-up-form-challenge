const form = document.getElementById("sign-up-form");
const emailInput = form.querySelector("#email-entry");
const emailError = form.querySelector("#label-error");

if (sessionStorage.getItem("email")) {
    sessionStorage.removeItem("email");
}

function showError() {
    if (emailInput.validity.valueMissing) {
        // If empty
        emailError.textContent = "Email required";
    } else if (emailInput.validity.typeMismatch) {
        // If it's not an email address,
        emailError.textContent = "Valid email required";
    }

    emailInput.classList.add("entry--error");
}; 

function setErrorAtts(set) {
    if (set) {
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
    if (emailInput.validity.valid) {
        emailError.textContent = "";
        emailInput.classList.remove("entry--error");
        setErrorAtts(false);
    } else {
        showError();
    }
});

form.addEventListener('submit', (e)=> {
    e.preventDefault();
    
    if (!emailInput.validity.valid) {
        showError();     
        setErrorAtts(true);
    } else {
        setErrorAtts(false);
        postEmail();
    }
});