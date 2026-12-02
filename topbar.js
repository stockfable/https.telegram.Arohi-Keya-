(function() {
    // ১. মেইন টপবার কন্টেইনার
    const topBar = document.createElement('div');
    topBar.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: flex-start; /* space-between এর জায়গায় flex-start */
        gap: 20px; /* লেখা এবং বাটনের মাঝে দূরত্ব */
        padding: 12px 16px;
        background-color: #f5f5f5;
        font-family: Arial, sans-serif;
    `;

    // ২. বাম দিকের অংশ (লোগো + Telegram লেখা)
    const leftSection = document.createElement('div');
    leftSection.style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;

    // ==========================================
    // আপনার দেওয়া ছবির লোগো (Telegram Plane)
    // ==========================================
    const logo = document.createElement('div');
    logo.innerHTML = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#2CA5E0"/>
            <path d="M18.829 6.22202C18.775 5.82502 18.339 5.56202 17.956 5.71102L4.98301 10.739C4.62701 10.878 4.63501 11.392 4.99601 11.519L7.94601 12.546L14.598 8.04402C14.819 7.89702 15.055 8.18702 14.866 8.37502L9.47201 13.734L9.21401 17.481C9.18201 17.943 9.75301 18.153 10.023 17.783L12.141 14.917L15.545 17.425C15.912 17.686 16.437 17.491 16.54 17.045L18.829 6.22202Z" fill="white"/>
        </svg>
    `;
    logo.style.display = 'flex';
    logo.style.alignItems = 'center';

    const telegramText = document.createElement('span');
    telegramText.innerText = 'Telegram';
    telegramText.style.cssText = `
        font-size: 22px;
        color: #333;
        font-weight: 600;
    `;

    leftSection.appendChild(logo);
    leftSection.appendChild(telegramText);

    // ==========================================
    // ৩. DOWNLOAD TELEGRAM বাটন
    // ==========================================
    const button = document.createElement('a');
    button.innerText = 'DOWNLOAD TELEGRAM';
    button.href = 'https://telegram.org/apps'; 
    button.target = '_blank'; 
    
    button.style.cssText = `
        background-color: #2CA5E0;
        color: white;
        padding: 8px 18px;
        border-radius: 25px;
        text-decoration: none;
        font-size: 13px;
        font-weight: bold;
        text-transform: uppercase;
        white-space: nowrap; /* লেখা যেন ভেঙে না যায় */
    `;

    // ৪. সবকিছু একসাথে জোড়া লাগানো
    topBar.appendChild(leftSection);
    topBar.appendChild(button);

    // ৫. পেজের একদম উপরে বসানো
    document.body.prepend(topBar);
})();