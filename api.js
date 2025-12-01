async function fetchProducts() {
    try {
        let response = await fetch("https://fakestoreapi.com/products");
        let data = await response.json();

        let container = document.getElementById("productsContainer");

        // Loop على المنتجات
        data.forEach(product => {
            // إنشاء كارد
            let card = document.createElement("div");
            card.classList.add("card");

            // إضافة محتوى الكارد
            card.innerHTML = `
                <img src="${product.image}" alt="">
                <h3>${product.title}</h3>
                <p>${product.description.substring(0, 100)}...</p>
                <p><strong>Category:</strong> ${product.category}</p>
                <p><strong>Price:</strong> $${product.price}</p>
            `;

            // إضافة الكارد داخل الكونتينر
            container.appendChild(card);
        });

    } catch (error) {
        console.log("Error:", error);
    }
}

fetchProducts();
