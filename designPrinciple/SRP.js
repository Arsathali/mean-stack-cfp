
// Single Responsibility principle

//Bad
class User{

    constructor(name){
        this.user = name;
    }

     saveToDB() { /* database logic */ }
     sendEmail() { /* email logic */ }
}


//good
class User{
    constructor(name){
        this.user = name;
    }
}

//each class should have only one responsibility

class SaveToDb{   
    save(user) { /* DB logic */ }
}

class SendMail{
    send(user) { /* Email logic */ }
}