import express from "express";
import { router } from "./routes/route";

const app = express()
const PORT = 3000

app.use(express.json())

app.use('/api/v2', router)

app.listen(PORT, ()=>{
    console.log('Server is running')
})