let cart = []
const CART_STORAGE_KEY = 'coffee_cart'

let products = []

let productsContainer;
let categoryFilter;
let cartItemsContainer;
let cartTotalSpan;
let cartCountSpan;
let checkoutBtn;
let clearCartBtn;

document.addEventListener('DOMContentLoaded', () => {
    productsContainer = document.getElementById('productsContainer');
    categoryFilter = document.getElementById('categoryFilter');
    cartItemsContainer = document.getElementById('cartItems');
    cartTotalSpan = document.getElementById('cartTotal');
    cartCountSpan = document.getElementById('cartCount');
    checkoutBtn = document.getElementById('checkoutBtn');
    clearCartBtn = document.getElementById('clearCartBtn');
    
    initProductsArray();
    loadCartFromStorage();
    
    addEventListeners();
    
    updateCartDisplay();
});

const saveCartToStorage = () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

const loadCartFromStorage = () => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
        return;
    }

    try {
        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
            cart = parsedCart;
        }
    } catch (error) {
        console.error('Ошибка чтения корзины из localStorage:', error);
        cart = [];
    }
};

const initProductsArray = () => {
    const productElements = document.querySelectorAll('.product');
    
    productElements.forEach(product => {
        products.push({
            element: product,
            id: product.dataset.id,
            name: product.dataset.name,
            price: Number(product.dataset.price),
            category: product.dataset.category
        });
    });
};

const addEventListeners = () => {
    categoryFilter.addEventListener('change', filterProducts);
    
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });
    
    checkoutBtn.addEventListener('click', checkout);
    
    clearCartBtn.addEventListener('click', clearCart);
};

const filterProducts = () => {
    const selectedCategory = categoryFilter.value;
    
    products.forEach(product => {
        if (selectedCategory === 'all' || product.category === selectedCategory) {
            product.element.style.display = 'block';
        } else {
            product.element.style.display = 'none';
        }
    });
};


const addToCart = (event) => {
    const button = event.target;
    
    const productElement = button.closest('.product');
    
    const product = {
        id: productElement.dataset.id,
        name: productElement.dataset.name,
        price: Number(productElement.dataset.price)
    };
    
    cart.push(product);
    saveCartToStorage();
    
    updateCartDisplay();
    
    alert(`${product.name} добавлен в корзину!`);
};

const removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCartToStorage();
    
    updateCartDisplay();
};

const clearCart = () => {
    if (cart.length === 0) {
        alert('Корзина и так пуста!');
        return;
    }
    
    cart = [];
    saveCartToStorage();
    
    updateCartDisplay();
    
    alert('Корзина очищена');
};

const calculateTotal = () => {
    let total = 0;
    cart.forEach(item => {
        total += item.price;
    });
    return total;
};

const updateCartDisplay = () => {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Корзина пуста</p>';
        cartTotalSpan.textContent = '0';
        cartCountSpan.textContent = '0';
        return;
    }
    
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <span>${item.name} - ${item.price} ₽</span>
            <button class="remove-item-btn btn-small" data-index="${index}">X</button>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
    
    document.querySelectorAll('.remove-item-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const index = event.target.dataset.index;
            removeFromCart(index);
        });
    });
    
    const total = calculateTotal();
    cartTotalSpan.textContent = total;
    cartCountSpan.textContent = cart.length;
};

const checkout = () => {
    if (cart.length === 0) {
        alert('Корзина пуста! Добавьте товары перед оплатой.');
        return;
    }
    
    const total = calculateTotal();
    alert(`Покупка прошла успешно! Сумма заказа: ${total} ₽. Спасибо за покупку!`);
    
    cart = [];
    saveCartToStorage();
    
    updateCartDisplay();
};

console.log('Скрипт успешно загружен!');
