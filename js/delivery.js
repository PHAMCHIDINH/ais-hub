// ============================================
// SUCCESS/DELIVERY PAGE - Account Information Display
// ============================================

// ============================================
// DISPLAY ACCOUNT INFORMATION
// ============================================
function displayAccountInfo() {
    const orderData = AppUtils.getOrderData();

    if (!orderData || !orderData.credentials) {
        // No order data, redirect to marketplace
        AppUtils.navigateTo('marketplace');
        return;
    }

    const credentials = orderData.credentials;
    const accountInfoEl = document.getElementById('accountInfo');
    const orderIdEl = document.getElementById('orderId');
    const instructionsListEl = document.getElementById('instructionsList');

    // Display order ID
    orderIdEl.textContent = orderData.orderId;

    // Display credentials based on type
    let credentialsHtml = '';

    if (credentials.type === 'account') {
        credentialsHtml = `
            <div class="account-field">
                <div class="account-label">Email / Username</div>
                <div class="account-value">
                    <span>${credentials.username}</span>
                    <button class="copy-btn" onclick="copyCredential('${credentials.username}', this)">
                        Sao chép
                    </button>
                </div>
            </div>
            
            <div class="account-field">
                <div class="account-label">Password</div>
                <div class="account-value">
                    <span id="passwordDisplay">••••••••••••</span>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="copy-btn" onclick="togglePassword('${credentials.password}')">
                            Hiện
                        </button>
                        <button class="copy-btn" onclick="copyCredential('${credentials.password}', this)">
                            Sao chép
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="account-field">
                <div class="account-label">Link truy cập</div>
                <div class="account-value">
                    <a href="${credentials.loginUrl}" target="_blank" 
                       style="color: var(--color-purple); text-decoration: none;">
                        ${credentials.loginUrl}
                    </a>
                    <a href="${credentials.loginUrl}" target="_blank" class="copy-btn">
                        Truy cập
                    </a>
                </div>
            </div>
        `;
    } else if (credentials.type === 'api') {
        credentialsHtml = `
            <div class="account-field">
                <div class="account-label">API Key</div>
                <div class="account-value">
                    <span style="font-size: 0.8rem; word-break: break-all;">${credentials.apiKey}</span>
                    <button class="copy-btn" onclick="copyCredential('${credentials.apiKey}', this)">
                        Sao chép
                    </button>
                </div>
            </div>
            
            <div class="account-field">
                <div class="account-label">API Endpoint</div>
                <div class="account-value">
                    <span>${credentials.endpoint}</span>
                    <button class="copy-btn" onclick="copyCredential('${credentials.endpoint}', this)">
                        Sao chép
                    </button>
                </div>
            </div>
            
            <div class="account-field">
                <div class="account-label">Tài liệu API</div>
                <div class="account-value">
                    <a href="${credentials.documentation}" target="_blank" 
                       style="color: var(--color-purple); text-decoration: none;">
                        ${credentials.documentation}
                    </a>
                    <a href="${credentials.documentation}" target="_blank" class="copy-btn">
                        Xem docs
                    </a>
                </div>
            </div>
        `;
    } else if (credentials.type === 'bot') {
        credentialsHtml = `
            <div class="account-field">
                <div class="account-label">Bot ID</div>
                <div class="account-value">
                    <span>${credentials.botId}</span>
                    <button class="copy-btn" onclick="copyCredential('${credentials.botId}', this)">
                        Sao chép
                    </button>
                </div>
            </div>
            
            <div class="account-field">
                <div class="account-label">API Key</div>
                <div class="account-value">
                    <span style="font-size: 0.8rem; word-break: break-all;">${credentials.apiKey}</span>
                    <button class="copy-btn" onclick="copyCredential('${credentials.apiKey}', this)">
                        Sao chép
                    </button>
                </div>
            </div>
            
            <div class="account-field">
                <div class="account-label">Dashboard</div>
                <div class="account-value">
                    <a href="${credentials.dashboardUrl}" target="_blank" 
                       style="color: var(--color-purple); text-decoration: none;">
                        ${credentials.dashboardUrl}
                    </a>
                    <a href="${credentials.dashboardUrl}" target="_blank" class="copy-btn">
                        Mở Dashboard
                    </a>
                </div>
            </div>
        `;
    }

    accountInfoEl.innerHTML = credentialsHtml;

    // Display instructions
    displayInstructions(credentials.instructions);
}

// ============================================
// DISPLAY USAGE INSTRUCTIONS
// ============================================
function displayInstructions(instructions) {
    const instructionsListEl = document.getElementById('instructionsList');

    if (!instructions || instructions.length === 0) {
        instructionsListEl.innerHTML = '<p>Không có hướng dẫn đặc biệt.</p>';
        return;
    }

    instructionsListEl.innerHTML = instructions.map(instruction => `
        <div class="instruction-step">${instruction}</div>
    `).join('');
}

// ============================================
// TOGGLE PASSWORD VISIBILITY
// ============================================
let passwordVisible = false;
function togglePassword(password) {
    const passwordDisplay = document.getElementById('passwordDisplay');
    const btn = event.target;

    if (passwordVisible) {
        passwordDisplay.textContent = '••••••••••••';
        btn.textContent = 'Hiện';
        passwordVisible = false;
    } else {
        passwordDisplay.textContent = password;
        btn.textContent = 'Ẩn';
        passwordVisible = true;
    }
}

// ============================================
// COPY CREDENTIAL
// ============================================
function copyCredential(text, buttonElement) {
    AppUtils.copyToClipboard(text, buttonElement);
}

// ============================================
// INITIALIZE SUCCESS PAGE
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    // Wait a bit to ensure DOM is ready
    setTimeout(() => {
        // Check if we're on success page
        if (window.location.hash.includes('success')) {
            displayAccountInfo();
        }
    }, 100);
});

// Re-display when navigating to success
window.addEventListener('hashchange', () => {
    if (window.location.hash.includes('success')) {
        displayAccountInfo();
    }
});
