const loadBtn = document.getElementById("loadBtn");
const refreshBtn = document.getElementById("refreshBtn");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const usersContainer = document.getElementById("usersContainer");
const searchInput = document.getElementById("searchInput");

let users = []; 

function resetToHome() {
    users = []; 
    usersContainer.innerHTML = ""; 
    searchInput.value = ""; 
    errorDiv.classList.add("hidden");
    
    // Toggle buttons back
    refreshBtn.classList.add("hidden");
    loadBtn.classList.remove("hidden");
}

searchInput.addEventListener("input", (e) => {
    if (users.length === 0) return;
    const searchTerm = e.target.value.toLowerCase();
    const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm)
    );
    renderUsers(filtered);
});

async function fetchUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }
    return await response.json();
}

function createUserCard(user) {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
    `;    
    return card;
}

function renderUsers(userList) {
    usersContainer.innerHTML = ""; 
    userList.forEach(user => {
        usersContainer.appendChild(createUserCard(user));
    });
}

async function handleDataLoading() {
    errorDiv.classList.add("hidden");
    usersContainer.innerHTML = "";
    loadingDiv.classList.remove("hidden"); 
    
    loadBtn.disabled = true;

    try {
        users = await fetchUsers(); 
        renderUsers(users);
        loadBtn.classList.add("hidden");
        refreshBtn.classList.remove("hidden");
    } catch (error) {
        errorDiv.textContent = "Oops! Something went wrong. Please check your connection.";
        errorDiv.classList.remove("hidden");
    } finally {
        loadingDiv.classList.add("hidden"); 
        loadBtn.disabled = false;
    }
}

loadBtn.addEventListener("click", handleDataLoading);
refreshBtn.addEventListener("click", resetToHome); 