//LAST UPDATED : 11/1/2025 9:58PM

//Use in login/logoff, for login set the username value to the needed user. For logoff, set it to null (might be able to alternatively leave it empty)
function setCurrentUser(username){
    if(username == null){
        localStore.removeItem("CurrentUser");
    }else{
        localStorage.setItem("CurrentUser", username);
    }
}

//Requires inputs of a two character type, as well as the data to be stored. The data types are as follows: Cx standing for (C)allenge(x) where x is the challenge number, Ax follows a similar pattern standing for (A)ccepted(x), FT = (F)inished (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography
function saveData(type , data){
    let user = localStorage.getItem(CurrentUser);
    if(user != null){
        if(type.charAt(0)=="C"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNan(parseInt(temp))){
                localStorage.setItem(user + ":Challenge" + temp, data);
                localStorage.setItem(user +":HighestAvailable",parseInt(temp));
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
            LocalStorage.setItem(user + ":FinishedTasks", localStorage.getItem(user + ":CompletedTasks") + data);
        }else if(type == "LO"){
            LocalStorage.setItem(user + ":LastOnline", data);
        }else if(type == "PS"){
            LocalStorage.setItem(user + ":PlantScore", data);
        }else if(type == "DS"){
            LocalStorage.setItem(user + ":DisplayName", data);
        }else if(type == "BD"){
            LocalStorage.setItem(user + ":BirthDay", data);
        }else if(type == "BI"){
            LocalStorage.setItem(user + ":BIo", data);
        }else{
            console.log("Error: Invalid Data Type");
        }
    }else{
        console.log("Error: Current User Undefined");
    }
}

//Retrieves the specified data from local storage. As with saveData(), the data types are as follows: The data types are as follows: Cx standing for (C)allenge(x) where x is the challenge number, Ax follows a similar pattern standing for (A)ccepted(x), FT = (F)inished (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography. Additionally, HC and HA are for (H)ighest(C)hallenge and (H)ighest(A)ccepted which are the highest number each are indexed at
function loadData(type){  
    let user = localStorage.getItem(CurrentUser);
    if(user != null){
        if(type.charAt(0)=="C"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNan(parseInt(temp))){
                localStorage.getItem(user + ":Challenge" + temp);
            }else{
                console.log("Error: Invalid Challenge Number");
            }
            
        }else if(type.charAt(0)=="A"){
            let temp = "";
            for(i = 1; i < type.length ; i++){
                temp+=type.charAt(i);
            }
            if(!Number.isNan(parseInt(temp))){
                localStorage.getItem(user + ":Accepted" + temp, data);
            }else{
                console.log("Error: Invalid Challenge Number");
            }
        }else if(type == "CT"){
            LocalStorage.getItem(user + ":CompletedTasks");
        }else if(type == "LO"){
            LocalStorage.getItem(user + ":LastOnline");
        }else if(type == "PS"){
            LocalStorage.getItem(user + ":PlantScore");
        }else if(type == "DS"){
            LocalStorage.getItem(user + ":DisplayName");
        }else if(type == "BD"){
            LocalStorage.getItem(user + ":BirthDay");
        }else if(type == "BI"){
            LocalStorage.getItem(user + ":BIo");
        }else if(type == "HC"){
            localStorage.getItem(user + "HighestAvailable");
        }else if(type == "HA"){
            localStorage.getItem(user + "HighestAccepted");
        }else{
            console.log("Error: Invalid Data Type");
        }
    }else{
        console.log("Error: Current User Undefined");
    }
}

//Removes the designated item from the specified list, lists are (C)hallenges and (A)ccepted, keep in mind that the challenge lists are indexed at 0 as the start
function removeEntry(list , number){
    
}