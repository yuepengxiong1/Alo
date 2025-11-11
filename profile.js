// Image upload functionality
const imageUpload = document.getElementById('image-upload');
const imagePreview = document.getElementById('image-preview');
const imagePlaceholder = document.getElementById('image-placeholder');

// profile inputs
const displayNameInput = document.getElementById('display-name');
const dobInput = document.getElementById('dob');
const bioInput = document.getElementById('bio');

// save button
const saveBtn = document.getElementById('save-profile-btn');

// load saved profile data on page load
function loadProfileData() {
    const savedData = localStorage.getItem('profileData');
    
    if (savedData) {
        const profileData = JSON.parse(savedData);
        
        if (profileData.displayName) displayNameInput.value = profileData.displayName;
        if (profileData.dob) dobInput.value = profileData.dob;
        if (profileData.bio) bioInput.value = profileData.bio;
        if (profileData.image) {
            imagePreview.src = profileData.image;
            imagePreview.classList.add('active');
            imagePlaceholder.style.display = 'none';
        }
    }
}

// save profile data (its to localStorage idk if we want to change that)
function saveProfileData() {
    const profileData = {
        displayName: displayNameInput.value,
        dob: dobInput.value,
        bio: bioInput.value,
        image: imagePreview.src
    };
    
    localStorage.setItem('profileData', JSON.stringify(profileData));
    
    // visual feedback
    saveBtn.textContent = 'Saved!';
    saveBtn.style.backgroundColor = 'var(--accent-green-light)';
    
    setTimeout(() => {
        saveBtn.textContent = 'Save Profile';
        saveBtn.style.backgroundColor = '';
    }, 2000);
}

// image upload handling
imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        
        reader.onload = (event) => {
            imagePreview.src = event.target.result;
            imagePreview.classList.add('active');
            imagePlaceholder.style.display = 'none';
        };
        
        reader.readAsDataURL(file);
    }
});

// save button click
saveBtn.addEventListener('click', saveProfileData);

// load data when page loads
loadProfileData();