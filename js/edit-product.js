const name = document.getElementById("name");
const price = document.getElementById("price");
const image = document.getElementById("image");

const id = window.location.search.slice(1);

const db = firebase.firestore();
db.collection("products")
    .doc(id)
    .get()
    .then((doc) => {
        const product = doc.data();
        name.value = product.name;
        price.value = product.price;
        image.value = product.image;
    })
    .catch((error) => {
        console.log("Error getting document:", error);
        Swal.fire({
            icon: "error",
            title: "Error getting product detail",
        });
    });

const formAddProduct = document.getElementById("form-add-product");

formAddProduct.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(formAddProduct);

    const name = formData.get("name");
    const price = formData.get("price");
    const image = formData.get("image");

    if (!name.trim()) {
        Swal.fire({
            icon: "error",
            title: "Product name is required",
            willClose: () => {
                document.getElementById("name").focus();
            },
        });
        return;
    }

    if (!price.trim()) {
        Swal.fire({
            icon: "error",
            title: "Price is required",
            willClose: () => {
                document.getElementById("price").focus();
            },
        });
        return;
    }

    if (!image.trim()) {
        Swal.fire({
            icon: "error",
            title: "Image is required",
            willClose: () => {
                document.getElementById("image").focus();
            },
        });
        return;
    }

    const newProduct = { name, price, image };
    console.log(newProduct);
    Swal.fire({
        icon: "loading",
        title: "Loading...",
        showConfirmButton: false,
    });
    const db = firebase.firestore();
    db.collection("products")
        .doc(id)
        .update(newProduct)
        .then((docRef) => {
            Swal.fire({
                icon: "success",
                title: "Update product successfully",
                willClose: () => {
                    window.location.href = "../index.html";
                },
            });
        })
        .catch((error) => {
            console.error("Error Updating document: ", error);
            Swal.fire({
                icon: "error",
                title: "Update product failed",
                text: error.message,
            });
        });
});
