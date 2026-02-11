// Mobile Coffee Store App - Navigation Script
// Adds working navigation between pages

document.addEventListener('DOMContentLoaded', function () {
    // Update all navigation links
    const navLinks = document.querySelectorAll('nav a[href="#"]');

    navLinks.forEach(link => {
        const text = link.textContent.trim().toLowerCase();

        if (text.includes('home')) {
            link.href = 'index.html';
        } else if (text.includes('shop') || text.includes('products') || text.includes('collection')) {
            link.href = 'products.html';
        }
    });

    // Update all "Shop Now" and "Add to Cart" buttons to navigate to products/checkout
    const shopButtons = document.querySelectorAll('button, a');

    shopButtons.forEach(btn => {
        const text = btn.textContent.trim().toLowerCase();

        if (text.includes('shop now') || text.includes('view all')) {
            btn.onclick = function (e) {
                e.preventDefault();
                window.location.href = 'products.html';
            };
        } else if (text.includes('add to cart')) {
            btn.onclick = function (e) {
                e.preventDefault();
                // Simulate adding to cart
                alert('Added to cart! Proceeding to checkout...');
                setTimeout(() => {
                    window.location.href = 'checkout.html';
                }, 500);
            };
        } else if (text.includes('complete purchase') || text.includes('complete order')) {
            btn.onclick = function (e) {
                e.preventDefault();
                alert('Order completed successfully! Thank you for your purchase.');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            };
        }
    });

    // Update breadcrumb links
    const breadcrumbs = document.querySelectorAll('nav a, .breadcrumb a');
    breadcrumbs.forEach(link => {
        if (link.textContent.trim().toLowerCase() === 'home') {
            link.href = 'index.html';
        }
    });
});
