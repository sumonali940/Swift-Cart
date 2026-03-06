// Load Categories
const loadCat = () => {
    fetch("https://fakestoreapi.com/products/categories")
        .then(res => res.json())
        .then(data => showCat(data))
}

// Show Category Buttons
const showCat = (categories) => {
    const container = document.getElementById("level-container");

    container.innerHTML = "";

    // ALL button
    const allBtn = document.createElement("button");
    allBtn.innerText = "All";
    allBtn.className = "btn btn-primary";
    allBtn.onclick = function () {
        loadAllProducts();
        setActiveBtn(this);
    };
    container.appendChild(allBtn);

    // Category buttons
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "btn btn-outline btn-primary";
        btn.innerText = capitalize(cat);

        btn.onclick = function () {
            loadProductsByCategory(cat);
            setActiveBtn(this);
        };

        container.appendChild(btn);
    });
}


// Load All Products
const loadAllProducts = () => {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => showProducts(data))
}

// Load Products by Category
const loadProductsByCategory = (category) => {
    fetch(`https://fakestoreapi.com/products/category/${category}`)
        .then(res => res.json())
        .then(data => showProducts(data))
}

// Class add 

const setActiveBtn = (clickedBtn) => {
    const buttons = document.querySelectorAll("#level-container button");

    buttons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    });

    clickedBtn.classList.remove("btn-outline");
    clickedBtn.classList.add("btn-primary");
}


// Show Products
const showProducts = (products) => {
    const container = document.getElementById("product-container");
    container.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");

        card.innerHTML = `
            <div class="card bg-white shadow-md p-4">

                <div class="h-52 flex items-center justify-center">
                    <img src="${product.image}"
                    class="h-full object-contain"/>
                </div>

                <!-- Category + Rating -->
                <div class="flex items-center justify-between mt-3">
                    <span class="badge badge-outline">
                        ${capitalize(product.category)}
                    </span>

                    <div class="flex items-center gap-1 text-sm">
                        <i class="fa-solid fa-star text-yellow-400"></i>
                        ${product.rating.rate}
                        <span class="opacity-60">
                            (${product.rating.count})
                        </span>
                    </div>
                </div>

                <h3 class="font-semibold mt-2 line-clamp-1">
                    ${product.title}
                </h3>

                <p class="font-bold mt-2">$${product.price}</p>

                <!-- Buttons -->
                <div class="flex gap-2 mt-4">
                    <button class="btn btn-sm btn-outline w-1/2">
                        <i class="fa-regular fa-eye"></i>
                        Details
                    </button>

                    <button onclick="addToCart(${product.id})" class="btn btn-sm btn-primary w-1/2">
                        <i class="fa-solid fa-cart-plus"></i>
                        Add
                    </button>
                </div>

            </div>
        `;

        container.appendChild(card);
    });
}


// Capitalize Text
const capitalize = (text) =>
    text.charAt(0).toUpperCase() + text.slice(1);

// Initial Load
loadCat();
loadAllProducts();


// Add to cart 

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cart-count").innerText = cart.length;
}

// page load e count show
updateCartCount();
