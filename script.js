// Comprehensive JavaScript for Folwin Website

document.addEventListener('DOMContentLoaded', () => {
    // Initialize variables
    const filterToggle = document.querySelector('.filter-toggle');
    const filterSidebar = document.querySelector('.filter-sidebar');
    const main = document.querySelector('.main');
    const productGrid = document.querySelector('#productGrid');
    const productCards = Array.from(document.querySelectorAll('.card'));
    const cartCountElement = document.querySelector('#cartCount');
    const searchInput = document.querySelector('#globalSearch');
    const searchBtn = document.querySelector('#searchBtn');
    const sortSelect = document.querySelector('#sortSelect');
    const clearFiltersBtn = document.querySelector('#clearFilters');
    const brandSearch = document.querySelector('#brandSearch');
    const minPriceInput = document.querySelector('#minPrice');
    const maxPriceInput = document.querySelector('#maxPrice');
    const applyPriceBtn = document.querySelector('#applyPrice');
    const locationInfo = document.querySelector('.location_info');
    const loginBtn = document.querySelector('#loginBtn');
    const contactBtn = document.querySelector('#content');
    const clickHereBtn = document.querySelector('.button_div button');
    const favButtons = document.querySelectorAll('.fav');
    const addToCartButtons = document.querySelectorAll('.add');

    let cartCount = parseInt(cartCountElement.textContent) || 0;
    let currentFilters = {
        category: [],
        brand: [],
        displayType: [],
        priceRange: { min: 0, max: Infinity },
        search: ''
    };

    // Utility functions
    function updateCartCount() {
        cartCountElement.textContent = cartCount;
    }

    // New helper function to mark images that are visually "off" aspect ratio (e.g., too tall or too narrow)
    function markOffRatioImages() {
        productCards.forEach(card => {
            const img = card.querySelector('.thumb img');
            if (!img) return;
            // Check aspect ratio to find if image is very narrow or very tall compared to container ratio (1:1 here)
            const imgRatio = img.naturalWidth / img.naturalHeight;
            // Container ratio is 1 (180x180), allow a tolerance of aspect ratio
            const tolerance = 0.75;
            if (imgRatio < tolerance || imgRatio > 1 / tolerance) {
                img.setAttribute('data-offratio', 'true');
            } else {
                img.removeAttribute('data-offratio');
            }
        });
    }

    function filterProducts() {
        const filteredCards = productCards.filter(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const priceText = card.querySelector('.price').textContent.replace('₹', '').replace(',', '');
            const price = parseFloat(priceText);

            // Search filter
            if (currentFilters.search && !title.includes(currentFilters.search.toLowerCase())) {
                return false;
            }

            // Price filter
            if (price < currentFilters.priceRange.min || price > currentFilters.priceRange.max) {
                return false;
            }

            // Category filter (assuming all are mobile displays for now)
            // Brand filter (not implemented in HTML data attributes, so skip for now)
            // Display type filter (not implemented, skip)

            return true;
        });

        // Hide/show cards
        productCards.forEach(card => {
            card.style.display = filteredCards.includes(card) ? 'block' : 'none';
        });

        // Update product count
        const productStats = document.querySelector('#productStats');
        if (productStats) {
            productStats.textContent = `Showing ${filteredCards.length} products`;
        }
    }

    function sortProducts() {
        const sortBy = sortSelect.value;
        const sortedCards = [...productCards].sort((a, b) => {
            const priceA = parseFloat(a.querySelector('.price').textContent.replace('₹', '').replace(',', ''));
            const priceB = parseFloat(b.querySelector('.price').textContent.replace('₹', '').replace(',', ''));

            switch (sortBy) {
                case 'price-asc':
                    return priceA - priceB;
                case 'price-desc':
                    return priceB - priceA;
                case 'popularity':
                default:
                    return 0; // No popularity data, keep original order
            }
        });

        // Reorder DOM
        sortedCards.forEach(card => productGrid.appendChild(card));
    }

    // Event listeners

    // Filter toggle for mobile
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

    // Search functionality
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            currentFilters.search = searchInput.value.trim();
            filterProducts();
        });

        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                currentFilters.search = searchInput.value.trim();
                filterProducts();
            }
        });
    }

    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', sortProducts);
    }

    // Clear filters
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            // Reset checkboxes
            document.querySelectorAll('.checkbox input[type="checkbox"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            // Reset price inputs
            minPriceInput.value = '';
            maxPriceInput.value = '';
            // Reset search
            searchInput.value = '';
            brandSearch.value = '';
            // Reset filters
            currentFilters = {
                category: [],
                brand: [],
                displayType: [],
                priceRange: { min: 0, max: Infinity },
                search: ''
            };
            filterProducts();
        });
    }

    // Price filter
    if (applyPriceBtn) {
        applyPriceBtn.addEventListener('click', () => {
            const min = parseFloat(minPriceInput.value) || 0;
            const max = parseFloat(maxPriceInput.value) || Infinity;
            currentFilters.priceRange = { min, max };
            filterProducts();
        });
    }

    // Brand search (filter checkboxes)
    if (brandSearch) {
        brandSearch.addEventListener('input', () => {
            const query = brandSearch.value.toLowerCase();
            const brandList = document.querySelector('#brandList');
            const labels = brandList.querySelectorAll('label');
            labels.forEach(label => {
                const brand = label.querySelector('input').getAttribute('data-brand').toLowerCase();
                label.style.display = brand.includes(query) ? 'block' : 'none';
            });
        });
    }

    // Location info - Open Google Maps
    if (locationInfo) {
        locationInfo.addEventListener('click', () => {
            const address = '5/57, Ground Floor, Shop No:-17, Karol Bagh, New Delhi-110005';
            const encodedAddress = encodeURIComponent(address);
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
            window.open(mapsUrl, '_blank');
        });
    }

    // Login button
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('Login functionality coming soon! Please check back later.');
        });
    }

    // Contact button
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            window.open('mailto:folwin97@gmail.com?subject=Customer%20Inquiry', '_blank');
        });
    }

    // Click here button - Scroll to footer
    if (clickHereBtn) {
        clickHereBtn.addEventListener('click', () => {
            const footer = document.querySelector('.footer');
            if (footer) {
                footer.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Add to cart buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            updateCartCount();
            button.textContent = 'Added!';
            setTimeout(() => {
                button.textContent = 'Add to cart';
            }, 1000);
        });
    });

    // Favorite buttons
    favButtons.forEach(button => {
        button.addEventListener('click', () => {
            const isFavorited = button.getAttribute('aria-pressed') === 'true';
            button.setAttribute('aria-pressed', !isFavorited);
            button.textContent = isFavorited ? '♡' : '♥';
            alert(isFavorited ? 'Removed from favorites' : 'Added to favorites');
        });
    });

    // Social media links (Facebook, Instagram, WhatsApp)
    const socialLinks = document.querySelectorAll('.footer-social a');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = link.textContent.trim().toLowerCase();
            let url = '';

            switch (platform) {
                // case 'facebook':
                //     url = 'https://facebook.com/folwin'; // Change this to your actual Facebook page
                //     break;
                case 'instagram':
                    url = 'https://www.instagram.com/folwin_indiadelhi?igsh=ODdiNHpmNGN0ZHl6';
                    break;
                case 'whatsapp':
                    const phoneNumber = '+918882342117'; // Change this to your actual WhatsApp number
                    const message = encodeURIComponent('Hello Folwin, I have a query about your products!');
                    url = `https://wa.me/${918882342117}?text=${message}`;
                    break;
                default:
                    alert(`${platform} link not configured yet.`);
                    return;
            }

            window.open(url, '_blank');
        });
    });

    // Initial setup
    filterProducts();
    sortProducts();
});
