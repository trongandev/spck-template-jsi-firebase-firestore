const productContainer = document.getElementById("product-container");

const db = firebase.firestore();

let html = ``;
db.collection("products")
    .get()
    .then((querySnapshot) => {
        querySnapshot.forEach((doc) => {
            const product = doc.data();
            html += ` <a href="./html/product-detail.html?${doc.id}" class="shadow-md p-5 rounded-xl border border-neutral-200">
                    <img src=${product.image} alt="" />
                    <h1 class="font-medium mt-3">${product.name}</h1>
                    <p class="text-red-500 mt-1 text-xl font-bold">${Number(product.price).toLocaleString()}đ</p>
                </a>
            `;
            productContainer.innerHTML += html;
        });
    });
