import express, { type Request, type Response } from "express"
import OpenAI from "openai"
const app = express()
const client = new OpenAI({
    apiKey : process.env.OPENAI_API_KEY
});





app.use(express.json())


app.get("/", async(req : Request , res : Response)=> {

  const response =  await  client.chat.completions.create({
        model : 'gpt-5-nano',
        messages : [{content : "You are on a website that has just been deployed to production for the first time \
Please reply with an enthusiastic announcement to welcome visitors to the site, explaining that it is live on production " , role : "system" , name : "billo"} ]
    })

    res.send(`<html><head>new production server</head><title>ai ready production code</title><body>${(response).choices[0]?.message.content?.replace("\n", "<br/>")}</body></html>`)

})


app.listen(3000, ()=> {
    console.log("server is started at port 3000")
})


