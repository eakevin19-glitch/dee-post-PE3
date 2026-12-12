import Database from "better-sqlite3";import fs from "node:fs";import path from "node:path";
const dbFile=path.resolve(process.env.DB_PATH||"./data/app.sqlite");const dir=path.dirname(dbFile);fs.mkdirSync(dir,{recursive:true});export const db=new Database(dbFile);db.pragma("journal_mode = WAL");db.pragma("foreign_keys = ON");
db.exec(`CREATE TABLE IF NOT EXISTS pages(id TEXT PRIMARY KEY,name TEXT NOT NULL,token_enc TEXT NOT NULL,created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS media(id TEXT PRIMARY KEY,name TEXT NOT NULL,stored_name TEXT NOT NULL,mime TEXT NOT NULL,size INTEGER NOT NULL,created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS posts(id TEXT PRIMARY KEY,title TEXT NOT NULL,caption TEXT NOT NULL,status TEXT NOT NULL,schedule_at TEXT,page_ids TEXT NOT NULL,media_id TEXT,results TEXT NOT NULL DEFAULT '[]',error TEXT,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_posts_schedule ON posts(status,schedule_at);`);
