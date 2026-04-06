document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('overlay');
    const zoneSelect = document.getElementById('zoneSelect');
    const shippingResult = document.getElementById('shippingResult').querySelector('span');
    const buyButtons = document.querySelectorAll('.buy-btn');

    // --- Side Menu Logic ---
    const toggleMenu = () => {
        sideMenu.classList.toggle('active');
        overlay.classList.toggle('active');
    };

    menuToggle.addEventListener('click', toggleMenu);
    closeMenu.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    const menuLinks = document.querySelectorAll('.side-menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            sideMenu.classList.remove('active');
            overlay.classList.remove('active');
        });
    });

    // --- Shipping Cost Logic ---
    zoneSelect.addEventListener('change', (e) => {
        const selectedOption = e.target.options[e.target.selectedIndex];
        const cost = selectedOption.getAttribute('data-cost');
        
        if (cost !== null) {
            shippingResult.textContent = `$${cost}`;
        } else {
            shippingResult.textContent = `$0`;
        }
    });

    // --- WhatsApp Purchase Logic ---
    const phoneNumber = "529991731168"; // Número actualizado a 9991731168 con prefijo de país 52

    buyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.getAttribute('data-name');
            const selectedZone = zoneSelect.options[zoneSelect.selectedIndex].text;
            const shippingCost = shippingResult.textContent;

            let message = `Hola! Me interesa comprar el producto: *${productName}*.`;
            
            if (zoneSelect.value !== "0") {
                message += `\nMi zona de envío es: *${selectedZone}*.`;
                message += `\nCosto de envío: *${shippingCost}*.`;
            } else {
                message += `\nPor favor, infórmame sobre los costos de envío.`;
            }

            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');
        });
    });
});
