const express = require("express")
const app = express()
const mongoose = require("mongoose");
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/interviewDB");
console.log("Project initialized successfully");