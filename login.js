async function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let response = await fetch("user.json");
    let users = await response.json();
    for (let i = 0; i < users.length; i++) {
        if (username === users[i].username && password === users[i].password) {
            alert("Login Successful!");
            window.location.href = "dashboard.html";
            return;
        }
    }
    document.getElementById("message").innerHTML = "Invalid Username or Password";

}