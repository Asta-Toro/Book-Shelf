// script.js - Main JavaScript for Book-Shelf website

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update active nav link based on current page
    updateActiveNavLink();
    
    // Handle URL parameters for browse page
    handleUrlParameters();
    
    // Initialize tooltips
    initializeTooltips();
    
    // Initialize category card interactions
    initializeCategoryCards();
});

// Update active nav link based on current page
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        const linkPage = link.getAttribute('href');
        
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else if (currentPage === 'index.html' && linkPage === 'index.html') {
            link.classList.add('active');
        }
    });
}

// Handle URL parameters for browse page
function handleUrlParameters() {
    if (window.location.pathname.includes('browse.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const searchParam = urlParams.get('search');
        const categoryParam = urlParams.get('category');
        
        if (searchParam) {
            const searchInput = document.getElementById('searchBooks');
            if (searchInput) {
                searchInput.value = decodeURIComponent(searchParam);
                // Trigger filter if filterBooks function exists
                if (typeof filterBooks === 'function') {
                    setTimeout(() => filterBooks(), 100);
                }
            }
        }
        
        if (categoryParam) {
            // Convert URL parameter to match category names
            const categoryMap = {
                'fiction': 'Fiction',
                'non-fiction': 'Non-Fiction',
                'science-fiction': 'Science Fiction',
                'mystery': 'Mystery',
                'fantasy': 'Fantasy',
                'romance': 'Romance'
            };
            
            const categoryName = categoryMap[categoryParam];
            if (categoryName) {
                const categoryCheckbox = document.querySelector(`.category-filter[value="${categoryName}"]`);
                if (categoryCheckbox) {
                    categoryCheckbox.checked = true;
                    const filterAll = document.getElementById('filterAll');
                    if (filterAll) filterAll.checked = false;
                    
                    // Trigger filter if filterBooks function exists
                    if (typeof filterBooks === 'function') {
                        setTimeout(() => filterBooks(), 100);
                    }
                }
            }
        }
    }
}

// Initialize Bootstrap tooltips
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Initialize category card interactions
function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on a link inside the card
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }
            
            const category = this.getAttribute('data-category');
            if (category) {
                window.location.href = `browse.html?category=${category}`;
            }
        });
    });
}

// Logout function (can be called from account management page)
function logout() {
    localStorage.removeItem('bookShelfLoggedIn');
    localStorage.removeItem('bookShelfUserName');
    localStorage.removeItem('bookShelfUserEmail');
    
    // Reload page to update UI
    window.location.reload();
}

// Export functions for use in other modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateActiveNavLink,
        handleUrlParameters,
        initializeTooltips,
        initializeCategoryCards,
        logout
    };
}