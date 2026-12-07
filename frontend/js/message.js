const email = sessionStorage.getItem("email");
const fetchedEmail = document.getElementById("fetched-email");
const dismissBtn = document.getElementById("dismiss-btn");
console.log(email);
fetchedEmail.textContent = email;

dismissBtn.addEventListener("click", () => {
    sessionStorage.removeItem("email");
    location = "index.html";
});