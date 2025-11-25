// Image upload functionality
const imageUpload = document.getElementById('image-upload');
const imagePreview = document.getElementById('image-preview');
const imagePlaceholder = document.getElementById('image-placeholder');

// profile inputs
const usernameInput = document.querySelector('.input-field[value="Username"]');
const displayNameInput = document.getElementById('display-name');
const dobInput = document.getElementById('dob');
const bioInput = document.getElementById('bio');
const plantScoreInput = document.getElementById('plant-score');

let currentImageData = null;

// save button
const saveBtn = document.getElementById('save-profile-btn');

function loadProfileData() {
    // Get current username
    const currentUser = localStorage.getItem('CurrentUser');
    
    // Load username (read-only)
    if (currentUser) {
        usernameInput.value = currentUser;
    }
    
    // Load other profile data
    const savedDisplayName = loadData('DS');
    const savedDOB = loadData('BD');
    const savedBio = loadData('BI');
    const savedPlantScore = loadData('PS');
    const savedImage = loadData('PF');
    
    if (savedDisplayName) displayNameInput.value = savedDisplayName;
    if (savedDOB) dobInput.value = savedDOB;
    if (savedBio) bioInput.value = savedBio;
    if (savedImage) {
        imagePreview.src = savedImage;
        imagePreview.classList.add('active');
        imagePlaceholder.style.display = 'none';
        currentImageData = savedImage;
    }

    plantScoreInput.value = `Plant Score: ${savedPlantScore || 0}`;
}

// save profile data 
function saveProfileData() {
    // Saves each piece of data separately
    saveData('DS', displayNameInput.value); 
    saveData('BD', dobInput.value);      
    saveData('BI', bioInput.value);
    if (currentImageData) {
        saveData('PF', currentImageData);
    }
    
    // Visual feedback
    saveBtn.textContent = 'Saved!';
    saveBtn.style.backgroundColor = 'var(--accent-green-light)';
    
    setTimeout(() => {
        saveBtn.textContent = 'Save Profile';
        saveBtn.style.backgroundColor = '';
    }, 2000);
}

// Share functionality
function setupShareLinks() {
    const plantScore = loadData('PS') || 0;
    const shareMessage = `Join me on Alo! I'm making a difference for the planet. My plant score: ${plantScore} 🌱`;
    
    // Facebook share link
    const facebookLink = document.querySelector('a[href="https://www.facebook.com"]');
    if (facebookLink) {
        facebookLink.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin)}&quote=${encodeURIComponent(shareMessage)}`;
    }
    
    // X (Twitter) share link
    const xLink = document.querySelector('a[href="https://x.com"]');
    if (xLink) {
        xLink.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMessage)}`;
    }
    
    // Direct Link - copy to clipboard
    const directLink = document.querySelector('.share-text');
    if (directLink) {
        directLink.style.cursor = 'pointer';
        directLink.addEventListener('click', () => {
            navigator.clipboard.writeText(shareMessage).then(() => {
                const originalText = directLink.textContent;
                directLink.textContent = 'Copied!';
                setTimeout(() => {
                    directLink.textContent = originalText;
                }, 2000);
            }).catch(err => {
                alert('Failed to copy message');
            });
        });
    }
}

// image upload handling
imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const size = 150;
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, size, size);
                const compressedImage = canvas.toDataURL('image/jpeg', 0.7);
                
                imagePreview.src = compressedImage;
                imagePreview.classList.add('active');
                imagePlaceholder.style.display = 'none';
                currentImageData = compressedImage;
            };
            img.src = event.target.result;
        };
        
        reader.readAsDataURL(file);
    }
});

// save button click
saveBtn.addEventListener('click', saveProfileData);



// load data when page loads
loadProfileData();

setupShareLinks();