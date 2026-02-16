/**
 * include.js
 * Used to load common HTML components like Header and Footer in a static HTML site.
 */

document.addEventListener("DOMContentLoaded", function () {
    // Function to load HTML components
    function loadComponent(selector, file, callback) {
        const element = document.querySelector(selector);
        if (element) {
            fetch(file)
                .then(response => {
                    if (!response.ok) throw new Error(`Failed to load ${file}`);
                    return response.text();
                })
                .then(data => {
                    element.innerHTML = data;
                    if (callback) callback();

                    // Trigger custom event so other scripts know the component is ready
                    const event = new CustomEvent('componentLoaded', { detail: { selector, file } });
                    document.dispatchEvent(event);
                })
                .catch(error => console.error('Error loading component:', error));
        }
    }

    // Load Header and Footer
    loadComponent('.site-header', 'header.html', highlightActiveLink);
    loadComponent('.site-footer', 'footer.html');

    // Initialize Global Floating Hearts
    initFloatingHearts();

    /**
     * Highlights the active link in the navigation based on the current URL
     */
    function highlightActiveLink() {
        const path = window.location.pathname.split("/").pop() || 'index.html';
        const navLinks = document.querySelectorAll('.header-nav a');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === path) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /**
     * Creates and animates floating background hearts
     */
    function initFloatingHearts() {
        // Find existing container or wait for it (since we are adding it to HTML)
        const container = document.getElementById('heartsContainer');
        if (!container) return;

        const heartCount = 20; // Increased count for smaller hearts
        const heartTypes = ['<i class="fa-solid fa-heart"></i>', '<i class="fa-regular fa-heart"></i>'];

        for (let i = 0; i < heartCount; i++) {
            createHeart(container, heartTypes);
        }
    }

    function createHeart(container, heartTypes) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];

        // Randomize size between 10px and 20px
        const size = Math.random() * 15 + 15 + 'px';
        const left = Math.random() * 100 + 'vw';
        const duration = Math.random() * 15 + 15 + 's';
        const delay = Math.random() * 20 + 's';
        const opacity = Math.random() * 0.1 + 0.05;

        heart.style.left = left;
        heart.style.fontSize = size;
        heart.style.animationDuration = duration;
        heart.style.animationDelay = delay;
        heart.style.opacity = opacity;

        container.appendChild(heart);

        // Re-randomize horizontal position after each animation cycle
        heart.addEventListener('animationiteration', () => {
            heart.style.left = Math.random() * 100 + 'vw';
        });
    }
});


// Hamburger Menu & Click-based Dropdown Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Wait for header to load
    setTimeout(initNavigation, 100);
});

// Also listen for component loaded event
document.addEventListener('componentLoaded', function(e) {
    if (e.detail.selector === '.site-header') {
        initNavigation();
    }
});

function initNavigation() {
    // Hamburger Menu
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const closeHamburger = document.getElementById('closeHamburger');
    
    // Create overlay
    let overlay = document.querySelector('.hamburger-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'hamburger-overlay';
        document.body.appendChild(overlay);
    }
    
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', function() {
            hamburgerMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeHamburger) {
        closeHamburger.addEventListener('click', closeMenu);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }
    
    function closeMenu() {
        if (hamburgerMenu) hamburgerMenu.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Hamburger dropdown toggle
    const hamburgerItems = document.querySelectorAll('.hamburger-item');
    hamburgerItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const parent = this.parentElement;
            parent.classList.toggle('active');
        });
    });
    
    // Main nav click-based dropdown
    const menuItems = document.querySelectorAll('.menu > li > a');
    menuItems.forEach(link => {
        link.addEventListener('click', function(e) {
            const parent = this.parentElement;
            const hasDropdown = parent.querySelector('.dropdown');
            
            if (hasDropdown) {
                e.preventDefault();
                
                // Close other dropdowns
                document.querySelectorAll('.menu > li').forEach(li => {
                    if (li !== parent) {
                        li.classList.remove('active');
                    }
                });
                
                // Toggle current dropdown
                parent.classList.toggle('active');
            }
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.menu')) {
            document.querySelectorAll('.menu > li').forEach(li => {
                li.classList.remove('active');
            });
        }
    });
}
