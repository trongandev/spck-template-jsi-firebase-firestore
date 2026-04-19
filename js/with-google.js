const btnGoogle = document.getElementById("btn-google");

btnGoogle.addEventListener("click", function () {
    var provider = new firebase.auth.GoogleAuthProvider();

    firebase
        .auth()
        .signInWithPopup(provider)
        .then((result) => {
            var user = result.user;
            console.log(user);
            Swal.fire({
                icon: "success",
                title: "Login successfully",
                willClose: () => {
                    window.location.href = "../index.html";
                },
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
