// ============================================
// AI SERVICE HUB - EMAIL SERVICE (DEMO MODE)
// ============================================

// ============================================
// SEND ORDER CONFIRMATION EMAIL
// ============================================
function sendOrderConfirmationEmail(orderData) {
    const { service, customer, orderId, credentials, timestamp } = orderData;

    // Tạo nội dung email
    const emailContent = generateEmailHTML(orderData);

    // MÔ PHỎNG: Hiển thị preview email (DEMO MODE)
    console.log('📧 [DEMO] Hiển thị preview email cho:', customer.email);
    console.log('💡 Để gửi email thật, xem file SETUP.md');

    // Giả lập việc gửi email thành công
    return simulateEmailSend(customer.email, emailContent);
}

// ============================================
// SIMULATE EMAIL SENDING (DEMO MODE)
// ============================================
function simulateEmailSend(email, content) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Hiển thị modal preview email (demo)
            showEmailPreviewModal(email, content);

            console.log('📧 [DEMO] Email preview đã hiển thị');
            resolve({ success: true, email: email });
        }, 1000);
    });
}
