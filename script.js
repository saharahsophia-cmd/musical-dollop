(function() {
    const PERMANENT_FUND_EUROS = "180.012.789";
    const FUND_NUMERIC = 180012789;
    const LEGAL_OWNER_NAME = "H.NIJBOER";

    const REQUIRED_NAME = "H.nijboer";
    const VALID_PASSCODE = "180012789";

    const loginSection = document.getElementById('loginSection');
    const mainSection = document.getElementById('mainSection');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginErrorDiv = document.getElementById('loginError');
    const fundDisplaySpan = document.getElementById('fundAmountDisplay');
    const legalOwnerSpan = document.getElementById('legalOwnerDisplay');

    if (fundDisplaySpan) fundDisplaySpan.innerText = `€${PERMANENT_FUND_EUROS}`;
    if (legalOwnerSpan) legalOwnerSpan.innerHTML = `👑 LEGAL OWNER: ${LEGAL_OWNER_NAME} 👑`;

    function isAuthorized(name, passcode) {
        const enteredName = name.trim();
        const enteredPass = passcode.trim();
        const nameMatches = enteredName.toLowerCase() === REQUIRED_NAME.toLowerCase();
        const passMatches = enteredPass === VALID_PASSCODE;
        return nameMatches && passMatches;
    }

    function checkSession() {
        const loggedIn = sessionStorage.getItem('imf_private_logged_in');
        const storedName = sessionStorage.getItem('imf_legal_owner');
        if (loggedIn === 'true' && storedName === LEGAL_OWNER_NAME) {
            showMainApp();
        } else {
            showLogin();
        }
    }

    function showLogin() {
        loginSection.classList.remove('hidden');
        mainSection.classList.add('hidden');
        if (loginErrorDiv) loginErrorDiv.innerText = '';
        document.getElementById('loginName').value = '';
        document.getElementById('loginPasscode').value = '';
    }

    function showMainApp() {
        loginSection.classList.add('hidden');
        mainSection.classList.remove('hidden');
        if (fundDisplaySpan) fundDisplaySpan.innerText = `€${PERMANENT_FUND_EUROS}`;
        if (legalOwnerSpan) legalOwnerSpan.innerHTML = `👑 LEGAL OWNER: ${LEGAL_OWNER_NAME} 👑`;
    }

    function handleLogin() {
        const enteredName = document.getElementById('loginName').value;
        const enteredPasscode = document.getElementById('loginPasscode').value;

        if (!enteredName || !enteredPasscode) {
            loginErrorDiv.innerText = 'Please enter both legal name and passcode.';
            return;
        }

        if (isAuthorized(enteredName, enteredPasscode)) {
            sessionStorage.setItem('imf_private_logged_in', 'true');
            sessionStorage.setItem('imf_legal_owner', LEGAL_OWNER_NAME);
            showMainApp();
            loginErrorDiv.innerText = '';
        } else {
            if (enteredName.toLowerCase() !== REQUIRED_NAME.toLowerCase()) {
                loginErrorDiv.innerText = 'Access denied. Legal name does not match the registered owner.';
            } else {
                loginErrorDiv.innerText = 'Access denied. Incorrect passcode.';
            }
            sessionStorage.removeItem('imf_private_logged_in');
            sessionStorage.removeItem('imf_legal_owner');
        }
    }

    function handleLogout() {
        sessionStorage.removeItem('imf_private_logged_in');
        sessionStorage.removeItem('imf_legal_owner');
        showLogin();
    }

    setInterval(() => {
        if (fundDisplaySpan && fundDisplaySpan.innerText !== `€${PERMANENT_FUND_EUROS}`) {
            fundDisplaySpan.innerText = `€${PERMANENT_FUND_EUROS}`;
        }
        if (legalOwnerSpan && !legalOwnerSpan.innerText.includes(LEGAL_OWNER_NAME)) {
            legalOwnerSpan.innerHTML = `👑 LEGAL OWNER: ${LEGAL_OWNER_NAME} 👑`;
        }
    }, 500);

    if (typeof window.withdrawFunds !== 'undefined') delete window.withdrawFunds;
    if (typeof window.transferOut !== 'undefined') delete window.transferOut;
    if (typeof window.removeOwner !== 'undefined') delete window.removeOwner;

    loginBtn.addEventListener('click', handleLogin);
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);

    const passInput = document.getElementById('loginPasscode');
    if (passInput) {
        passInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleLogin();
        });
    }

    checkSession();
    Object.freeze({ PERMANENT_FUND_EUROS, FUND_NUMERIC, LEGAL_OWNER_NAME });
})();
