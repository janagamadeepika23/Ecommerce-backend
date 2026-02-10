import express from 'express';
import { loginUser,registerUser } from "../controller/usercontroller.js";

const userouter=express.Router();

userouter.post('/register',registerUser);
userouter.post('/login',loginUser);

export default userouter;