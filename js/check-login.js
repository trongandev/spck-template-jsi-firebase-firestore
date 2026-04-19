const profileUI = document.getElementById("profile");
const btnLogin = document.getElementById("btn-login");
const btnLogout = document.getElementById("btn-logout");
const displayName = document.getElementById("displayName");

firebase.auth().onAuthStateChanged(function (user) {
    if (user) {
        const { displayName, email, photoURL } = user;
        profileUI.style.display = "flex";
        btnLogin.style.display = "none";
        displayName.innerText = displayName || email;
        console.log({ displayName, email, photoURL });
    } else {
        profileUI.style.display = "none";
        btnLogin.style.display = "flex";
    }
});
