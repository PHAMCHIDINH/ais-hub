// ============================================
// EMAIL SERVICE - Mock Implementation
// Để tích hợp thật, thay thế bằng API như SendGrid, Mailgun, hoặc SMTP
// ============================================

// ============================================
// SEND ORDER CONFIRMATION EMAIL
// ============================================
function sendOrderConfirmationEmail(orderData) {
    const { service, customer, orderId, credentials, timestamp } = orderData;

    // Tạo nội dung email
    const emailContent = generateEmailHTML(orderData);

    // MÔ PHỎNG: Hiển thị preview (DEMO MODE - không gửi email thật)
    console.log('📧 [DEMO MODE] Hiển thị preview email cho:', customer.email);
    console.log('💡 Email KHÔNG được gửi thật. Để tích hợp gửi thật, xem SETUP.md');

    // Giả lập việc gửi email thành công
    return simulateEmailSend(customer.email, emailContent);
}

// ============================================
// SIMULATE EMAIL SENDING
// ============================================
function simulateEmailSend(email, content) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Hiển thị modal thông báo đã gửi email (demo)
            showEmailSentNotification(email, content);

            console.log('✅ Email đã được gửi thành công đến:', email);
            resolve({ success: true, email: email });
        }, 1000);
    });
}

// ============================================
// GENERATE EMAIL HTML TEMPLATE
// ============================================
function generateEmailHTML(orderData) {
    const { service, customer, orderId, credentials, timestamp, paymentMethod } = orderData;
    const orderDate = new Date(timestamp);

    return `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Xác nhận đơn hàng - ${orderId}</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .email-container {
            background: white;
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            padding-bottom: 20px;
            border-bottom: 2px solid #667EEA;
        }
        .header h1 {
            color: #667EEA;
            margin: 0;
        }
        .status-badge {
            display: inline-block;
            padding: 8px 16px;
            background: #10B981;
            color: white;
            border-radius: 20px;
            font-weight: bold;
            margin-top: 10px;
        }
        .order-info {
            margin: 20px 0;
            padding: 20px;
            background: #FAFBFC;
            border-radius: 8px;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #E5E7EB;
        }
        .info-label {
            font-weight: 600;
            color: #4A5568;
        }
        .info-value {
            color: #1A202C;
        }
        .credentials-box {
            margin: 20px 0;
            padding: 20px;
            background: #F3F4F6;
            border: 2px solid #667EEA;
            border-radius: 8px;
        }
        .credentials-box h3 {
            color: #667EEA;
            margin-top: 0;
        }
        .credential-item {
            margin: 10px 0;
            padding: 10px;
            background: white;
            border-radius: 5px;
        }
        .credential-label {
            font-size: 12px;
            color: #6B7280;
            text-transform: uppercase;
        }
        .credential-value {
            font-size: 16px;
            font-weight: 600;
            color: #1A202C;
            font-family: 'Courier New', monospace;
        }
        .button {
            display: inline-block;
            padding: 12px 30px;
            background: linear-gradient(135deg, #667EEA 0%, #764BA2 100%);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: bold;
            text-align: center;
            margin: 20px 0;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #E5E7EB;
            text-align: center;
            font-size: 14px;
            color: #6B7280;
        }
        .warning {
            padding: 15px;
            background: #FEF3C7;
            border-left: 4px solid #F59E0B;
            margin: 20px 0;
            border-radius: 5px;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>🎉 Đơn hàng thành công!</h1>
            <span class="status-badge">✓ Đã thanh toán</span>
        </div>

        <p>Xin chào <strong>${customer.email}</strong>,</p>
        <p>Cảm ơn bạn đã đặt hàng tại <strong>AI Service Hub</strong>! Đơn hàng của bạn đã được xác nhận và tài khoản đã sẵn sàng sử dụng.</p>

        <div class="order-info">
            <h3>📋 Thông tin đơn hàng</h3>
            <div class="info-row">
                <span class="info-label">Mã đơn hàng:</span>
                <span class="info-value">${orderId}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Dịch vụ:</span>
                <span class="info-value">${service.name}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Loại:</span>
                <span class="info-value">${service.accountType}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Thời hạn:</span>
                <span class="info-value">${service.duration}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Ngày mua:</span>
                <span class="info-value">${orderDate.toLocaleString('vi-VN')}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Phương thức TT:</span>
                <span class="info-value">${getPaymentMethodName(paymentMethod)}</span>
            </div>
            <div class="info-row">
                <span class="info-label"><strong>Tổng tiền:</strong></span>
                <span class="info-value"><strong style="color: #667EEA; font-size: 18px;">${formatPrice(service.price)}</strong></span>
            </div>
        </div>

        ${generateCredentialsHTML(credentials)}

        <div style="text-align: center;">
            <a href="${credentials?.loginUrl || 'https://aiservicehub.com'}" class="button">
                🚀 Truy cập ngay
            </a>
        </div>

        <div class="warning">
            <strong>⚠️ Lưu ý quan trọng:</strong>
            <ul style="margin: 10px 0; padding-left: 20px;">
                <li>Không chia sẻ thông tin tài khoản cho người khác</li>
                <li>Không thay đổi mật khẩu hoặc thông tin tài khoản</li>
                <li>Liên hệ support nếu gặp vấn đề đăng nhập</li>
                <li>Bảo hành 1 đổi 1 trong vòng 7 ngày</li>
            </ul>
        </div>

        <div class="footer">
            <p><strong>Cần hỗ trợ?</strong></p>
            <p>📧 Email: support@aiservicehub.com</p>
            <p>📱 Telegram: @aiservicehub_support</p>
            <p>💬 Zalo: 0123456789</p>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #E5E7EB;">
            <p style="font-size: 12px;">
                © ${new Date().getFullYear()} AI Service Hub. All rights reserved.<br>
                Email này được gửi tự động, vui lòng không trả lời.
            </p>
        </div>
    </div>
</body>
</html>
    `;
}

// ============================================
// GENERATE CREDENTIALS SECTION IN EMAIL
// ============================================
function generateCredentialsHTML(credentials) {
    if (!credentials) {
        return '<p style="color: #F59E0B;">⏳ Tài khoản đang được xử lý và sẽ được gửi trong ít phút...</p>';
    }

    if (credentials.type === 'account') {
        return `
        <div class="credentials-box">
            <h3>🔑 Thông tin đăng nhập</h3>
            <div class="credential-item">
                <div class="credential-label">Username / Email</div>
                <div class="credential-value">${credentials.username}</div>
            </div>
            <div class="credential-item">
                <div class="credential-label">Password</div>
                <div class="credential-value">${credentials.password}</div>
            </div>
            <div class="credential-item">
                <div class="credential-label">Link đăng nhập</div>
                <div class="credential-value">
                    <a href="${credentials.loginUrl}" style="color: #667EEA;">${credentials.loginUrl}</a>
                </div>
            </div>
        </div>
        `;
    } else if (credentials.type === 'api') {
        return `
        <div class="credentials-box">
            <h3>🔑 API Key</h3>
            <div class="credential-item">
                <div class="credential-label">API Key</div>
                <div class="credential-value" style="word-break: break-all; font-size: 13px;">${credentials.apiKey}</div>
            </div>
            <div class="credential-item">
                <div class="credential-label">Endpoint</div>
                <div class="credential-value">${credentials.endpoint}</div>
            </div>
            <div class="credential-item">
                <div class="credential-label">Documentation</div>
                <div class="credential-value">
                    <a href="${credentials.documentation}" style="color: #667EEA;">${credentials.documentation}</a>
                </div>
            </div>
        </div>
        `;
    } else if (credentials.type === 'bot') {
        return `
        <div class="credentials-box">
            <h3>🤖 Thông tin Bot</h3>
            <div class="credential-item">
                <div class="credential-label">Bot ID</div>
                <div class="credential-value">${credentials.botId}</div>
            </div>
            <div class="credential-item">
                <div class="credential-label">API Key</div>
                <div class="credential-value" style="word-break: break-all; font-size: 13px;">${credentials.apiKey}</div>
            </div>
            <div class="credential-item">
                <div class="credential-label">Dashboard</div>
                <div class="credential-value">
                    <a href="${credentials.dashboardUrl}" style="color: #667EEA;">${credentials.dashboardUrl}</a>
                </div>
            </div>
        </div>
        `;
    }

    return '';
}

// ============================================
// SHOW EMAIL SENT NOTIFICATION (DEMO)
// ============================================
function showEmailSentNotification(email, content) {
    // Tạo modal để xem preview email (chỉ dùng cho demo)
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;

    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 12px;
            max-width: 800px;
            max-height: 90vh;
            overflow: auto;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        ">
            <div style="
                padding: 20px;
                border-bottom: 1px solid #E5E7EB;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: #667EEA;
                color: white;
                border-radius: 12px 12px 0 0;
            ">
                <div>
                    <h3 style="margin: 0;">📧 Email Preview (Demo Mode)</h3>
                    <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Gửi đến: ${email}</p>
                </div>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                    style="
                        background: rgba(255,255,255,0.2);
                        border: none;
                        color: white;
                        font-size: 24px;
                        cursor: pointer;
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    ">×</button>
            </div>
            <div style="padding: 20px;">
                <div style="
                    padding: 12px 16px;
                    background: #FEF3C7;
                    border-left: 4px solid #F59E0B;
                    border-radius: 6px;
                    margin-bottom: 20px;
                ">
                    <strong>💡 Chế độ Demo</strong><br>
                    <span style="font-size: 14px;">
                        Email KHÔNG được gửi thật. Để tích hợp gửi thật, xem file <code>SETUP.md</code>
                    </span>
                </div>
                
                <p style="margin-bottom: 15px; color: #4A5568;">
                    <strong>📧 Nội dung email sẽ gửi cho khách hàng:</strong>
                <div style="
                    border: 2px solid #E5E7EB;
                    border-radius: 8px;
                    padding: 10px;
                    background: #F9FAFB;
                    max-height: 500px;
                    overflow: auto;
                ">
                    ${content}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Đóng modal khi click bên ngoài
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ============================================
// HELPER FUNCTIONS
// ============================================
function getPaymentMethodName(method) {
    const names = {
        'bank': 'Chuyển khoản ngân hàng',
        'momo': 'Ví MoMo',
        'zalopay': 'ZaloPay'
    };
    return names[method] || 'Khác';
}

function formatPrice(amount) {
    return amount.toLocaleString('vi-VN') + 'đ';
}

// ============================================
// EXPORT FOR USE IN OTHER MODULES
// ============================================
window.EmailService = {
    sendOrderConfirmationEmail
};

// ============================================
// HƯỚNG DẪN TÍCH HỢP THẬT
// ============================================
/*
ĐỂ TÍCH HỢP VỚI DỊCH VỤ EMAIL THẬT:

1. SENDGRID (Khuyến nghị):
   - Đăng ký tại: https://sendgrid.com
   - Lấy API Key
   - Thay thế hàm simulateEmailSend bằng:
   
   async function sendEmailViaSendGrid(email, content) {
       const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
           method: 'POST',
           headers: {
               'Authorization': `Bearer ${YOUR_SENDGRID_API_KEY}`,
               'Content-Type': 'application/json'
           },
           body: JSON.stringify({
               personalizations: [{
                   to: [{ email: email }]
               }],
               from: { email: 'noreply@aiservicehub.com' },
               subject: 'Xác nhận đơn hàng - AI Service Hub',
               content: [{
                   type: 'text/html',
                   value: content
               }]
           })
       });
       return response.json();
   }

2. MAILGUN:
   - Đăng ký tại: https://www.mailgun.com
   - Tương tự SendGrid

3. BACKEND API (Node.js với Nodemailer):
   - Tạo API endpoint: POST /api/send-email
   - Server sẽ gửi email thay vì client
   - An toàn hơn vì API key không lộ ra client

4. FIREBASE CLOUD FUNCTIONS:
   - Sử dụng extension "Trigger Email"
   - Tự động gửi email khi có document mới trong Firestore
*/
