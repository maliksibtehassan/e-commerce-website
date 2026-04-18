// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active Link highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Cart Sidebar Logic
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');
const cartTotalPrice = document.getElementById('cart-total-price');
const emptyCartMsg = document.getElementById('empty-cart-msg');

let itemsInCart = 0;
let totalPrice = 0;

function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toggleCart();
});

closeCart.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

// Add to Cart Functionality
window.addToCart = function(price) {
    itemsInCart++;
    totalPrice += price;
    
    // Update UI
    animateCartCount();
    updateCartUI();
    showToast();
};

function animateCartCount() {
    cartCount.innerText = itemsInCart;
    cartCount.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);
}

function updateCartUI() {
    cartTotalPrice.innerText = `$${totalPrice.toFixed(2)}`;
    
    // Simple state change for visual effect
    if(itemsInCart > 0) {
        emptyCartMsg.innerHTML = `
            <i class="ph ph-check-circle" style="color: var(--success)"></i>
            <p style="margin-top: 1rem; color: #fff;">You have ${itemsInCart} items in your cart.</p>
            <p style="font-size: 0.9rem;">Proceed to checkout to complete your order.</p>
        `;
    }
}

function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if(this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});
