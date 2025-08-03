// cart.js
const cart = [];

function addToCart(productName) {
    const product = products.find(p => p.name === productName);
    if (product) {
        cart.push(product);
        updateCart();
        alert(`${productName} added to cart!`);
    }
}

function updateCart() {
    const cartElement = document.getElementById('cart');
    cartElement.innerHTML = '';
    if (cart.length === 0) {
        cartElement.innerHTML = '<p>Your cart is empty!</p>';
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <h3>${item.name}</h3>
            <p class="price">${item.price}</p>
        `;
        cartElement.appendChild(cartItem);
    });

    const totalPrice = cart.reduce((total, item) => {
        return total + parseFloat(item.price.replace('$', ''));
    }, 0);
    const totalElement = document.createElement('div');
    totalElement.className = 'cart-total';
    totalElement.innerText = `Total: $${totalPrice.toFixed(2)}`;
    cartElement.appendChild(totalElement);
}
