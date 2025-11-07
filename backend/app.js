import express from "express"
import cors from "cors"
import { livroRouter } from "./src/router/rotaLivros.js"

const app = express()
app.use(express.json())
app.use(cors())
app.use(livroRouter)


const PORT = "3000"

app.get("/", (req, res)=>{
    res.send("ola renan nan nan")
})


app.listen(PORT,()=>{
    console.log(`Servidor rodando na porta: http://localhost:${PORT}`);
})