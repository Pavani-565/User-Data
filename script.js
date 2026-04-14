async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

function displayUsers(users) {
    const tableBody = document.getElementById('userTableBody');
    tableBody.innerHTML = ''; // Clear existing content

    users.forEach(user => {
        const row = document.createElement('tr');

        const serialNoCell = document.createElement('td');
        serialNoCell.textContent = user.id;
        row.appendChild(serialNoCell);

        const fullNameCell = document.createElement('td');
        fullNameCell.textContent = user.name;
        row.appendChild(fullNameCell);

        const emailCell = document.createElement('td');
        emailCell.textContent = user.email;
        row.appendChild(emailCell);

        const phoneCell = document.createElement('td');
        phoneCell.textContent = user.phone;
        row.appendChild(phoneCell);

        const companyCell = document.createElement('td');
        companyCell.textContent = user.company.name;
        row.appendChild(companyCell);

        tableBody.appendChild(row);
    });
}

fetchUsers();