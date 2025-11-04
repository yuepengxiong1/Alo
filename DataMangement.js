//Use in login/logoff, for login set the username value to the needed user. For logoff, set it to null (might be able to alternatively leave it empty)
function setCurrentUser(username){
    if(username == null){
        localStore.removeItem("CurrentUser");
    }else{
        localStorage.setItem("CurrentUser", username);
    }
}

//Requires inputs of a two character type, as well as the data to be stored. The data types are as follows: C1 = (C)hallenge (1), C2 = (C)hallenge (2), C3 = (C)hallenge (3), C4 = (C)hallenge (4), A1-A4 follow the same pattern standing for (A)ccepted (x), CT = (C)ompleted (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography
function saveData(type , data){
    let user = localStorage.getItem(CurrentUser);
    if(user != null){
        if(type=="C1"){
            localStorage.setItem(user + ":Challenge1", data);
        }else if (type=="C2"){
            LocalStorage.setItem(user + ":Challenge2", data);
        }else if (type=="C3"){
            LocalStorage.setItem(user + ":Challenge3", data);
        }else if(type == "C4"){
            LocalStorage.setItem(user + ":Challenge4", data);
        }else if(type== "A1"){
            LocalStorage.setItem(user + ":Accepted1", data); 
        }else if(type== "A2"){
            LocalStorage.setItem(user + ":Accepted2", data); 
        }else if(type== "A3"){
            LocalStorage.setItem(user + ":Accepted3", data); 
        }else if(type== "A4"){
            LocalStorage.setItem(user + ":Accepted4", data); 
        }else if(type == "CT"){
            LocalStorage.setItem(user + ":CompletedTasks", localStorage.getItem(user + ":CompletedTasks") + data);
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

//Retrieves the specified data from local storage. As with saveData(), the data types are as follows: C1 = (C)hallenge (1), C2 = (C)hallenge (2), C3 = (C)hallenge (3), C4 = (C)hallenge (4), A1-A4 follow the same pattern standing for (A)ccepted (x), CT = (C)ompleted (T)asks, LO = (L)ast (O)nline, PS = (P)lant (S)core, DS = (D)isplay (N)ame, BD = (B)irth (D)ate, BI = (Bi)ography
function loadData(type){  
    let user = localStorage.getItem(CurrentUser);
    if(user != null){
        if(type=="C1"){
            localStorage.getItem(user + ":Challenge1");
        }else if (type=="C2"){
            LocalStorage.getItem(user + ":Challenge2");
        }else if (type=="C3"){
            LocalStorage.getItem(user + ":Challenge3");
        }else if(type == "C4"){
            LocalStorage.getItem(user + ":Challenge4");
        }else if(type== "A1"){
            LocalStorage.getItem(user + ":Accepted1"); 
        }else if(type== "A2"){
            LocalStorage.getItem(user + ":Accepted2"); 
        }else if(type== "A3"){
            LocalStorage.getItem(user + ":Accepted3"); 
        }else if(type== "A4"){
            LocalStorage.getItem(user + ":Accepted4"); 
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
        }else{
            console.log("Error: Invalid Data Type");
        }
    }else{
        console.log("Error: Current User Undefined");
    }
}