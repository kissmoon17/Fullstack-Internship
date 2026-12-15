async function getUsers() {

    const container = document.getElementById("users-container");

    try {

        let response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users!");
        }

        let users = await response.json();

        container.innerHTML = "";

        users.forEach(user => {

            let card = document.createElement("div");

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Username:</strong> ${user.username}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;

            card.classList.add("user-card");

            container.appendChild(card);

        });

    } catch (error) {

        container.textContent = "Error loading users: " + error.message;

    }

}

getUsers();