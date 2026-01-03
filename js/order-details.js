// ============================================
// ORDER DETAILS PAGE - Display Order Information
// ============================================

// ============================================
// POPULATE ORDER DETAILS
// ============================================
function populateOrderDetails() {
    const orderData = AppUtils.getOrderData();

    if (!orderData || !orderData.service) {
        // No order data, redirect to marketplace
        AppUtils.navigateTo('marketplace');
        return;
    }

    const service = orderData.service;
    const orderId = orderData.orderId;
    const customer = orderData.customer;
    const timestamp = orderData.timestamp || Date.now();

    // Populate timeline times
    const purchaseTime = new Date(timestamp);
    const processTime = new Date(timestamp + 30000); // 30 seconds later

    document.getElementById('timelinePurchase').textContent = formatTime(purchaseTime);
    document.getElementById('timelinePending').textContent = formatTime(new Date(timestamp + 10000));
    document.getElementById('timelineProcessing').textContent = formatTime(processTime);

    // Populate order sidebar
    document.getElementById('orderTime').textContent = formatDateTime(purchaseTime);
    document.getElementById('orderSubtotal').textContent = AppUtils.formatPrice(service.price);
    document.getElementById('orderTotal').textContent = AppUtils.formatPrice(service.price);

    // Populate account link
    const accountLinkEl = document.getElementById('accountLink');
    const loginUrl = getServiceLoginUrl(service.name);
    accountLinkEl.href = loginUrl;
    accountLinkEl.textContent = loginUrl;

    // Populate account code/credentials based on service type
    const accountCodeDisplay = document.getElementById('accountCodeDisplay');
    accountCodeDisplay.innerHTML = generateAccountCodeHTML(service, orderData);

    // Populate customer email
    document.getElementById('customerEmailDisplay').textContent = customer?.email || 'Chưa cung cấp';
}

// ============================================
// GENERATE ACCOUNT CODE HTML
// ============================================
function generateAccountCodeHTML(service, orderData) {
    const credentials = orderData.credentials;

    if (!credentials) {
        return `
            <div style="padding: var(--spacing-md); text-align: center; color: var(--color-text-muted);">
                <p>⏳ Đang xử lý...</p>
                <p style="font-size: var(--font-size-sm);">Tài khoản sẽ được cung cấp trong vài giây</p>
                <button class="btn btn-primary mt-md" onclick="simulateCompletion()">
                    Hoàn tất ngay
                </button>
            </div>
        `;
    }

    if (credentials.type === 'account') {
        return `
            <div class="code-line">
                <span class="code-label">Username:</span>
                <span class="code-value">${credentials.username}</span>
            </div>
            <div class="code-line">
                <span class="code-label">Password:</span>
                <span class="code-value">${credentials.password}</span>
            </div>
            <div class="code-line">
                <span class="code-label">Login URL:</span>
                <a href="${credentials.loginUrl}" class="service-link" target="_blank">
                    ${credentials.loginUrl}
                </a>
            </div>
        `;
    } else if (credentials.type === 'api') {
        return `
            <div class="code-line">
                <span class="code-label">API Key:</span>
                <span class="code-value" style="font-size: 0.75rem; word-break: break-all;">
                    ${credentials.apiKey}
                </span>
            </div>
            <div class="code-line">
                <span class="code-label">Endpoint:</span>
                <span class="code-value">${credentials.endpoint}</span>
            </div>
        `;
    } else if (credentials.type === 'bot') {
        return `
            <div class="code-line">
                <span class="code-label">Bot ID:</span>
                <span class="code-value">${credentials.botId}</span>
            </div>
            <div class="code-line">
                <span class="code-label">API Key:</span>
                <span class="code-value" style="font-size: 0.75rem; word-break: break-all;">
                    ${credentials.apiKey}
                </span>
            </div>
            <div class="code-line">
                <span class="code-label">Dashboard:</span>
                <a href="${credentials.dashboardUrl}" class="service-link" target="_blank">
                    ${credentials.dashboardUrl}
                </a>
            </div>
        `;
    }

    return '<p>Không có thông tin tài khoản</p>';
}

// ============================================
// SIMULATE ORDER COMPLETION
// ============================================
function simulateCompletion() {
    // Simulate processing delay
    const btn = event.target;
    btn.disabled = true;
    btn.textContent = 'Đang xử lý...';

    setTimeout(() => {
        // Navigate to success page where credentials are shown
        AppUtils.navigateTo('success');
    }, 1500);
}

// ============================================
// HELPER FUNCTIONS
// ============================================
function formatTime(date) {
    return date.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
}

function formatDateTime(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${day}/${month}/${year} - ${hours}:${minutes}:${seconds}`;
}

function getServiceLoginUrl(serviceName) {
    const urls = {
        'ChatGPT Plus': 'https://chat.openai.com',
        'Claude Pro': 'https://claude.ai',
        'Midjourney Pro': 'https://www.midjourney.com',
        'Gemini Advanced': 'https://gemini.google.com',
        'Stable Diffusion API': 'https://api.stability.ai',
        'Custom ChatBot': 'https://dashboard.example.com'
    };
    return urls[serviceName] || 'https://example.com';
}

// ============================================
// INITIALIZE ORDER DETAILS PAGE
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    // Wait a bit to ensure DOM is ready
    setTimeout(() => {
        // Check if we're on order details page
        if (window.location.hash.includes('order-details')) {
            populateOrderDetails();
        }
    }, 100);
});

// Re-populate when navigating to order details
window.addEventListener('hashchange', () => {
    if (window.location.hash.includes('order-details')) {
        populateOrderDetails();
    }
});
