
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    try {
        const response = await fetch('/api/customers/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            message.className = 'text-center mt-3 text-danger';
            return;
        }

        localStorage.setItem('token', data.token);
        localStorage.setItem('customer', JSON.stringify(data.customer));

        message.textContent = 'Login successful!';
        message.className = 'text-center mt-3 text-success';

    window.location.href = '/dashboard';
    
    } catch (error) {
        message.textContent = 'Something went wrong!';
        message.className = 'text-center mt-3 text-danger';
    }
});
