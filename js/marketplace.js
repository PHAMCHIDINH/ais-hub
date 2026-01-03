// ============================================
// MARKETPLACE PAGE - Service Listing & Filtering
// ============================================

// ============================================
// SERVICE DATA
// ============================================
const services = [
    {
        id: 1,
        name: 'ChatGPT Plus',
        type: 'shared',
        icon: '🤖',
        price: 50000,
        duration: '1 tháng',
        rating: 4.8,
        features: [
            'Truy cập GPT-4 không giới hạn',
            'Ưu tiên tốc độ phản hồi',
            'Bảo hành 1 đổi 1',
            'Hỗ trợ 24/7'
        ],
        badges: ['Bán chạy', 'Giao ngay'],
        accountType: 'Tài khoản dùng chung'
    },
    {
        id: 2,
        name: 'Claude Pro',
        type: 'personal',
        icon: '🧠',
        price: 120000,
        duration: '1 tháng',
        rating: 4.9,
        features: [
            'Tài khoản cá nhân riêng',
            'Claude 3 Opus',
            'Không giới hạn tin nhắn',
            'Bảo mật tuyệt đối'
        ],
        badges: ['Tài khoản riêng', 'Premium'],
        accountType: 'Tài khoản cá nhân'
    },
    {
        id: 3,
        name: 'Midjourney Pro',
        type: 'shared',
        icon: '🎨',
        price: 80000,
        duration: '1 tháng',
        rating: 4.7,
        features: [
            'Tạo hình ảnh AI chất lượng cao',
            'Fast mode không giới hạn',
            'Thương mại hóa được',
            'Ưu tiên xử lý'
        ],
        badges: ['Thiết kế', 'Giao ngay'],
        accountType: 'Tài khoản dùng chung'
    },
    {
        id: 4,
        name: 'Custom ChatBot',
        type: 'bot',
        icon: '🚀',
        price: 200000,
        duration: '1 tháng',
        rating: 4.9,
        features: [
            'Bot tùy chỉnh theo nhu cầu',
            'API Key riêng',
            'Dashboard quản lý',
            'Hỗ trợ tích hợp'
        ],
        badges: ['B2B', 'Tùy chỉnh'],
        accountType: 'Dịch vụ Bot tùy chỉnh'
    },
    {
        id: 5,
        name: 'Stable Diffusion API',
        type: 'api',
        icon: '🖼️',
        price: 100000,
        duration: '1 tháng',
        rating: 4.6,
        features: [
            'API Key tạo ảnh AI',
            '1000 credits/tháng',
            'Tốc độ nhanh',
            'Nhiều model khác nhau'
        ],
        badges: ['API', 'Developer'],
        accountType: 'API Key'
    },
    {
        id: 6,
        name: 'Gemini Advanced',
        type: 'shared',
        icon: '💎',
        price: 45000,
        duration: '1 tháng',
        rating: 4.8,
        features: [
            'Google Gemini Ultra',
            'Tích hợp Google Workspace',
            'Phân tích dữ liệu mạnh mẽ',
            'Đa ngôn ngữ'
        ],
        badges: ['Mới', 'Giao ngay'],
        accountType: 'Tài khoản dùng chung'
    }
];

// ============================================
// RENDER SERVICES
// ============================================
function renderServices(servicesToRender = services) {
    const servicesGrid = document.getElementById('servicesGrid');

    if (servicesToRender.length === 0) {
        servicesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.5rem; color: var(--color-text-muted);">
                    Không tìm thấy dịch vụ phù hợp
                </p>
            </div>
        `;
        return;
    }

    servicesGrid.innerHTML = servicesToRender.map(service => `
        <div class="service-card" data-service-id="${service.id}">
            <div class="service-icon">${service.icon}</div>
            
            <div class="service-name">${service.name}</div>
            <div class="service-type">${service.accountType}</div>
            
            <ul class="service-features">
                ${service.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            
            <div class="service-badges">
                ${service.badges.map(badge => `
                    <span class="badge badge-success">${badge}</span>
                `).join('')}
            </div>
            
            <div class="service-footer">
                <div>
                    <div class="service-price">
                        ${AppUtils.formatPrice(service.price)}
                        <small>/${service.duration}</small>
                    </div>
                    <div class="service-rating">
                        ${AppUtils.renderStars(service.rating)}
                        <span style="color: var(--color-text-muted); margin-left: 0.25rem;">
                            ${service.rating}
                        </span>
                    </div>
                </div>
            </div>
            
            <button class="btn btn-primary btn-block mt-md buy-btn" 
                    data-service-id="${service.id}">
                Mua ngay
            </button>
        </div>
    `).join('');

    // Add event listeners to buy buttons
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const serviceId = parseInt(btn.dataset.serviceId);
            handleBuyService(serviceId);
        });
    });
}

// ============================================
// FILTER & SEARCH
// ============================================
function filterServices() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const selectedTypes = Array.from(document.querySelectorAll('input[name="serviceType"]:checked'))
        .map(checkbox => checkbox.value);
    const selectedPriceRange = document.querySelector('input[name="priceRange"]:checked').value;

    let filtered = services;

    // Filter by search query
    if (searchQuery) {
        filtered = filtered.filter(service =>
            service.name.toLowerCase().includes(searchQuery) ||
            service.accountType.toLowerCase().includes(searchQuery)
        );
    }

    // Filter by type
    if (selectedTypes.length > 0) {
        filtered = filtered.filter(service => selectedTypes.includes(service.type));
    }

    // Filter by price range
    if (selectedPriceRange !== 'all') {
        filtered = filtered.filter(service => {
            const price = service.price;
            switch (selectedPriceRange) {
                case 'low': return price < 100000;
                case 'medium': return price >= 100000 && price <= 200000;
                case 'high': return price > 200000;
                default: return true;
            }
        });
    }

    renderServices(filtered);
}

// ============================================
// BUY SERVICE HANDLER
// ============================================
function handleBuyService(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (!service) return;

    // Save service data to session storage
    AppUtils.saveOrderData({
        service: service,
        timestamp: Date.now()
    });

    // Navigate to checkout
    AppUtils.navigateTo('checkout');
}

// ============================================
// INITIALIZE MARKETPLACE
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    // Render initial services
    renderServices();

    // Add search event listener
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterServices);
    }

    // Add filter event listeners
    document.querySelectorAll('input[name="serviceType"]').forEach(checkbox => {
        checkbox.addEventListener('change', filterServices);
    });

    document.querySelectorAll('input[name="priceRange"]').forEach(radio => {
        radio.addEventListener('change', filterServices);
    });
});
