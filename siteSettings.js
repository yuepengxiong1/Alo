// dark Mode toggle 
const darkModeToggle = document.getElementById('dark-mode-toggle');
const highContrastToggle = document.getElementById('high-contrast-toggle');
const fontSizeSelect = document.getElementById('font-size-select');
const fontFamilySelect = document.getElementById('font-family-select');
const fontColorSelect = document.getElementById('font-color-select');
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

// check for saved font family preference
const savedFontFamily = localStorage.getItem('fontFamily');
if (savedFontFamily && savedFontFamily !== 'default') {
    htmlElement.setAttribute('data-font-family', savedFontFamily);
    fontFamilySelect.value = savedFontFamily;
} else {
    htmlElement.removeAttribute('data-font-family');
    if (!savedFontFamily) {
        fontFamilySelect.value = 'default';
    }
}

// check for saved font color preference
const savedFontColor = localStorage.getItem('fontColor');
if (savedFontColor && savedFontColor !== 'default') {
    htmlElement.setAttribute('data-font-color', savedFontColor);
    fontColorSelect.value = savedFontColor;
} else {
    htmlElement.removeAttribute('data-font-color');
    if (!savedFontColor) {
        fontColorSelect.value = 'default';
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

// font family selector
fontFamilySelect.addEventListener('change', (event) => {
    const newFontFamily = event.target.value;
    
    if (newFontFamily === 'default') {
        htmlElement.removeAttribute('data-font-family');
        localStorage.setItem('fontFamily', 'default');
    } else {
        htmlElement.setAttribute('data-font-family', newFontFamily);
        localStorage.setItem('fontFamily', newFontFamily);
    }
});

// font color selector
fontColorSelect.addEventListener('change', (event) => {
    const newFontColor = event.target.value;
    
    if (newFontColor === 'default') {
        htmlElement.removeAttribute('data-font-color');
        localStorage.setItem('fontColor', 'default');
    } else {
        htmlElement.setAttribute('data-font-color', newFontColor);
        localStorage.setItem('fontColor', newFontColor);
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
    
    // reset font family to default
    htmlElement.removeAttribute('data-font-family');
    localStorage.setItem('fontFamily', 'default');
    fontFamilySelect.value = 'default';
    
    // reset font color to default
    htmlElement.removeAttribute('data-font-color');
    localStorage.setItem('fontColor', 'default');
    fontColorSelect.value = 'default';
    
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