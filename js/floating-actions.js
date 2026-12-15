(function () {
    "use strict";

    const actions = document.createElement("div");
    actions.className = "vanille-floating-actions";
    actions.setAttribute("aria-label", "Liên hệ VANILLE");

    actions.innerHTML = `
        <a class="floating-action floating-phone" href="tel:0937361092" aria-label="Gọi VANILLE">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.6 2.9 9.2 2c.7-.2 1.4.1 1.7.8l1.2 2.8c.3.6.1 1.3-.4 1.7L10 8.7a14.3 14.3 0 0 0 5.3 5.3l1.4-1.7c.4-.5 1.1-.7 1.7-.4l2.8 1.2c.7.3 1 1 .8 1.7l-.9 2.6c-.2.7-.9 1.1-1.6 1.1A14.6 14.6 0 0 1 5.5 4.5c0-.7.4-1.4 1.1-1.6Z"/>
            </svg>
        </a>
        <a class="floating-action floating-zalo" href="https://zalo.me/0937361092" target="_blank" rel="noopener" aria-label="Nhắn Zalo">
            <span>Zalo</span>
        </a>
        <a class="floating-action floating-messenger" href="https://m.me/vanille.patisserie" target="_blank" rel="noopener" aria-label="Nhắn Messenger">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.4 3.7 7.1.3.2.5.6.5 1v2.1l2.2-1.2c.3-.2.7-.2 1.1-.1.8.2 1.7.3 2.5.3 5.5 0 10-4.1 10-9.2S17.5 2 12 2Zm1 12.4-2.6-2.8-5 2.8 5.5-5.8 2.6 2.8 5-2.8-5.5 5.8Z"/>
            </svg>
        </a>
        <button class="floating-action floating-top" type="button" aria-label="Lên đầu trang">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5.5 15 6.5-6.5L18.5 15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>
    `;

    document.body.appendChild(actions);

    const topButton = actions.querySelector(".floating-top");

    function updateTopButton() {
        topButton.classList.toggle("visible", window.scrollY > 300);
    }

    topButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", updateTopButton, { passive: true });
    updateTopButton();
})();
