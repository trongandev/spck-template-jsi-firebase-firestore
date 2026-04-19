const formLogin = document.getElementById("form-login");

formLogin.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(formLogin);
    const email = formData.get("email");
    const password = formData.get("password");

    console.log({ email, password });
    Swal.fire({
        icon: "loading",
        title: "Loading...",
        showConfirmButton: false,
    });
    firebase
        .auth()
        .signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            var user = userCredential.user;
            console.log(user);
            Swal.fire({
                icon: "success",
                title: "Login successfully",
            });
        })
        .catch((error) => {
            var errorCode = error.code;
            var errorMessage = error.message;
            Swal.fire({
                icon: "error",
                title: "Login failed",
                text: errorMessage,
            });
        });
});
