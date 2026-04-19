const formRegister = document.getElementById("form-register");

formRegister.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(formRegister);
    const email = formData.get("email");
    const password = formData.get("password");
    const repeatPassword = formData.get("repeat_password");

    console.log({ email, password, repeatPassword });

    // nếu email trống thì show lỗi
    if (!email.trim()) {
        Swal.fire({
            icon: "error",
            title: "Email is required",
            willClose: () => {
                document.getElementById("email").focus();
            },
        });
        return;
    }

    if (!password.trim()) {
        Swal.fire({
            icon: "error",
            title: "Password is required",
            willClose: () => {
                document.getElementById("password").focus();
            },
        });
        return;
    }

    if (password !== repeatPassword) {
        Swal.fire({
            icon: "error",
            title: "Password and repeat password do not match",
            willClose: () => {
                document.getElementById("repeat_password").focus();
            },
        });
    }
    Swal.fire({
        icon: "loading",
        title: "Loading...",
        showConfirmButton: false,
    });
    firebase
        .auth()
        .createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            var user = userCredential.user;
            console.log(user);
            Swal.fire({
                icon: "success",
                title: "Register successfully",
                willClose: () => {
                    window.location.href = "./login.html";
                },
            });
        })
        .catch((error) => {
            var errorMessage = error.message;
            Swal.fire({
                icon: "error",
                title: "Register failed",
                text: errorMessage,
            });
        });
});
