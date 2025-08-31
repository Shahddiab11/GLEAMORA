document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const firstName = document.getElementById('first-name').value;
            const lastName = document.getElementById('last-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            
            if (firstName && lastName && email && password) {
                const user = { firstName, lastName, email, password };
                localStorage.setItem('user', JSON.stringify(user));
                alert('Account created successfully!');
                window.location.href = 'login.html';
            } else {
                alert('Please fill out all fields.');
            }
        });
    }
});
