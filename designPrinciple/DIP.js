
//DEPENDENCY INJECTION PRINCIPLE

//Bad
class MySQLDatabase {
    connect() {
        console.log("Connected to MySQL");
    }
}

class App {
    constructor() {
        this.db = new MySQLDatabase(); // tightly coupled
    }

    start() {
        this.db.connect();
    }
}

//Good
class Database {
    connect() {}
}

class MySQLDatabase extends Database {
    connect() {
        console.log("Connected to MySQL");
    }
}

class MongoDB extends Database {
    connect() {
        console.log("Connected to MongoDB");
    }
}


class App {
    constructor(db) {   // dependency injection
        this.db = db;
    }

    start() {
        this.db.connect();
    }
}

// Usage
const app = new App(new MongoDB());
app.start();