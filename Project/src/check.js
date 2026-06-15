import dotenv from "dotenv";
dotenv.config({
    path:"../.env"
});

import mongoose from "mongoose";
import {dbName} from "./Constant.js"
console.log(process.env.MONGODB_URI);
await mongoose.connect(`${process.env.MONGODB_URI}/${dbName}`);
await mongoose.connection.db.collection("users").dropIndex("username_1");
const indexes = await mongoose.connection.db
  .collection("users")
  .indexes();

console.log(indexes);

process.exit();