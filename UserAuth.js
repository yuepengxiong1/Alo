<<<<<<< Updated upstream
import "./DataMangement.js";
=======
//------------------------DATA MANAGEMENT-----------------//

//LAST UPDATED : 11/1/2025 9:58PM

//Use in login/logoff, for login set the username value to the needed user. For logoff, set it to null (might be able to alternatively leave it empty)
function setCurrentUser(username){
    if(username == null){
        localStorage.removeItem("CurrentUser");
    }else{
        localStorage.setItem("CurrentUser", username);
    }
}

//Requires inputs of a two character type, as well as the data to be stored. The data types are as follows: Cx standing for (C)allenge(x) where x is the challenge number, Ax follows a similar pattern standing for (A)ccepted(x), FT = (F)inished (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography
function saveData(type, data){
    let user = localStorage.getItem("CurrentUser");
    if(user != null){
        if(type.charAt(0)=="C"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNan(parseInt(temp))){
                localStorage.setItem(user + ":Challenge" + temp, data);
                localStorage.setItem(user +":HighestChallenge",parseInt(temp));
            }else{
                console.log("Error: Invalid Challenge Number");
            }
            
        }else if(type.charAt(0)=="A"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNan(parseInt(temp))){
                localStorage.setItem(user + ":Accepted" + temp, data);
                localStorage.setItem(user + ":HighestAccepted", parseInt(temp));
            }else{
                console.log("Error: Invalid Challenge Number");
            }
        }else if(type == "FT"){
            localStorage.setItem(user + ":FinishedTasks", localStorage.getItem(user + ":CompletedTasks") + data);
        }else if(type == "LO"){
            localStorage.setItem(user + ":LastOnline", data);
        }else if(type == "PS"){
            localStorage.setItem(user + ":PlantScore", data);
        }else if(type == "DS"){
            localStorage.setItem(user + ":DisplayName", data);
        }else if(type == "BD"){
            localStorage.setItem(user + ":BirthDay", data);
        }else if(type == "BI"){
            localStorage.setItem(user + ":BIo", data);
        }else{
            console.log("Error: Invalid Data Type");
        }
    }else{
        console.log("Error: Current User Undefined");
    }
}

//Retrieves the specified data from local storage. As with saveData(), the data types are as follows: The data types are as follows: Cx standing for (C)allenge(x) where x is the challenge number, Ax follows a similar pattern standing for (A)ccepted(x), FT = (F)inished (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography. Additionally, HC and HA are for (H)ighest(C)hallenge and (H)ighest(A)ccepted which are the highest number each are indexed at
function loadData(type){  
    let user = localStorage.getItem("CurrentUser");
    if(user != null){
        if(type.charAt(0)=="C"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNan(parseInt(temp))){
                return(localStorage.getItem(user + ":Challenge" + temp));
            }else{
                console.log("Error: Invalid Challenge Number");
            }
            
        }else if(type.charAt(0)=="A"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNan(parseInt(temp))){
                return(localStorage.getItem(user + ":Accepted" + temp, data));
            }else{
                (console.log("Error: Invalid Challenge Number"));
            }
        }else if(type == "CT"){
            return(localStorage.getItem(user + ":CompletedTasks"));
        }else if(type == "LO"){
            return(localStorage.getItem(user + ":LastOnline"));
        }else if(type == "PS"){
            return(localStorage.getItem(user + ":PlantScore"));
        }else if(type == "DS"){
            return(localStorage.getItem(user + ":DisplayName"));
        }else if(type == "BD"){
            return(localStorage.getItem(user + ":BirthDay"));
        }else if(type == "BI"){
            return(localStorage.getItem(user + ":BIo"));
        }else if(type == "HC"){
            return(localStorage.getItem(user + "HighestChallenge"));
        }else if(type == "HA"){
            return(localStorage.getItem(user + "HighestAccepted"));
        }else{
            console.log("Error: Invalid Data Type");
        }
    }else{
        console.log("Error: Current User Undefined");
    }
}

//Removes the designated item from the specified list, lists are (C)hallenges and (A)ccepted, keep in mind that the challenge lists are indexed at 1 as the start
function removeEntry(list , number){
    if(list != 'C' && list != 'A'){
        console.log("Error: Invalid List Selected");
    }else{
        let listType = "placehold";
        if(list == 'C'){
            listType="Challenge";
        }else{
            listType="Accepted";
        }
        
        localStorage.removeItem(localStorage.getItem("CurrentUser") + ":" + listType + number);
        for(var i = number+1; i <localStorage.getItem(user + "Highest" + listType) ; i++){
            localStorage.setItem(user + ":" + listType + (i-1), localStorage.getItem(user + ":" + listType + i));
        }
        localStorage.removeItem(localStorage.getItem("CurrentUser" + ":" + listType + localStorage.getItem(user + "Highest" + listType)));
        localStorage.setItem(user + "Highest" + listType, localStorage.getItem(user + "Highest" + listType) - 1);
    }
}

function deleteUser(){
    let user = localStorage.getItem("CurrentUser");
    localStorage.removeItem(user + ":CompletedTasks");
    localStorage.removeItem(user + ":LastOnline");
    localStorage.removeItem(user + ":PlantScore");
    localStorage.removeItem(user + ":DisplayName");
    localStorage.removeItem(user + ":BirthDay");
    localStorage.removeItem(user + ":BIo");
    for(i=0 ; i<localStorage.getItem("HighestChallenge") ; i++){
        localStorage.removeItem(user + ":Challenge" + temp);
    }
    for(i=0 ; i<localStorage.getItem("HighestAccepted") ; i++){
        localStorage.removeItem(user + ":Accepted" + temp);
    }
    localStorage.removeItem(user + "HighestChallenge");
    localStorage.removeItem(user + "HighestAccepted");
    setCurrentUser(null);
}

//---------------------USER AUTH STARTS HERE-----------------------//
>>>>>>> Stashed changes

//Button elements
var loginButton = document.getElementById("login-button");
var signupButton = document.getElementById("signup-button");
var logoutButton = document.getElementById("logout-button");
var deleteButton = document.getElementById("delete-button");

//Text input fields
var username = document.getElementById("usernameTextField");
var newUser = document.getElementById("signup-username");
var displayName = document.getElementById("display-name");
var birthday = document.getElementById("birthday");
var deleteUsername = document.getElementById("delete-username");

//Miscellaneous
var greeting = document.getElementById("greeting");
var duplicate = false;

//Combined function to be called on button press
var signUp = function() {
    duplicate = false;
    addUser(newUser.value, displayName.value, birthday.value);
    if (duplicate == false) {
        fetchUserData(newUser.value);
    }
};

//Saves user data from text entries
var addUser = function(name, displayName, birthday) {
    setCurrentUser(name);
    if (loadData("DS") == undefined) {
        saveData("DS", displayName);
        saveData("BD", birthday);
    } else {
        duplicate = true;
        alert("Username is already taken, please pick another.");
    }
};

//Sets the current user in local storage and loads their data accordingly
var fetchUserData = function(username) {
    setCurrentUser(username);
    if (loadData("DS") != null) {
        window.location.href = "./main.html";
    } else {
        setCurrentUser(null);
        alert("User does not exist. Sign up or try a different username.");
    }
};

<<<<<<< Updated upstream
//Sets the current user in local storage and loads their data accordingly
var fetchUserData = function() {
    setCurrentUser(username.value);
    loadData("DS");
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
=======
//Logs user out
var logOut = function() {
    setCurrentUser(null);
    window.location.href = "./login.html";
};

//Removes user from local storage if they exist
var toDeleteUser = function() {
    var confirmed = window.confirm("Are you sure you want to delete your account?");
    if (confirmed) {
        deleteUser();
        window.location.href = "./login.html";
    }
};

//Once a page is fully loaded, add event listeners for sign-up, log-in, and user deletion buttons if they are loaded on the page in question
window.onload = function() {    
>>>>>>> Stashed changes
    if (signupButton != null) {
        signupButton.addEventListener("click", signUp);
    }

    if (loginButton != null) {
<<<<<<< Updated upstream
        loginButton.addEventListener("click", fetchUserData);
=======
        loginButton.addEventListener("click", function() {fetchUserData(username.value);});
>>>>>>> Stashed changes
    }

    if (logoutButton != null) {
        logoutButton.addEventListener("click", logOut);
    }

    if (deleteButton != null && greeting != null) {
        deleteButton.addEventListener("click", function() {toDeleteUser(deleteUsername.value);});
        greeting.textContent = "Welcome, " + loadData("DS") + "!";
    }
};