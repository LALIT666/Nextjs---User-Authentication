import db from "./db";

export function createUser(email, password) {
  const result = db
    .prepare("INSERT INTO users (email, password) VALUES (?, ?)")
    .run(email, password);

  return result.lastInsertRowid;
}

export function getUserbyEmail(email) {
  return db.prepare("SELECT * FROM user WHERE email = ?").get(email);
}
