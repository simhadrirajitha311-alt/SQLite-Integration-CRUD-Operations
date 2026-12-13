const Database=require('better-sqlite3');
const db=new Database('students1.db');
db.exec(`create table if not exists students(
    id integer primary key autoincrement,
    name text not null,
    grade text not null
)
`);
module.exports=db;