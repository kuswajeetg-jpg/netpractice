document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.querySelector('.btn-text');
    const loader = document.querySelector('.loader');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Basic validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            showMessage('error', 'Please fill in all fields.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('error', 'Please enter a valid email address.');
            return;
        }

        // UI State: Loading
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        loader.style.display = 'block';
        formMessage.style.display = 'none';
        
        // Remove success/error classes for re-animation if submitting again
        formMessage.classList.remove('success', 'error');

        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500)); // 1.5s delay
            
            // UI State: Success
            showMessage('success', 'Message sent successfully! We will get back to you soon.');
            form.reset();
        } catch (error) {
            // UI State: Error
            showMessage('error', 'An error occurred. Please try again later.');
        } finally {
            // UI State: Reset Button
            submitBtn.disabled = false;
            btnText.style.display = 'block';
            loader.style.display = 'none';
        }
    });

    function showMessage(type, text) {
        formMessage.textContent = text;
        formMessage.classList.add(type);
    }
});
