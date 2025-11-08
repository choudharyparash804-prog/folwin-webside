document.addEventListener('DOMContentLoaded', () => {
    const filterToggle = document.querySelector('.filter-toggle');
    const filterSidebar = document.querySelector('.filter-sidebar');
    const main = document.querySelector('.main');

    if (filterToggle && filterSidebar && main) {
        filterToggle.addEventListener('click', () => {
            const isOpen = filterSidebar.classList.toggle('active');
            main.classList.toggle('active');
            filterToggle.setAttribute('aria-expanded', isOpen);
        });

        main.addEventListener('click', (e) => {
            if (filterSidebar.classList.contains('active') && e.target === main) {
                filterSidebar.classList.remove('active');
                main.classList.remove('active');
                filterToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Existing filter toggle functionality
    const filterToggle = document.querySelector('.filter-toggle');
    const filterSidebar = document.querySelector('.filter-sidebar');
    const main = document.querySelector('.main');

    if (filterToggle && filterSidebar && main) {
        filterToggle.addEventListener('click', () => {
            const isOpen = filterSidebar.classList.toggle('active');
            main.classList.toggle('active');
            filterToggle.setAttribute('aria-expanded', isOpen);
        });

        main.addEventListener('click', (e) => {
            if (filterSidebar.classList.contains('active') && e.target === main) {
                filterSidebar.classList.remove('active');
                main.classList.remove('active');
                filterToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // WhatsApp interaction
    const whatsappLinks = document.querySelectorAll('.footer-social a[href*="WhatsApp"], .footer-info p:has(strong:contains("WhatsApp"))');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const phoneNumber = '+911234567890';
            const message = encodeURIComponent('Hello Folwin, I have a query about your products!');
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
        });
    });

    // Address copy functionality
    const addressElement = document.querySelector('.footer-info p:has(strong:contains("Address"))');
    if (addressElement) {
        addressElement.style.cursor = 'pointer';
        addressElement.title = 'Click to copy address';
        addressElement.addEventListener('click', () => {
            const addressText = '5/57, Ground Floor, Shop No:-17, Karol Bagh, New Delhi-110005';
            navigator.clipboard.writeText(addressText).then(() => {
                alert('Address copied to clipboard!');
            }).catch(() => {
                alert('Failed to copy address. Please try again.');
            });
        });
    }

    // Location info interaction (header address)
    const locationInfo = document.querySelector('.location_info');
    if (locationInfo) {
        locationInfo.addEventListener('click', (e) => {
            if (e.target.classList.contains('line2')) {
                // Simulate updating location (could redirect to a location picker page)
                alert('Update Location feature coming soon!');
            } else {
                // Copy address on clicking the location info
                const addressText = '5/57, Ground Floor, Shop No:-17, Karol Bagh, New Delhi-110005';
                navigator.clipboard.writeText(addressText).then(() => {
                    alert('Store address copied to clipboard!');
                }).catch(() => {
                    alert('Failed to copy address. Please try again.');
                });
            }
        });
    }

    // Contact button interaction
    const contactButton = document.querySelector('#content'); // Note: "Contect" typo in HTML
    if (contactButton) {
        contactButton.addEventListener('click', () => {
            window.open('mailto:folwin97@gmail.com?subject=Customer%20Query', '_blank');
        });
    }

    // Social media links (Facebook, Instagram)
    const socialLinks = document.querySelectorAll('.footer-social a:not([href*="WhatsApp"])');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = link.textContent.trim();
            alert(`${platform} link clicked! (Configure actual URL in production)`);
            // Example: window.open('https://facebook.com/folwin', '_blank');
        });
    });

    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.add');
    const cartCountElement = document.querySelector('#cartCount');
    let cartCount = parseInt(cartCountElement.textContent) || 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            cartCountElement.textContent = cartCount;
            alert('Item added to cart!');
        });
    });

    // Favorite button toggle
    const favButtons = document.querySelectorAll('.fav');
    favButtons.forEach(button => {
        button.addEventListener('click', () => {
            const isFavorited = button.getAttribute('aria-pressed') === 'true';
            button.setAttribute('aria-pressed', !isFavorited);
            button.textContent = isFavorited ? '♡' : '♥';
            alert(isFavorited ? 'Removed from favorites' : 'Added to favorites');
        });
    });

    // Clear filters functionality
    const clearFiltersButton = document.querySelector('#clearFilters');
    if (clearFiltersButton) {
        clearFiltersButton.addEventListener('click', () => {
            document.querySelectorAll('.checkbox input[type="checkbox"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            document.querySelector('#minPrice').value = '';
            document.querySelector('#maxPrice').value = '';
            document.querySelector('#brandSearch').value = '';
            alert('Filters cleared!');
        });
    }

    // Search functionality (basic example)
    const searchButton = document.querySelector('#searchBtn');
    const searchInput = document.querySelector('#globalSearch');
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                alert(`Searching for: ${query}`);
                // In production, implement actual search logic (e.g., filter products)
            } else {
                alert('Please enter a search term.');
            }
        });
    }
});