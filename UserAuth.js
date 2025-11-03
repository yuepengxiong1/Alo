import {setCurrentUser} from "./DataManagement.js";
import {saveData} from "./DataManagement.js";
import {loadData} from "./DataManagement.js";
import {removeEntry} from "./DataManagement.js";

//Button elements
var loginButton = document.getElementById("login-button");
var signupButton = document.getElementById("signup-button");
var deleteButton = document.getElementById("delete-button");

//Text input fields
var username = document.getElementById("usernameTextField");
var newUser = document.getElementById("signup-username");
var displayName = document.getElementById("display-name");
var birthday = document.getElementById("birthday");
var deleteUsername = document.getElementById("delete-username");

//text
var notifyUserText = document.getElementById("textFieldMessage");
var greeting = document.getElementById("greeting");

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
    console.log("Users, printed from addUser: " + users.toString());
    if (isDuplicate(name) == false) {
        users.push(new User(name, displayName, birthday));
        setCurrentUser(name);
        saveData("DS", displayName);
        saveData("BD", birthday);
        console.log("Current display name: " + loadData("DS"));
        console.log("Current birthday: " + loadData("BD"));
        console.log("Users, printed from addUser: " + users.toString());
    } else {
        alert("Username is already taken, please pick another.");
        notifyUserText.textContent = "Username is already taken, please pick another.";
        console.log("Printed from addUser: User not added.");
    }
};

//Checks if a username is already in the list, plus contingency for if list is empty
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

var signUp = function() {
    addUser(newUser.value, displayName.value, birthday.value);
    fetchUserData(newUser.value);
};

//Sets the current user in local storage and loads their data accordingly
var fetchUserData = function(username) {
    console.log("Current user: " + loadData("DS"));
    window.location.href = "./temp.html";
};

//Removes user from array if their username is in it
//TO-DO: Delete user data too
var deleteUser = function(username) {
    console.log("deleteUser called.");
    var index = getUserIndex(username);
     if (index != -1) {
        var confirmed = window.confirm("Are you sure you want to delete your account?");
        if (confirmed) {
            users.splice(index, 1);
        }
    } else {
        alert("User not found. Try another username.");
    }
    console.log("deleteUser finished.")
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

    if (signupButton != null) {
        signupButton.addEventListener("click", signUp);
    }

    if (loginButton != null) {
        loginButton.addEventListener("click", function() {fetchUserData(username.value);});
    }

    if (deleteButton != null && greeting != null) {
        deleteButton.addEventListener("click", function() {deleteUser(deleteUsername.value);});
        greeting.textContent = "Welcome, " + loadData("DS") + "!"
    }
};