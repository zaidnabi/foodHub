// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Sample Menu Data
const menuItems = [
    {
        id: 1,
        name: "Chicken Biryani",
        category: "main",
        price: "890",
        image: "biryani.png",
        desc: "Fragrant basmati rice with tender chicken"
    },
    {
        id: 2,
        name: "Mutton Karahi",
        category: "main",
        price: "1250",
        image: "karahi.png",
        desc: "Slow cooked mutton in rich tomato gravy"
    },
    {
        id: 3,
        name: "Seekh Kebab",
        category: "bbq",
        price: "650",
        image: "kebab.png",
        desc: "Juicy minced meat kebabs"
    },
    {
        id: 4,
        name: "Chicken Tikka",
        category: "bbq",
        price: "750",
        image: "tikka.webp",
        desc: "Grilled chicken with special spices"
    },
    {
        id: 5,
        name: "Nihari",
        category: "main",
        price: "950",
        image: "nihari.png",
        desc: "Traditional slow-cooked beef shank"
    },
    {
        id: 6,
        name: "Gulab Jamun",
        category: "dessert",
        price: "250",
        image: "gulabjamun.jpg",
        desc: "Soft milk dumplings in sugar syrup"
    },
    {
        id: 7,
        name: "Falooda",
        category: "dessert",
        price: "320",
        image: "falooda.png",
        desc: "Classic rose flavored dessert"
    },
    {
        id: 8,
        name: "Dahi Bhalla",
        category: "main",
        price: "280",
        image: "chaat.png",
        desc: "Crispy fried dumplings with yogurt"
    }
];

// Cart state
const cart = {};

function getCartQuantity() {
    return Object.values(cart).reduce((sum, cartItem) => sum + cartItem.quantity, 0);
}

function updateCartBadge() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = getCartQuantity();
    if (!cartCount) return;
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'inline-flex' : 'none';
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    if (!cartItemsContainer || !cartSummary || !emptyCartMessage) return;

    const totalItems = getCartQuantity();
    if (totalItems === 0) {
        cartItemsContainer.innerHTML = '';
        cartSummary.innerHTML = '<p class="cart-total">Cart total: Rs. 0</p><button class="btn checkout-btn" disabled>Proceed to Checkout</button>';
        emptyCartMessage.style.display = 'block';
        return;
    }

    emptyCartMessage.style.display = 'none';
    cartItemsContainer.innerHTML = '';

    let totalPrice = 0;
    Object.values(cart).forEach(cartItem => {
        const { item, quantity } = cartItem;
        const price = Number(item.price);
        const itemTotal = price * quantity;
        totalPrice += itemTotal;

        const cartRow = document.createElement('div');
        cartRow.className = 'cart-item';
        cartRow.innerHTML = `
            <div class="cart-item-details">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>Rs. ${price} x ${quantity} = Rs. ${itemTotal}</p>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-qty">
                    <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                    <span>${quantity}</span>
                    <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                </div>
                <button class="remove-cart-item" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartRow);
    });

    cartSummary.innerHTML = `
        <p class="cart-total">Cart total: Rs. ${totalPrice}</p>
        <button class="btn checkout-btn">Proceed to Checkout</button>
    `;
}

function addItemToCart(itemId) {
    const item = menuItems.find(menu => menu.id == itemId);
    if (!item) return;

    if (cart[itemId]) {
        cart[itemId].quantity += 1;
    } else {
        cart[itemId] = { item, quantity: 1 };
    }
    updateCartBadge();
    renderCart();
}

function changeItemQuantity(itemId, delta) {
    if (!cart[itemId]) return;
    cart[itemId].quantity += delta;
    if (cart[itemId].quantity <= 0) {
        delete cart[itemId];
    }
    updateCartBadge();
    renderCart();
}

function removeItemFromCart(itemId) {
    if (!cart[itemId]) return;
    delete cart[itemId];
    updateCartBadge();
    renderCart();
}

// Render Menu Items
function renderMenu(filteredItems) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
                    <span class="price">Rs. ${item.price}</span>
                    <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        if (filterValue === 'all') {
            renderMenu(menuItems);
        } else {
            const filtered = menuItems.filter(item => item.category === filterValue);
            renderMenu(filtered);
        }
    });
});

// Form Validation
const reservationForm = document.getElementById('reservationForm');

reservationForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (name.length < 3) {
        alert("Please enter a valid full name");
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        alert("Please enter a valid email address");
        return;
    }

    if (phone.length < 10) {
        alert("Please enter a valid phone number");
        return;
    }

    if (!date) {
        alert("Please select a date");
        return;
    }

    if (!time) {
        alert("Please select a time");
        return;
    }

    // Success Message
    alert(`✅ Thank you ${name}!\nYour table has been reserved for ${date} at ${time}.`);
    reservationForm.reset();
});

document.addEventListener('click', function (e) {
    if (e.target.classList.contains('add-to-cart')) {
        const itemId = e.target.getAttribute('data-id');
        addItemToCart(itemId);
        const item = menuItems.find(menu => menu.id == itemId);
        if (item) {
            alert(`✅ ${item.name} added to cart!`);
            document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (e.target.classList.contains('remove-cart-item')) {
        const itemId = e.target.getAttribute('data-id');
        removeItemFromCart(itemId);
    }

    if (e.target.classList.contains('qty-btn')) {
        const itemId = e.target.getAttribute('data-id');
        const action = e.target.getAttribute('data-action');
        if (action === 'increase') {
            changeItemQuantity(itemId, 1);
        } else if (action === 'decrease') {
            changeItemQuantity(itemId, -1);
        }
    }
});

// Mobile Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Optional: Change icon to cross
    if (navLinks.classList.contains('active')) {
        hamburger.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(menuItems);   // Show all menu items initially
    renderCart();
    updateCartBadge();

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
});