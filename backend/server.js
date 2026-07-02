import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"


const app = express();
dotenv.config();
const PORT = process.env.PORT || 5000;

app.get("/",(req,res) => {
    res.send("Dtube backend")
});

app.use(express.json());
app.use("/api/auth", authRoutes);

await connectDB();

app.listen(PORT, () =>{
    console.log(`Server running on ${PORT}`)
});

