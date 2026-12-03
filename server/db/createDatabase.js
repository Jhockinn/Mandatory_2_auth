import db from "./connection.js";

const createMode = process.argv.includes('--create-database');

if (createMode) {
    db.exec("DROP TABLE IF EXISTS users");
}

db.exec(
    `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email VARCHAR(50) NOT NULL UNIQUE,
        username VARCHAR(50) NOT NULL UNIQUE,
        password TEXT NOT NULL
    );
`);

if (createMode) {
    db.exec("INSERT INTO users (email, username, password) VALUES ('tobias@mail.dk', 'Tobias', '$2b$12$59KyM/JHkaNNDR1Jt63MtuHXDQquZhx1SZVayaRGb5vK9vW4tQdWq');");
    db.exec("INSERT INTO users (email, username, password) VALUES ('sven@mail.dk', 'Sventheman', '$2b$12$D3vNxbYPfdLdtmUU/46un.n2V/epRLjXL.0A2EmK3KXStGsLLtUJC');");
    db.exec("INSERT INTO users (email, username, password) VALUES ('fie@mail.dk', 'Fiethegirl', '$2b$12$e5Dq8TKsQzZn.DizCNuqiOAgcRlsAOx0Xg1Bq0Dv4046bCLg9zfYu');");
    db.exec("INSERT INTO users (email, username, password) VALUES ('bodild@mail.dk', 'bodildhansen', '$2b$12$QTEifSxf7CdE.DL8GTgL0OiL9lYC.h7mHR7Qndr1F4IuX1APLsvEa');");
}
