if (!localStorage.getItem("loggedInUser")) {
    window.location.href = "authentication.html";
}

document.addEventListener("DOMContentLoaded", () => {

    const accountIcon = document.getElementById('accountIcon');
    const accountDropdown = document.getElementById('accountDropdown');

    accountIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        accountDropdown.style.display = accountDropdown.style.display === 'flex' ? 'none' : 'flex';
    });

    window.addEventListener('click', (e) => {
        if (!accountIcon.contains(e.target) && !accountDropdown.contains(e.target)) {
            accountDropdown.style.display = 'none';
        }
    });

document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "authentication.html";
});

document.getElementById('deleteAccountBtn').addEventListener('click', () => {
    const confirmDelete = confirm("Are you sure you want to delete your account? This cannot be undone.");
    if (!confirmDelete) return;

    localStorage.removeItem("tasklyUser");
    localStorage.removeItem("loggedInUser");

    window.location.href = "authentication.html";
});

    document.getElementById('startAnalysisBtn').addEventListener('click', () => {
        alert('Start Skin Analysis clicked!');
    });

});
