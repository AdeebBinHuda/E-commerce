let cart = [];

// Fetch products from backend
fetch('http://localhost:5000/api/products')
    .then(response => response.json())
    .then(products => {
        const productList = document.getElementById('product-list');
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p>$${product.price}</p>
                <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
            `;
            productList.appendChild(productDiv);
        });
    });

// Add product to cart
function addToCart(id, name, price) {
    const item = cart.find(i => i.productId === id);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ productId: id, name, price, quantity: 1 });
    }
    renderCart();
}

// Render cart items
function renderCart() {
    const cartDiv = document.getElementById('cart');
    cartDiv.innerHTML = '';
    cart.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <h4>${item.name}</h4>
            <p>Quantity: ${item.quantity}</p>
            <p>Total: $${item.quantity * item.price}</p>
        `;
        cartDiv.appendChild(cartItemDiv);
    });
}

// Place order
/* function placeOrder() {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ items: cart, total })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Order placed successfully!');
            cart = [];
            renderCart();
        }
    });

//dynamically adds products
    const productList = document.getElementById('product-list');
const products = [
    { name: 'Headphone', price: '$2.99', img: '/Headphpne.jpeg' },
    { name: 'Soundbox', price: '$19.99', img: '/download (2).jpeg' },
    { name: 'Soundbox', price: '$16.99', img: '/Soundbox.jpeg' },
];

products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.className = 'product';
    productDiv.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p class="price">${product.price}</p>
        <button onclick="addToCart('${product.name}')">Add to Cart</button>
    `;
    productList.appendChild(productDiv);
});

function addToCart(productName) {
    alert(`${productName} added to cart!`);
}

function placeOrder() {
    alert('Order placed!');
}  */
  /* const dynamicProducts = [
        { id: 101, name: 'Headphone', price: 2.99, img: '/Headphone.jpeg' },
        { id: 102, name: 'Soundbox Small', price: 19.99, img: '/download (2).jpeg' },
        { id: 103, name: 'Soundbox Large', price: 16.99, img: '/Soundbox.jpeg' },
    ];  
    // Prepare data for database insertion
const formattedProducts = dynamicProducts.map(product => ({
    id: product.id,
    name: product.name,
    description: '', // Add meaningful descriptions if available
    price: product.price,
    image_url: product.img,
}));

console.log(formattedProducts);

    const productList = document.getElementById('product-list');
    dynamicProducts.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
        `;
        productList.appendChild(productDiv);
    });*/
    
    // Place order
    function placeOrder() {
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ items: cart, total }),
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Order placed successfully!');
                    cart = [];
                    renderCart();
                }
            })
            .catch(error => console.error('Error:', error));
}
