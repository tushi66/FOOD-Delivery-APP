
const token = localStorage.getItem('token');
const customerData = localStorage.getItem('customer');

if (!token || !customerData) {
    window.location.href = '/login';
} else {
    const customer = JSON.parse(customerData);

    document.getElementById('customerName').textContent =
        customer.name;
}
