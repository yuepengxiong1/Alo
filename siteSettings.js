// dark Mode toggle 
const darkModeToggle = document.getElementById('dark-mode-toggle');
const highContrastToggle = document.getElementById('high-contrast-toggle');
const fontSizeSelect = document.getElementById('font-size-select');
const htmlElement = document.documentElement;
const deleteUserBtn = document.getElementById('delete-user-btn');


// check for saved dark mode preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    darkModeToggle.classList.add('active');
} else if (savedTheme === 'light' || savedTheme === null) {
    htmlElement.removeAttribute('data-theme');
}

// Check for saved high contrast preference
const savedContrast = localStorage.getItem('highContrast');
if (savedContrast === 'true') {
    htmlElement.setAttribute('data-contrast', 'high');
    highContrastToggle.classList.add('active');
} else if (savedContrast === 'false' || savedContrast === null) {
    htmlElement.removeAttribute('data-contrast');
}

// check for saved font size preference
const savedFontSize = localStorage.getItem('fontSize');
if (savedFontSize && savedFontSize !== 'medium') {
    // apply the size if it's small or large
    htmlElement.setAttribute('data-font-size', savedFontSize);
    fontSizeSelect.value = savedFontSize; // dropdown to saved value
} else {
    // If medium or null, treats it as default/no preference
    htmlElement.removeAttribute('data-font-size');
    // shows medium as selected if nothing is saved
    if (!savedFontSize) {
        fontSizeSelect.value = 'medium';
    }
}


// --- event listeners ---

// toggle dark mode
darkModeToggle.addEventListener('click', () => {
    darkModeToggle.classList.toggle('active');
    
    if (darkModeToggle.classList.contains('active')) {
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        htmlElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    }
});

// toggle high contrast
highContrastToggle.addEventListener('click', () => {
    highContrastToggle.classList.toggle('active');
    
    if (highContrastToggle.classList.contains('active')) {
        htmlElement.setAttribute('data-contrast', 'high');
        localStorage.setItem('highContrast', 'true');
    } else {
        htmlElement.removeAttribute('data-contrast');
        localStorage.setItem('highContrast', 'false');
    }
});

// font size selector
fontSizeSelect.addEventListener('change', (event) => {
    const newFontSize = event.target.value;
    
    if (newFontSize === 'medium') {
        // If medium is selected, remove the attribute and save mmedium
        htmlElement.removeAttribute('data-font-size');
        localStorage.setItem('fontSize', 'medium');
    } else {
        // If mall or large is selected, apply the attribute and save
        htmlElement.setAttribute('data-font-size', newFontSize);
        localStorage.setItem('fontSize', newFontSize);
    }
});

// reset to default Button
const resetBtn = document.getElementById('reset-btn');

resetBtn.addEventListener('click', () => {
    // turn off dark mode
    htmlElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    darkModeToggle.classList.remove('active');
    
    // turn off high contrast
    htmlElement.removeAttribute('data-contrast');
    localStorage.setItem('highContrast', 'false');
    highContrastToggle.classList.remove('active');
    
    // reset font size to medium
    htmlElement.removeAttribute('data-font-size');
    localStorage.setItem('fontSize', 'medium');
    fontSizeSelect.value = 'medium';
    
    // visual feedback
    resetBtn.textContent = 'Reset!';
    resetBtn.style.backgroundColor = 'var(--accent-green)';
    resetBtn.style.color = 'white';
    
    setTimeout(() => {
        resetBtn.textContent = 'Reset to Default';
        resetBtn.style.backgroundColor = '';
        resetBtn.style.color = '';
    }, 2000);
});

var toDeleteUser = function() {
    var confirmed = window.confirm("Are you sure you want to delete your account?");
    if (confirmed) {
        console.log("Confirmed! Redirecting now...");
        window.location.href = "./login.html";
    }
};


if (deleteUserBtn) {
    deleteUserBtn.addEventListener('click', toDeleteUser);
}