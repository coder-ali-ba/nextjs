import express from "express"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config()

const app =express()

const PORT =process.env.PORT || 3000;


//middlewares
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors())

//routes
// app.use("/" , )



app.listen(PORT , ()=>{
    console.log(`server is listening on http://localhost:${PORT}`);
    
})
