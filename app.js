    let allUsers = [];

    const usersContainer = document.getElementById("users");
    const searchInput = document.getElementById("search");
    const loader = document.getElementById("loader");
    const errorMessage = document.getElementById("error-message");

    // Fetch initial user data from API
    async function loadUsers() {
    try {
        showLoader(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        
        if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
        }

        allUsers = await res.json();
        render(allUsers);
    } catch (err) {
        console.error("Error fetching users:", err);
        errorMessage.classList.remove("hidden");
    } finally {
        showLoader(false);
    }
    }

    // Render cards into the container
    function render(users) {
    if (users.length === 0) {
        usersContainer.innerHTML = `<div class="no-results">No users found matching your search.</div>`;
        return;
    }

    usersContainer.innerHTML = users
        .map(
        (u) => `
        <div class="card">
        <h3>${u.name}</h3>
        <span class="company-tag">${u.company.name}</span>
        <p>📧 ${u.email}</p>
        <p>📞 ${u.phone}</p>
        <p>🏙️ ${u.address.city}</p>
        <p>🌐 <a href="http://${u.website}" target="_blank" rel="noopener noreferrer">${u.website}</a></p>
        </div>
    `
        )
        .join("");
    }

    // Show or hide loading indicator
    function showLoader(isLoading) {
    if (isLoading) {
        loader.classList.remove("hidden");
    } else {
        loader.classList.add("hidden");
    }
    }

    // Debounce helper to optimize live search performance
    function debounce(func, delay = 200) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, args), delay);
    };
    }

    // Filter users dynamically
    const handleSearch = (e) => {
    const q = e.target.value.toLowerCase().trim();
    const filtered = allUsers.filter((u) =>
        u.name.toLowerCase().includes(q)
    );
    render(filtered);
    };

    // Event listener with debouncing
    searchInput.addEventListener("input", debounce(handleSearch, 200));

    // Initialize application
    loadUsers();