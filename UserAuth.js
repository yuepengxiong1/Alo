//------------------------DATA MANAGEMENT-----------------//

//LAST UPDATED : 11/1/2025 9:58PM

//Use in login/logoff, for login set the username value to the needed user. For logoff, set it to null (might be able to alternatively leave it empty)
function setCurrentUser(username){
    if(username == null){
        localStorage.removeItem("CurrentUser");
    }else{
        localStorage.setItem("CurrentUser", username);
        localStorage.setItem(username, true);
    }
}


//Requires inputs of a two character type, as well as the data to be stored. The data types are as follows: Cx standing for (C)allenge(x) where x is the challenge number, Ax follows a similar pattern standing for (A)ccepted(x), CT = (C)ompleted (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, LV = (L)e(V)el, TP = (T)otal (P)oints, PN = (P)oints (N)eeded, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography, C2T = (CO2) (T)oday, C2W = (CO2) (W)eek, C2L = (CO2) (L)ast Week
function saveData(type, data){
    let user = localStorage.getItem("CurrentUser");
    if(user != null){
        if(type.charAt(0)=="C"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNaN(parseInt(temp))){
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
            if(!Number.isNaN(parseInt(temp))){
                localStorage.setItem(user + ":Accepted" + temp, data);
                localStorage.setItem(user + ":HighestAccepted", parseInt(temp));
            }else{
                console.log("Error: Invalid Challenge Number");
            }
        }else if(type == "CT"){
            localStorage.setItem(user + ":CompletedTasks", data);
        }else if(type == "LO"){
            localStorage.setItem(user + ":LastOnline", data);
        }else if(type == "PS"){
            localStorage.setItem(user + ":PlantScore", data);
        }else if(type == "LV"){
            localStorage.setItem(user + ":Level", data);
        }else if(type == "TP"){
            localStorage.setItem(user + ":TotalPoints", data);
        }else if(type == "PN"){
            localStorage.setItem(user + ":PointsNeeded", data);
        }else if(type == "C2T"){
            localStorage.setItem(user + ":CO2Today", data);
        }else if(type == "C2W"){
            localStorage.setItem(user + ":CO2Week", data);
        }else if(type == "C2L"){
            localStorage.setItem(user + ":CO2LastWeek", data);
        }else if(type == "DS"){
            localStorage.setItem(user + ":DisplayName", data);
        }else if(type == "BD"){
            localStorage.setItem(user + ":BirthDay", data);
        }else if(type == "BI"){
            localStorage.setItem(user + ":BIo", data);
        }else if(type == "PF"){
            localStorage.setItem(user + ":ProfilePic", data);
        }else{
        console.log("Error: Invalid Data Type");
        }
    }else{
        console.log("Error: Current User Undefined");
    }
}

//Retrieves the specified data from local storage. As with saveData(), the data types are as follows: The data types are as follows: Cx standing for (C)allenge(x) where x is the challenge number, Ax follows a similar pattern standing for (A)ccepted(x), CT = (C)ompleted (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, LV = (L)e(V)el, TP = (T)otal (P)oints, PN = (P)oints (N)eeded, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography, C2T = (CO2) (T)oday, C2W = (CO2) (W)eek, C2L = (CO2) (L)ast Week. Additionally, HC and HA are for (H)ighest(C)hallenge and (H)ighest(A)ccepted which are the highest number each are indexed at
function loadData(type){  
    let user = localStorage.getItem("CurrentUser");
    if(user != null){
        if(type.charAt(0)=="C"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNaN(parseInt(temp))){
                return(localStorage.getItem(user + ":Challenge" + temp));
            }else{
                console.log("Error: Invalid Challenge Number");
            }
            
        }else if(type.charAt(0)=="A"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNaN(parseInt(temp))){
                return(localStorage.getItem(user + ":Accepted" + temp));
            }else{
                (console.log("Error: Invalid Challenge Number"));
            }
        }else if(type == "CT"){
            return(localStorage.getItem(user + ":CompletedTasks"));
        }else if(type == "LO"){
            return(localStorage.getItem(user + ":LastOnline"));
        }else if(type == "PS"){
            return(localStorage.getItem(user + ":PlantScore"));
        }else if(type == "LV"){
            return(localStorage.getItem(user + ":Level"));
        }else if(type == "TP"){
            return(localStorage.getItem(user + ":TotalPoints"));
        }else if(type == "PN"){
            return(localStorage.getItem(user + ":PointsNeeded"));
        }else if(type == "C2T"){
            return(localStorage.getItem(user + ":CO2Today"));
        }else if(type == "C2W"){
            return(localStorage.getItem(user + ":CO2Week"));
        }else if(type == "C2L"){
            return(localStorage.getItem(user + ":CO2LastWeek"));
        }else if(type == "DS"){
            return(localStorage.getItem(user + ":DisplayName"));
        }else if(type == "BD"){
            return(localStorage.getItem(user + ":BirthDay"));
        }else if(type == "BI"){
            return(localStorage.getItem(user + ":BIo"));
        }else if(type == "PF"){
            return(localStorage.getItem(user + ":ProfilePic"));
        }else if(type == "HC"){
            return(localStorage.getItem(user + ":HighestChallenge"));
        }else if(type == "HA"){
            return(localStorage.getItem(user + ":HighestAccepted"));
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
        let user = localStorage.getItem("CurrentUser");
        let listType = "placehold";
        if(list == 'C'){
            listType="Challenge";
        }else{
            listType="Accepted";
        }
        
        localStorage.removeItem(user + ":" + listType + number);
        for(var i = number+1; i < localStorage.getItem(user + ":Highest" + listType) ; i++){
            localStorage.setItem(user + ":" + listType + (i-1), localStorage.getItem(user + ":" + listType + i));
        }
        localStorage.removeItem(user + ":" + listType + localStorage.getItem(user + ":Highest" + listType));
        localStorage.setItem(user + ":Highest" + listType, localStorage.getItem(user + ":Highest" + listType) - 1);
    }
}

//Clears session-specific data when logging out (does not delete user account, just clears CurrentUser)
function clearSessionData(){
    localStorage.removeItem("CurrentUser");
}

function deleteUser(){
    let user = localStorage.getItem("CurrentUser");
    localStorage.removeItem(user + ":CompletedTasks");
    localStorage.removeItem(user + ":LastOnline");
    localStorage.removeItem(user + ":PlantScore");
    localStorage.removeItem(user + ":Level");
    localStorage.removeItem(user + ":TotalPoints");
    localStorage.removeItem(user + ":PointsNeeded");
    localStorage.removeItem(user + ":CO2Today");
    localStorage.removeItem(user + ":CO2Week");
    localStorage.removeItem(user + ":CO2LastWeek");
    localStorage.removeItem(user + ":DisplayName");
    localStorage.removeItem(user + ":BirthDay");
    localStorage.removeItem(user + ":BIo");
    localStorage.removeItem(user + ":ProfilePic");
    let highestChallenge = localStorage.getItem(user + ":HighestChallenge");
    for(i=1 ; i<=highestChallenge ; i++){
        localStorage.removeItem(user + ":Challenge" + i);
    }
    let highestAccepted = localStorage.getItem(user + ":HighestAccepted");
    for(i=1 ; i<=highestAccepted ; i++){
        localStorage.removeItem(user + ":Accepted" + i);
    }
    localStorage.removeItem(user + ":HighestChallenge");
    localStorage.removeItem(user + ":HighestAccepted");
    localStorage.removeItem(user);
    setCurrentUser(null);
}

//returns true if the user exists, false otherwise. <Note: this function is case sensitive, so abc123 != ABC123>
function checkUser(checkName){
    if(localStorage.getItem(checkName) == true){
        return(true);
    }else if(localStorage.getItem(checkName) != null){
        console.log("Warning: Potential Issue With Data Storage; Proceed With Caution");
        return(true);
    }else{
        return(false);
    }
}

//Returns an array of all registered usernames in the system
function getAllUsers(){
    const users = [];
    const systemKeys = ['CurrentUser', 'theme', 'highContrast', 'fontSize', 'fontFamily', 'fontColor'];
    
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        
        // Check if this is a user key (format: "username" = "true")
        if (key && localStorage.getItem(key) === 'true') {
            // Skip system keys
            if (!systemKeys.includes(key)) {
                users.push(key);
            }
        }
    }
    
    return users;
}

//Outputs the current user's data as a string to be saved externally <Note: bad things may happen if attempting to run without an active user> 
function exportCurrentUser(){
    let dataString = "";
    let user = localStorage.getItem("CurrentUser");
    let highestChallenge = localStorage.getItem(user + ":HighestChallenge");
    let highestAccepted = localStorage.getItem(user + ":HighestAccepted");
    
    dataString = user + "|" + highestChallenge + "|";
    
    for( i = 1; i <= highestChallenge; i++){
        let temp = localStorage.getItem(user + ":Challenge" + i);
        dataString += (temp + "|");
    }
    
    dataString += (highestAccepted + "|");
    
    for( i = 1; i <= highestAccepted; i++){
        let temp = localStorage.getItem(user + ":Accepted" + i);
        dataString += (temp + "|");
    }
    
    let lastOnline = localStorage.getItem(user + ":LastOnline");
    let plantScore = localStorage.getItem(user + ":PlantScore");
    let level = localStorage.getItem(user + ":Level");
    let totalPoints = localStorage.getItem(user + ":TotalPoints");
    let pointsNeeded = localStorage.getItem(user + ":PointsNeeded");
    let co2Today = localStorage.getItem(user + ":CO2Today");
    let co2Week = localStorage.getItem(user + ":CO2Week");
    let co2LastWeek = localStorage.getItem(user + ":CO2LastWeek");
    let displayName = localStorage.getItem(user + ":DisplayName");
    let birthDay = localStorage.getItem(user + ":BirthDay");
    let bio = localStorage.getItem(user + ":BIo");
    let profilePic = localStorage.getItem(user + ":ProfilePic");
    
    dataString += (lastOnline + "|" + plantScore + "|" + level + "|" + totalPoints + "|" + pointsNeeded + "|" + co2Today + "|" + co2Week + "|" + co2LastWeek + "|" + displayName + "|" + birthDay + "|" + bio + "|" + profilePic + "|");
    
    return(dataString);
}

//Creates or overwrites user data based on the inputted string <Note: a warning to the user is recommended about the potential of overwritten data>
function importUser(dataString){
    let username = "";
    let highestChallenge = "";
    let highestAvailable = "";
    let lastOnline = "";
    let plantScore = "";
    let level = "";
    let totalPoints = "";
    let pointsNeeded = "";
    let co2Today = "";
    let co2Week = "";
    let co2LastWeek = "";
    let displayName = "";
    let birthDay = "";
    let bio = "";
    let profilePic = "";
    
    let index = 0;
    
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        username += dataString.charAt(index);
        index++;
    }
    
    localStorage.setItem(username, true);
    localStorage.setItem("CurrentUser", username);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        highestAvailable += dataString.charAt(index);
        index++;
    }
    index++;
    
    
    if(highestAvailable == "null"){
        highestAvailable = 0;
    }
    
    localStorage.setItem(username + ":HighestChallenge", highestAvailable);
    
    for( i = 1; i <= parseInt(highestAvailable, 10); i++ ){
        let temp = "";
        while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
            temp += dataString.charAt(index);
            index++;
        }
        index++;
        localStorage.setItem(username + ":Challenge" + i, temp);
    }
    
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        highestChallenge += dataString.charAt(index);
        index++;
    }
    
    if(highestChallenge == "null"){
        highestChallenge = 0;
    }
    
    index++;
    localStorage.setItem(username + ":HighestAccepted", highestChallenge);
    for( i = 1; i <= parseInt(highestChallenge, 10); i++ ){
        let temp = "";
        while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
            temp += dataString.charAt(index);
            index++;
        }
        index++;
        localStorage.setItem(username + ":Accepted" + i, temp);
    }
    
    
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        lastOnline += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":LastOnline", lastOnline);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        plantScore += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":PlantScore", plantScore);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        level += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":Level", level);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        totalPoints += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":TotalPoints", totalPoints);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        pointsNeeded += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":PointsNeeded", pointsNeeded);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        co2Today += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":CO2Today", co2Today);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        co2Week += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":CO2Week", co2Week);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        co2LastWeek += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":CO2LastWeek", co2LastWeek);
    index++;
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        displayName += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":DisplayName", displayName);
    index++;
    
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        birthDay += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":BirthDay", birthDay);
    index++;
    
    
    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
        bio += dataString.charAt(index);
        index++;
    }
    localStorage.setItem(username + ":BIo", bio);
    index++;

    while(dataString.charAt(index) != '|' && dataString.charAt(index) != ""){
    profilePic += dataString.charAt(index);
    index++;
    }
    localStorage.setItem(username + ":ProfilePic", profilePic);
    
}

//---------------------USER AUTH STARTS HERE-----------------------//

//Button elements
var loginButton = document.getElementById("login-button");
var signupButton = document.getElementById("signup-button");
var logoutButton = document.getElementById("logout-button");
var deleteButton = document.getElementById("delete-button");
var importButton = document.getElementById("import-button");
var exportButton = document.getElementById("export-button");

//Text input fields
var username = document.getElementById("usernameTextField");
var newUser = document.getElementById("signup-username");
var displayName = document.getElementById("display-name");
var birthday = document.getElementById("birthday");

//Miscellaneous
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

//Logs user out
var logOut = function() {
    setCurrentUser(null);
    window.location.href = "./login.html";
};

//Removes user from local storage if they exist
var deleteCurrentUser = function() {
    var confirmed = window.confirm("Are you sure you want to delete your account?");
    if (confirmed) {
        deleteUser();
        window.location.href = "./login.html";
    }
};

var importPopup = function(){
    let importData = window.prompt("Please enter a valid user data string:", "");
    if(importData != null){
        importUser(importData);
        window.location.href = "./main.html";
    }
};

var exportPopup = function(){
    const exportString = exportCurrentUser();
    navigator.clipboard.writeText(exportString).then(() => {
        window.alert("Export data copied to clipboard!");
    }).catch(err => {
        window.alert("Failed to copy. Here's your data:\n" + exportString);
    });
};

//Once a page is fully loaded, add event listeners for sign-up, log-in, and user deletion buttons if they are loaded on the page in question
window.onload = function() {
    if (signupButton != null) {
        signupButton.addEventListener("click", signUp);
    }

    if (loginButton != null) {
        loginButton.addEventListener("click", function() {fetchUserData(username.value);});
    }

    if (logoutButton != null) {
        logoutButton.addEventListener("click", logOut);
    }

    if (deleteButton != null) {
        deleteButton.addEventListener("click", deleteCurrentUser);
    }
    
    if (importButton != null){
        importButton.addEventListener("click", importPopup);
    }
    if (exportButton != null){
        exportButton.addEventListener("click", exportPopup);
    }
};