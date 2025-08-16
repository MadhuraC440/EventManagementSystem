import express from "express"
import { dbconnection } from "./database/dbconnection.js";
import dotenv from "dotenv"
import bcrypt from "bcrypt"
import { generateToken, verifyToken } from "./authMiddle.js"
import messageRouter from "./router/messageRouter.js"
import cors from "cors"
import users from './users.js';
import fs from 'fs';


const app = express();
dotenv.config({path:"./config/config.env"});
app.use(cors({
    origin:[process.env.FRONTEND_URL],
    methods:["POST"],
    credentials: true,
}))



app.use(express.json());
app.use(express.urlencoded({ extended: true}));
const hashPassword = async (password) => {
  const saltRounds = 10; 
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;}

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  console.log('Frontend URL:', process.env.FRONTEND_URL);


  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  console.log('Received Username:', username);
  console.log('Received Password:',password);
  console.log('Compare',user.password);
  console.log('Found User Object:', user);
  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    console.log('Password does not match');
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = generateToken(user);
  res.json({ token });
});
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (username && password) {
    try {
      const hashedPassword = await hashPassword(password);
      users.push({ username, password: hashedPassword });
      console.log(username+"\n"+password)
      
      const usersFilePath='users.js'
      const updatedUsers = `export const users = ${JSON.stringify(users, null, 2)};`;
      fs.writeFileSync(usersFilePath, updatedUsers);
      res.status(201).send({ message: 'Registration successful!' });
    } catch (error) {
      console.error('Error during registration:', error);
      res.status(500).send({ message: 'Internal server error!' });
    }
  } else {
    res.status(400).send({ message: 'Username and password are required!' });
  }
});
app.use("/api/v1/message", messageRouter)

dbconnection();
export default app;
