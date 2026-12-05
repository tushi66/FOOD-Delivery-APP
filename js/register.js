
const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const password = document.getElementById('password').value;

    const message = document.getElementById('message');

    try {
        const response = await fetch('/api/customers/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                phone,
                address,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            message.className = 'text-center mt-3 text-danger';
            return;
        }

        message.textContent = 'Registration successful!';
        message.className = 'text-center mt-3 text-success';

        registerForm.reset();

    } catch (error) {
        message.textContent = 'Something went wrong!';
        message.className = 'text-center mt-3 text-danger';
    }
});
