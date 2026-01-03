// ============================================
// CHECKOUT PAGE - Payment Processing
// ============================================

// ============================================
// POPULATE ORDER SUMMARY
// ============================================
function populateOrderSummary() {
    const orderData = AppUtils.getOrderData();

    if (!orderData || !orderData.service) {
        // No order data, redirect to marketplace
        AppUtils.navigateTo('marketplace');
        return;
    }

    const service = orderData.service;

    // Populate order summary
    const orderSummaryEl = document.getElementById('orderSummary');
    orderSummaryEl.innerHTML = `
        <div class="order-item-name">${service.name}</div>
        <div class="order-item-detail">
            <div>Loại: ${service.accountType}</div>
            <div>Thời hạn: ${service.duration}</div>
        </div>
    `;

    // Populate total price
    const totalPriceEl = document.getElementById('totalPrice');
    totalPriceEl.textContent = AppUtils.formatPrice(service.price);
}

// ============================================
// PAYMENT METHOD HANDLING
// ============================================
function handlePaymentMethodChange() {
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const qrCodeArea = document.getElementById('qrCodeArea');

    // Show QR code only for bank transfer
    if (selectedMethod === 'bank') {
        qrCodeArea.style.display = 'block';
    } else {
        qrCodeArea.style.display = 'none';
    }
}

// ============================================
// FORM VALIDATION
// ============================================
function validateCheckoutForm() {
    const email = document.getElementById('customerEmail').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();

    if (!email) {
        alert('Vui lòng nhập email');
        return false;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Email không hợp lệ');
        return false;
    }

    if (!phone) {
        alert('Vui lòng nhập số điện thoại');
        return false;
    }

    // Basic phone validation (Vietnamese phone numbers)
    const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        alert('Số điện thoại không hợp lệ');
        return false;
    }

    return true;
}

// ============================================
// PROCESS PAYMENT
// ============================================
function processPayment() {
    // Validate form
    if (!validateCheckoutForm()) {
        return;
    }

    const orderData = AppUtils.getOrderData();
    const email = document.getElementById('customerEmail').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    // Update order data with customer info
    orderData.customer = {
        email: email,
        phone: phone
    };
    orderData.paymentMethod = paymentMethod;
    orderData.orderId = AppUtils.generateOrderId();

    // Simulate payment processing
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = '<span>Đang xử lý...</span>';

    // Simulate API call delay
    setTimeout(async () => {
        // Simulate successful payment
        simulateAccountDelivery(orderData);

        // Save updated order data
        AppUtils.saveOrderData(orderData);

        // 📧 GỬI EMAIL XÁC NHẬN ĐƠN HÀNG
        try {
            await EmailService.sendOrderConfirmationEmail(orderData);
            console.log('✅ Email xác nhận đã được gửi');
        } catch (error) {
            console.error('❌ Lỗi khi gửi email:', error);
        }

        // Navigate to order details page (not directly to success)
        AppUtils.navigateTo('order-details');

        // Reset button
        confirmBtn.disabled = false;
        confirmBtn.innerHTML = 'Tôi đã thanh toán';
    }, 2000);
}

// ============================================
// SIMULATE ACCOUNT DELIVERY
// ============================================
function simulateAccountDelivery(orderData) {
    // This would normally make an API call to your backend
    // For demo purposes, we'll generate mock credentials

    const service = orderData.service;

    // Generate mock account credentials based on service type
    let accountCredentials = {};

    switch (service.type) {
        case 'shared':
        case 'personal':
            accountCredentials = {
                type: 'account',
                username: `user${Math.floor(Math.random() * 10000)}@aiservice.com`,
                password: generateRandomPassword(),
                loginUrl: getLoginUrl(service.name),
                instructions: getAccountInstructions(service.name)
            };
            break;

        case 'api':
            accountCredentials = {
                type: 'api',
                apiKey: generateApiKey(),
                endpoint: 'https://api.example.com/v1',
                documentation: 'https://docs.example.com',
                instructions: getApiInstructions(service.name)
            };
            break;

        case 'bot':
            accountCredentials = {
                type: 'bot',
                botId: `bot_${Math.random().toString(36).substring(2, 10)}`,
                dashboardUrl: 'https://dashboard.example.com',
                apiKey: generateApiKey(),
                instructions: getBotInstructions(service.name)
            };
            break;
    }

    orderData.credentials = accountCredentials;
}

// Helper functions for generating credentials
function generateRandomPassword() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    let password = '';
    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

function generateApiKey() {
    return 'sk-' + Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15);
}

function getLoginUrl(serviceName) {
    const urls = {
        'ChatGPT Plus': 'https://chat.openai.com',
        'Claude Pro': 'https://claude.ai',
        'Midjourney Pro': 'https://www.midjourney.com',
        'Gemini Advanced': 'https://gemini.google.com'
    };
    return urls[serviceName] || 'https://example.com';
}

function getAccountInstructions(serviceName) {
    return [
        'Đăng nhập bằng Email và Password được cung cấp',
        'Không thay đổi mật khẩu hoặc thông tin tài khoản',
        'Không chia sẻ thông tin tài khoản cho người khác',
        'Liên hệ support nếu gặp vấn đề đăng nhập'
    ];
}

function getApiInstructions(serviceName) {
    return [
        'Sử dụng API Key trong header: Authorization: Bearer YOUR_API_KEY',
        'Đọc tài liệu API để biết cách sử dụng',
        'Giới hạn: 1000 requests/tháng',
        'Liên hệ support để nâng cấp gói'
    ];
}

function getBotInstructions(serviceName) {
    return [
        'Truy cập Dashboard bằng link được cung cấp',
        'Sử dụng API Key để tích hợp vào hệ thống của bạn',
        'Tùy chỉnh bot theo nhu cầu trong Dashboard',
        'Liên hệ support để được hỗ trợ tích hợp'
    ];
}

// ============================================
// INITIALIZE CHECKOUT
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    // Wait a bit to ensure DOM is ready
    setTimeout(() => {
        // Check if we're on checkout page
        if (window.location.hash.includes('checkout')) {
            populateOrderSummary();
        }
    }, 100);

    // Add payment method change listeners
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', handlePaymentMethodChange);
    });

    // Add confirm payment button listener
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', processPayment);
    }

    // Initialize payment method display
    handlePaymentMethodChange();
});

// Re-populate when navigating to checkout
window.addEventListener('hashchange', () => {
    if (window.location.hash.includes('checkout')) {
        populateOrderSummary();
    }
});
