//LAST UPDATED : 11/1/2025 9:58PM

//Use in login/logoff, for login set the username value to the needed user. For logoff, set it to null (might be able to alternatively leave it empty)
export function setCurrentUser(username){
    if(username == null){
        localStorage.removeItem("CurrentUser");
    }else{
        localStorage.setItem("CurrentUser", username);
    }
}

//Requires inputs of a two character type, as well as the data to be stored. The data types are as follows: Cx standing for (C)allenge(x) where x is the challenge number, Ax follows a similar pattern standing for (A)ccepted(x), FT = (F)inished (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography
export function saveData(type , data){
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
export function loadData(type){  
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
    setCurrentUser(null);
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
}