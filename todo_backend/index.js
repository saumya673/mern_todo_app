import express from "express";
import connection from "./dbconfig.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.post("/add-task",async (req,res)=>{
    try {
        const db = await connection();
        const collection = db.collection("todo");
        const result = await collection.insertOne(req.body);
        return res.send({
            message: "Task added successfully",
            success: true,
            result: result
        })
    } catch (error) {
            return res.status(500).send({
                message: "Failed to add the task",
                success: false,
                error: error.message,
            })
    }
})




app.listen(3230,()=>{
    console.log("server run on port 3230");
});