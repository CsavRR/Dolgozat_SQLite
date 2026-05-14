import express from 'express'
import * as db from './data/db.js'

const PORT = 3080;
const app = express();
app.use(express.json());

app.get("/posts", (req, res) =>{
    res.status(200).json(db.getAllPosts());
})

app.get("/posts/:id", (req, res) =>{
    const student = db.getPostById(+req.params.id);
    if (!student){
        return res.status(404).json({message: "Poszt nem található"});
    }
    res.status(200).json(student);
})

app.post("/posts", (req, res) =>{
    const {title, content} = req.body;
    
})

app.listen(PORT, () =>{
    console.log(`Server runs on http://localhost:${PORT}`)
})