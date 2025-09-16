// Mock Data
const mockProducts = [
    {
        _id: '1',
        name: 'TRX Pro Max',
        price: 15000,
        oldPrice: 30000,
        image: '🎧',
        details: 'Професійні навушники з активним шумопригніченням'
    },
    {
        _id: '2',
        name: 'TRX Studio',
        price: 12000,
        oldPrice: 24000,
        image: '🎧',
        details: 'Студійні навушники для професіоналів'
    },
    {
        _id: '3',
        name: 'TRX Sport',
        price: 8000,
        oldPrice: 16000,
        image: '🎧',
        details: 'Спортивні бездротові навушники'
    },
    {
        _id: '4',
        name: 'TRX Classic',
        price: 6000,
        oldPrice: 12000,
        image: '🎧',
        details: 'Класичні навушники з відмінним звуком'
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('trxCart') || '[]');
let favorites = JSON.parse(localStorage.getItem('trxFavorites') || '[]');

// Format Price Function
function formatPrice(price) {
    return `¥${price.toLocaleString()}`;
}

// Update Cart UI
function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = cartCount;
    document.getElementById('cartItemCount').textContent = cartCount;
    
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartTotal.style.display = 'none';
        cartItemsContainer.innerHTML = '';
    } else {
        cartEmpty.style.display = 'none';
        cartTotal.style.display = 'flex';
        
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        document.getElementById('totalPrice').textContent = formatPrice(totalPrice);
        
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="flex mt-10 px-2">
                <div class="mr-1 sm:mr-4 h-32 w-36 bg-lightDim1 rounded-lg flex items-center justify-center text-4xl">
                    ${item.image}
                </div>
                <div class="grid w-full px-4">
                    <section class="flex justify-between w-full">
                        <h4 class="text-xl text-secondary font-bold">${item.name}</h4>
                        <h5 class="text-xl text-secondary font-bold">${formatPrice(item.price)}</h5>
                    </section>
                    <div class="flex items-center justify-between self-center">
                        <div class="w-32 ring-lightDim flex justify-center items-center ring-1 px-4">
                            <button onclick="changeQuantity('${item._id}', -1)" class="hover:scale-150 transition mx-2">-</button>
                            <p class="font-medium text-secondary mx-2 border-r-2 border-lightDim my-1 border-l-2 px-4">
                                ${item.quantity}
                            </p>
                            <button onclick="changeQuantity('${item._id}', 1)" class="hover:scale-150 transition text-primary mx-2">+</button>
                        </div>
                        <button onclick="removeFromCart('${item._id}')" class="text-love hover:scale-110 cursor-pointer">
                            🗑️
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Add to Cart
function addToCart(product) {
    const existingItem = cart.find(item => item._id === product._id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('trxCart', JSON.stringify(cart));
    updateCartUI();
}

// Change Quantity
function changeQuantity(productId, change) {
    const item = cart.find(item => item._id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item._id !== productId);
        }
        localStorage.setItem('trxCart', JSON.stringify(cart));
        updateCartUI();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item._id !== productId);
    localStorage.setItem('trxCart', JSON.stringify(cart));
    updateCartUI();
}

// Toggle Favorite
function toggleFavorite(product) {
    const isFavorite = favorites.some(fav => fav._id === product._id);
    if (isFavorite) {
        favorites = favorites.filter(fav => fav._id !== product._id);
    } else {
        favorites.push(product);
    }
    localStorage.setItem('trxFavorites', JSON.stringify(favorites));
    renderProducts();
}

// Render Products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = mockProducts.map(product => {
        const isFavorite = favorites.some(fav => fav._id === product._id);
        const isInCart = cart.some(item => item._id === product._id);
        
        return `
            <div class="grid justify-center hover:scale-105 transition my-5">
                <div class="relative cursor-pointer shadow-sm shadow-lightDim overflow-hidden rounded-md h-32 w-32 sm:h-40 sm:w-40 lg:h-56 lg:w-56">
                    <div class="w-full h-full bg-lightDim1 flex items-center justify-center text-4xl">
                        ${product.image}
                    </div>
                    <div class="absolute h-2/4 w-full bg-lightDim1 bottom-0 z-[-2]"></div>
                </div>
                
                <section class="mx-1 sm:mx-2 flex mt-2 items-center justify-between">
                    <nav class="text-sm font-normal sm:font-medium">
                        <p>${product.name}</p>
                        <div class="flex gap-3">
                            <span class="text-sm text-lightGray line-through">${formatPrice(product.oldPrice)}</span>
                            <b class="text-zinc-900">${formatPrice(product.price)}</b>
                        </div>
                    </nav>
                    
                    <div class="flex justify-between gap-3 items-center">
                        <button onclick="toggleFavorite(${JSON.stringify(product).replace(/"/g, '&quot;')})" 
                                class="text-2xl ${isFavorite ? 'text-love' : 'text-lightGray'} hover:text-love transition">
                            ${isFavorite ? '❤️' : '🤍'}
                        </button>
                        <button onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})" 
                                class="text-2xl ${isInCart ? 'text-primary' : 'text-lightGray'} hover:text-primary transition">
                            🛒
                        </button>
                    </div>
                </section>
            </div>
        `;
    }).join('');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', () => {
        document.getElementById('cartOverlay').classList.add('open');
    });

    // Close cart
    document.getElementById('closeCart').addEventListener('click', () => {
        document.getElementById('cartOverlay').classList.remove('open');
    });

    // Continue shopping
    document.getElementById('continueShopping').addEventListener('click', () => {
        document.getElementById('cartOverlay').classList.remove('open');
    });

    // Initialize
    renderProducts();
    updateCartUI();
});
