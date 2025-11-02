var loginButton = document.getElementById("login-button");
var signupButton = document.getElementById("signup-button");
var deleteButton = document.getElementById("delete-button");
var greeting = document.getElementById("success");

var username = document.getElementById("login-username");
var newUser = document.getElementById("signup-username");
var displayName = document.getElementById("display-name");
var birthday = document.getElementById("birthday");
var deleteUsername = document.getElementById("delete-username");

var userGreeting = "Welcome, user!";
const users = [];

function User(username, displayName, birthday) {
    this.username = username;
    this.displayName = displayName;
    this.birthday = birthday;
    this.toString = function() {
        return displayName + " (" + username + ")";
    }
}

var signUp = function() {
    console.log(usersToString());
    addUser(newUser.value, displayName.value, birthday.value);
    console.log(usersToString());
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

var fetchUserData = function(username) {
    var index = getUserIndex(username);
    if (index != -1) {
       userGreeting = "Welcome, " + users[index].displayName + "!";
    } else {
        alert("User not found.");
    }
};

var deleteUser = function(username) {
    console.log(usersToString());
    var index = getUserIndex(username);
     if (index != -1) {
        var confirmed = window.confirm("Are you sure you want to delete your account?");
        if (confirmed) {
            users.splice(index, 1);
        }
    } else {
        alert("User not found. Try another username.");
    }
    console.log(usersToString());
};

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

var usersToString = function() {
    var result;
    if (!users.length) {
        result = "List is empty.";
    } else {
        result = "Users: "
        for (var i=0; i<users.length; i++) {
            result += users[i].toString() + " ";
        }
    }
    return result;
};

window.onload = function() {
    if (signupButton != null) {
        signupButton.addEventListener("click", signUp);
    }

    if (loginButton != null) {
        loginButton.addEventListener("click", function() {fetchUserData(username.value);});
    }

    if (deleteButton != null) {
        greeting.textContent = userGreeting;
        deleteButton.addEventListener("click", function() {deleteUser(deleteUsername.value);});
    }
};