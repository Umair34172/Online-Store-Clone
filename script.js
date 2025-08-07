// Shopping Cart Logic
let cart = {
    items: [],
    total: 0,
};

// Function to update cart details
function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart item count
    cartCount.textContent = cart.items.length;

    // Update cart total
    cartTotal.textContent = cart.total.toFixed(2);
}

// Function to handle adding products to the cart
function addToCart(productName, productPrice) {
    // Add product to cart
    cart.items.push({ name: productName, price: parseFloat(productPrice) });
    cart.total += parseFloat(productPrice);

    // Update cart details
    updateCart();

    // Show confirmation message
    alert(`${productName} has been added to your cart!`);
}

// Event listener for adding items to cart
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        const productCard = button.closest('.product-card');
        const productName = productCard.getAttribute('data-product-name');
        const productPrice = productCard.getAttribute('data-product-price');

        addToCart(productName, productPrice);
    });
});

// Cart button toggle visibility
const cartBtn = document.getElementById('cart-btn');
const cartDetails = document.getElementById('cart-details');

cartBtn.addEventListener('click', () => {
    cartDetails.style.display = cartDetails.style.display === 'none' || !cartDetails.style.display ? 'block' : 'none';
});

// Checkout button (for future functionality)
const checkoutBtn = document.getElementById('checkout-btn');
checkoutBtn.addEventListener('click', () => {
    alert('Proceeding to checkout...');
    // You can add logic for checkout here
});

// Initial cart setup
updateCart();
