//Button elements
var loginButton = document.getElementById("login-button");
var signupButton = document.getElementById("signup-button");
var deleteButton = document.getElementById("delete-button");

//Text input fields
var username = document.getElementById("login-username");
var newUser = document.getElementById("signup-username");
var displayName = document.getElementById("display-name");
var birthday = document.getElementById("birthday");
var deleteUsername = document.getElementById("delete-username");

//text
var notifyUserText = document.getElementById("textFieldMessage");

//Array for User objects
const users = [];

//Constructor for the User object
function User(username, displayName, birthday) {
    this.username = username;
    this.displayName = displayName;
    this.birthday = birthday;
    this.toString = function() {
        return displayName + " (" + username + ")";
    };
}

//Adds User object to array
var addUser = function(name, displayName, birthday) {
    if (isDuplicate(name) == false) {
        users.push(new User(name, displayName, birthday));
    } else {
        alert("Username is already taken, please pick another.");
        notifyUserText.textContent = "Username is already taken, please pick another.";
    }
};

//Checks if a username is already in the list, contigency for if list is empty
var isDuplicate = function(testName) {
    if (!users.length) {
        return false;
    } else {
        for (var i=0; i<users.length; i++) {
            if (users[i].username == testName) {
                return true;
            } else {
                return false;
            }
        }
    }
};

//Removes user from array if their username is in it
//TO-DO: Delete user data too
var deleteUser = function(username) {
    var index = getUserIndex(username);
     if (index != -1) {
        var confirmed = window.confirm("Are you sure you want to delete your account?");
        if (confirmed) {
            users.splice(index, 1);
        }
    } else {
        alert("User not found. Try another username.");
    }
};

//Gets the index of a User object in the array by the username
var getUserIndex = function(targetUsername) {
    var index = -1;
    for (var i=0; i<users.length; i++) {
        if (users[i].username == targetUsername) {
            index=i;
            break;
        }
    }
    return index;
};



//Once the page is fully loaded, add event listeners for sign-up, log-in, and user deletion buttons (if they are loaded)
window.onload = function() {
    loginButton = document.getElementById("login-button");
    notifyUserText = document.getElementById("textFieldMessage");
    if (signupButton != null) {
        signupButton.addEventListener("click", function() {addUser(newUser.value, displayName.value, birthday.value);});
    }

    if (loginButton != null) {

        try {
            loginButton.addEventListener("click", function() {fetchUserData(username.value);});
            if(fetchUserData(username.value)){
            notifyUserText.textContent = "hello";
        }else{
            notifyUserText.textContent = "sad";
        }
        } catch (error) {
            notifyUserText.textContent = "not found";
        }

    }

    if (deleteButton != null) {
        deleteButton.addEventListener("click", function() {deleteUser(deleteUsername.value);});
    }
};