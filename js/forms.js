// forms.js - Form handling for Book-Shelf website

// Show loader
function showLoader() {
    let loader = document.getElementById('pageLoader');
    if (!loader) {
        loader = document.createElement('div');
        loader.id = 'pageLoader';
        loader.className = 'loader';
        document.querySelector('main').appendChild(loader);
    }
    loader.style.display = 'block';
}

// Hide loader
function hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
        loader.style.display = 'none';
    }
}

// Show notification toast
function showNotification(message) {
    const toastMessage = document.getElementById('toastMessage');
    const notificationToast = new bootstrap.Toast(document.getElementById('notificationToast'));
    
    if (toastMessage && notificationToast) {
        toastMessage.textContent = message;
        notificationToast.show();
    } else {
        // Fallback alert if toast not available
        alert(message);
    }
}

// Initialize forms when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize newsletter subscription form
    const newsletterForm = document.querySelector('footer .input-group');
    if (newsletterForm) {
        const newsletterInput = newsletterForm.querySelector('input[type="email"]');
        const newsletterButton = newsletterForm.querySelector('button');
        
        if (newsletterButton && newsletterInput) {
            newsletterButton.addEventListener('click', function() {
                const email = newsletterInput.value.trim();
                
                if (!email) {
                    showNotification('Please enter your email address.');
                    return;
                }
                
                if (!validateEmail(email)) {
                    showNotification('Please enter a valid email address.');
                    return;
                }
                
                // Simulate subscription
                showLoader();
                setTimeout(() => {
                    hideLoader();
                    showNotification(`Thank you! You've been subscribed to our newsletter.`);
                    newsletterInput.value = '';
                }, 1500);
            });
            
            // Allow Enter key to submit
            newsletterInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    newsletterButton.click();
                }
            });
        }
    }
    
    // Initialize search functionality on home page
    const homeSearchInput = document.querySelector('.hero-section input[type="text"]');
    const homeSearchButton = document.querySelector('.hero-section .btn-primary');
    
    if (homeSearchInput && homeSearchButton) {
        homeSearchButton.addEventListener('click', function() {
            const query = homeSearchInput.value.trim();
            if (query) {
                // Redirect to browse page with search parameter
                window.location.href = `browse.html?search=${encodeURIComponent(query)}`;
            }
        });
        
        homeSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                homeSearchButton.click();
            }
        });
    }
});

// Email validation helper function
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}