document.addEventListener('DOMContentLoaded', function() {
    loadMessages();
});

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    const tbody = document.getElementById('body');

    tbody.innerHTML = '';

    if (messages.length === 0) {
        const row = tbody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 4;
        cell.textContent = 'No messages yet';
        cell.style.textAlign = 'center';
        cell.style.padding = '20px';
        return;
    }

    messages.forEach(message => {
        const row = tbody.insertRow();

        const nameCell = row.insertCell();
        nameCell.textContent = message.name;

        const emailCell = row.insertCell();
        emailCell.textContent = message.email;

        const messageCell = row.insertCell();
        messageCell.textContent = message.message;
        messageCell.className = 'message-cell';

        const dateCell = row.insertCell();
        dateCell.textContent = new Date(message.timestamp).toLocaleString();
    });
}