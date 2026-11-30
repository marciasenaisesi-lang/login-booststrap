import express from "express";
const app = express();
const port = 3000;

import userRoutes from '../routes/usersRoutes.js';
app.use(userRoutes);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
export default app;