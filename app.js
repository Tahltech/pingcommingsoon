const form = document.querySelector("#form");

form.addEventListener('submit', function(event){
    event.preventDefault();

    const emailInput = document.querySelector("#email");
    const emailError = document.querySelector("#email-error");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



  if (emailInput.value === " " || !emailInput.validity.valid || !emailPattern.test(emailInput.value)) {
    emailError.innerText = "Please provide a valid email";
    emailError.classList.remove("hidden");
    emailInput.classList.add("invalid");
} else {
    emailError.classList.add("hidden");    
    emailInput.classList.remove("invalid");
}
});