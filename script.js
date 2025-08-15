document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const enteredId = document.getElementById('userId').value.trim();
    const enteredPassword = document.getElementById('password').value.trim();
    const message = document.getElementById('message');

    const users = [
        { id: "1300677", password: "1300677" },
        { id: "admin", password: "admin123" },
        { id: "mars", password: "it2025" }
    ];

    const isValidUser = users.some(user =>
        user.id === enteredId && user.password === enteredPassword
    );

    if (isValidUser) {
        window.location.href = "index2.html"; }

});
