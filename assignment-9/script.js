// FakeStore API URL
const API_URL = "https://fakestoreapi.com/products";

// DOM Elements
const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");

const productId = document.getElementById("productId");
const title = document.getElementById("title");
const price = document.getElementById("price");
const category = document.getElementById("category");

/* ==============================
   READ - Fetch Products
============================== */
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

/* ==============================
   Display Products (with Image)
============================== */
function displayProducts(products) {
    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <div class="col-md-4 mb-3">
                <div class="card h-100">

                    <!-- Product Image -->
                    <img 
                        src="${product.image}" 
                        class="card-img-top p-3"
                        alt="${product.title}"
                        style="height:200px; object-fit:contain;"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${product.title}</h5>
                        <p class="card-text fw-bold">₹${product.price}</p>
                        <small class="text-muted">${product.category}</small>
                    </div>

                    <div class="card-footer text-center">
                        <button class="btn btn-success btn-sm" onclick="editProduct(${product.id})">
                            Edit
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id})">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

/* ==============================
   CREATE & UPDATE Product
============================== */
productForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const productData = {
        title: title.value,
        price: price.value,
        category: category.value,
        description: "Sample product",
        image: "https://i.pravatar.cc"
    };

    try {
        if (productId.value) {
            // UPDATE
            await fetch(`${API_URL}/${productId.value}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(productData)
            });
        } else {
            // CREATE
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(productData)
            });
        }

        resetForm();
        fetchProducts();
    } catch (error) {
        console.error("Error saving product:", error);
    }
});

/* ==============================
   EDIT Product
============================== */
async function editProduct(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const product = await response.json();

        productId.value = product.id;
        title.value = product.title;
        price.value = product.price;
        category.value = product.category;
    } catch (error) {
        console.error("Error loading product:", error);
    }
}

/* ==============================
   DELETE Product
============================== */
async function deleteProduct(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        fetchProducts();
    } catch (error) {
        console.error("Error deleting product:", error);
    }
}

/* ==============================
   Reset Form
============================== */
function resetForm() {
    productId.value = "";
    productForm.reset();
}

/* ==============================
   Initial Load
============================== */
fetchProducts();