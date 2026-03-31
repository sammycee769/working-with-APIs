const PRODUCT_URL = "https://fakestoreapi.com/products";

const productDiv = document.querySelector(".productContainer");

const getProducts = async (url) => {
    try {
        const response = await fetch(url);
        const data = await response.json();

        displayProduct(data); 
    } catch (error) {
        console.log(error);
    }
};

getProducts(PRODUCT_URL);

function displayProduct(products) {
    productDiv.innerHTML = ""; 

    products.forEach(product => {
        const { price, description, title, image } = product; 

       productDiv.innerHTML += `
    <div class="productCard">
        <img src="${image}" alt="">

        <span class="productTitle"  style="font-weight:bold;">${title}</span>
        <span>&#8358 ${price}</span>
        <span style="font-size:12px;">
            ${description.substring(0, 50)}...
        </span>
    </div>
`;
    });
}
const searchInput = document.querySelector(".searchInput");

searchInput.addEventListener("keyup", (event) => {
    let searchValue = event.target.value.toLowerCase();

    let products = document.querySelectorAll(".productCard");

    products.forEach((product) => {
        let productName = product.querySelector(".productTitle").textContent.toLowerCase();

        if (productName.startsWith(searchValue)) {
            product.style.display = "block"; 
        } else {
            product.style.display = "none";
        }
    }); 
});

document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
});