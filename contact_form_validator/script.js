function isValidEmail(email) {
    const regex = /^[^.\s@]+@[^.\s@]+\.[^.\s@]+$/; 
    return regex.test(email);
}

function validateForm(event) {
    let isValid = true; 

    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const contactForm = document.getElementById('contactForm');
    
    const successModal = document.getElementById('successModal');
    const closeButton = document.querySelector('.close-button');

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';

    if (nameValue === '') {
        nameError.textContent = 'Name is required.';
        isValid = false;
    } 

    if (emailValue === '') {
        emailError.textContent = 'Email is required.';
        isValid = false;
    } else if (!isValidEmail(emailValue)) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    if (messageValue === '') {
        messageError.textContent = 'Message is required.';
        isValid = false;
    } 

    if (isValid) {
        successModal.style.display = 'block'; 
        
        closeButton.onclick = function() {
            successModal.style.display = 'none';
            contactForm.reset();
        }

        return false;
    } else {
        return false;
    }
}