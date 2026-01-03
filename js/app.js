// ============================================
// AI SERVICE HUB - MAIN APPLICATION
// Core routing and utilities
// ============================================

// ============================================
// ROUTING SYSTEM
// ============================================
function navigateTo(page) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(page);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Update URL hash
        window.location.hash = page;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Handle browser back/forward buttons
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.slice(1) || 'marketplace';
    navigateTo(hash);
});

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash.slice(1) || 'marketplace';
    navigateTo(hash);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format currency to VND
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(amount);
}

// Format currency simple (just number with đ)
function formatPrice(amount) {
    return amount.toLocaleString('vi-VN') + 'đ';
}

// Copy to clipboard with visual feedback
function copyToClipboard(text, buttonElement) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = buttonElement.textContent;
        buttonElement.textContent = 'Đã sao chép!';
        buttonElement.classList.add('copied');
        
        setTimeout(() => {
            buttonElement.textContent = originalText;
            buttonElement.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Không thể sao chép. Vui lòng sao chép thủ công.');
    });
}

// Generate random order ID
function generateOrderId() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ORD-${timestamp}-${random}`;
}

// Render star rating
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let html = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        html += '<span class="star">★</span>';
    }
    
    // Half star
    if (hasHalfStar) {
        html += '<span class="star">★</span>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        html += '<span class="star empty">★</span>';
    }
    
    return html;
}

// ============================================
// SESSION STORAGE HELPERS
// ============================================
function saveOrderData(data) {
    sessionStorage.setItem('orderData', JSON.stringify(data));
}

function getOrderData() {
    const data = sessionStorage.getItem('orderData');
    return data ? JSON.parse(data) : null;
}

function clearOrderData() {
    sessionStorage.removeItem('orderData');
}

// ============================================
// GLOBAL ERROR HANDLER
// ============================================
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

// ============================================
// EXPORTS (for other modules)
// ============================================
window.AppUtils = {
    navigateTo,
    formatCurrency,
    formatPrice,
    copyToClipboard,
    generateOrderId,
    renderStars,
    saveOrderData,
    getOrderData,
    clearOrderData
};
