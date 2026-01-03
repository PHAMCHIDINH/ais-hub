/**
 * Symbolic Chat Manager
 * Handles the display and interaction of the chat popup
 */
const ChatManager = {
    isInitialized: false,
    popup: null,
    messagesContainer: null,
    input: null,

    init() {
        if (this.isInitialized) return;

        // Create HTML structure
        const chatHtml = `
            <div id="symbolicChat" class="chat-popup">
                <div class="chat-header">
                    <h3 class="chat-title">Hỗ trợ trực tuyến</h3>
                    <button class="chat-close" id="closeChat">&times;</button>
                </div>
                <div class="chat-messages" id="chatMessages">
                    <div class="chat-bubble bot">
                        Xin chào! Bạn cần hỗ trợ gì về đơn hàng này không?
                    </div>
                </div>
                <div class="chat-input-area">
                    <input type="text" id="chatInput" class="chat-input" placeholder="Nhập tin nhắn...">
                    <button class="btn-send" id="sendMessage">Gửi</button>
                </div>
            </div>
        `;

        // Append to body
        const container = document.createElement('div');
        container.innerHTML = chatHtml;
        document.body.appendChild(container.firstElementChild);

        // References
        this.popup = document.getElementById('symbolicChat');
        this.messagesContainer = document.getElementById('chatMessages');
        this.input = document.getElementById('chatInput');

        // Events
        document.getElementById('closeChat').addEventListener('click', () => this.hide());
        document.getElementById('sendMessage').addEventListener('click', () => this.handleSendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSendMessage();
        });

        this.isInitialized = true;
    },

    show() {
        if (!this.isInitialized) this.init();
        this.popup.classList.add('active');
        this.input.focus();
    },

    hide() {
        if (this.popup) {
            this.popup.classList.remove('active');
        }
    },

    handleSendMessage() {
        const text = this.input.value.trim();
        if (!text) return;

        // Add user message
        this.addMessage(text, 'user');
        this.input.value = '';

        // Symbolic bot response
        setTimeout(() => {
            this.addMessage('Cảm ơn bạn đã nhắn tin. Nhân viên hỗ trợ sẽ phản hồi bạn sớm nhất có thể!', 'bot');
        }, 1000);
    },

    addMessage(text, sender) {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        bubble.textContent = text;
        this.messagesContainer.appendChild(bubble);

        // Scroll to bottom
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
};

// Global function to be called from HTML
function openChat() {
    ChatManager.show();
}

// Auto link buttons with class btn-chat
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.btn-chat').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openChat();
        });
    });
});
