document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fields = ['name', 'email', 'subject', 'message'];
    let isValid = true;
    
    fields.forEach(field => {
        const input = document.getElementById(field);
        const formGroup = input.parentElement;
        
        if (!input.value.trim()) {
            formGroup.classList.add('error');
            isValid = false;
        } else {
            formGroup.classList.remove('error');
        }
    });
    
    if (isValid) {
        alert('Form submitted successfully!');
        this.reset();
    }
});

// Remove error on input
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', function() {
        this.parentElement.classList.remove('error');
    });
});