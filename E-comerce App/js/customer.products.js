import { 
    initializeApp 
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import { 
    getFirestore, 
    collection, 
    getDocs, 
    deleteDoc, 
    doc 
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyD8dobbNPjjvqa3qCmG0zBEnuOdov8GZlk",
    authDomain: "e-commerce-store-1bb90.firebaseapp.com",
    projectId: "e-commerce-store-1bb90",
    storageBucket: "e-commerce-store-1bb90.firebasestorage.app",
    messagingSenderId: "715911110595",
    appId: "1:715911110595:web:48df4984272443b8606776",
    measurementId: "G-KW3DQMXBRE",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const defaultImage = "https://via.placeholder.com/400x300?text=No+Image";

const product = [
    {
        id: 'default-1',
        name: 'Premium Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation and superior sound quality.',
        price: 199.99,
        storeName: 'TechStore',
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=300',
        sellerId: 'default-seller-1',
        createdAt: new Date('2024-01-01').toISOString()
    },
    {
        id: 'default-2',
        name: 'Luxury Watch Collection',
        description: 'Elegant timepiece crafted with premium materials and Swiss movement.',
        price: 299.99,
        storeName: 'TimeZone',
        imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&h=300',
        sellerId: 'default-seller-2',
        createdAt: new Date('2024-01-02').toISOString()
    },
    {
        id: 'default-3',
        name: 'Athletic Running Shoes',
        description: 'High-performance running shoes designed for comfort and durability.',
        price: 129.99,
        storeName: 'SportZone',
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&h=300',
        sellerId: 'default-seller-3',
        createdAt: new Date('2024-01-03').toISOString()
    }
];


const showProduct = document.getElementById("products-grid");


function createDashboardProductCard(product) {
    return `
        <div class="dashboard-product-card">
            <img src="${product.imageUrl || defaultImage}" 
                 alt="${product.name}" 
                 class="dashboard-product-image"
                 onerror="this.src='${defaultImage}'">
            <div class="dashboard-product-content">
                <h4 class="product-name">${product.name}</h4>
                <p class="product-description">${product.description}</p>
                <div class="product-header">
                    <span class="store-badge">${product.storeName || ''}</span>
                    <span class="product-price">$${parseFloat(product.price).toFixed(2)}</span>
                    <span><i class="fa-solid fa-cart-plus store-badge"></i></span>
                </div>
            </div>
        </div>
    `;
}

function renderLocalProducts() {
    product.forEach(p => {
        showProduct.innerHTML += createDashboardProductCard(p);
    });
}

async function renderFirebaseProducts() {
    const querySnapshot = await getDocs(collection(db, "products"));
    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();

        const fbProduct = {
            id: docSnap.id,
            name: data.productName,
            description: data.productDescription,
            price: data.productPrice,
            storeName: data.storeName || "Online Store",
            imageUrl: data.productImage
        };

        showProduct.innerHTML += createDashboardProductCard(fbProduct);
    });
}


(async function init() {
    showProduct.innerHTML = "";
    renderLocalProducts();
    await renderFirebaseProducts();
})();
