var loginButton = document.getElementById("login-button");
var signupButton = document.getElementById("signup-button");
var deleteButton = document.getElementById("delete-button");
var greeting = document.getElementById("success");

var username = document.getElementById("login-username");
var newUser = document.getElementById("signup-username");
var displayName = document.getElementById("display-name");
var birthday = document.getElementById("birthday");
var deleteUsername = document.getElementById("delete-username");

const users = [];

function User(name, displayName, birthday) {
    this.name = name;
    this.displayName = displayName;
    this.birthday = birthday;
}

var signUp = function() {
    addUser(newUser.value, displayName.value, birthday.value);
    fetchUserData(newUser.value);
};

var addUser = function(name, displayName, birthday) {
    if (isDuplicate(name) == false) {
        users.push(new User(name, displayName, birthday));
    } else {
        alert("Username is already taken, please pick another.");
    }
};

var isDuplicate = function(testName) {
    for (var i=0; i<=users.length; i++) {
        if (users[i].username.equals(testName)) {
            return true;
        } else {
            return false;
        }
    }
};

var fetchUserData = function(username) {
    var index = getUserIndex(username);
    if (index != -1) {
        greeting.textContent = "Welcome, " + users[index].displayName + "!";
    } else {
        alert("User not found.");
    }
};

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

var getUserIndex = function(username) {
    var index = -1;
    for (var i=0; i<=users.length; i++) {
        if (users[i].username.equals(username)) {
            index=i;
            break;
        }
    }
    return index;
};

window.onload = function() {
    console.log("Page loaded");
    signupButton.addEventListener("click", signUp);
    loginButton.addEventListener("click", function() {fetchUserData(username.value);});
    deleteButton.addEventListener("click", function() {deleteUser(deleteUsername.value);});
};