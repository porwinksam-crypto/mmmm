require("dotenv").config();

const express=require("express");

const OpenAI=require("openai");

const app=express();

app.use(express.json());

app.use(express.static("public"));

const openai=new OpenAI({
apiKey:process.env.OPENAI_API_KEY
});

app.post("/api/chat",async(req,res)=>{

try{

const completion=await openai.chat.completions.create({

model:"gpt-4o-mini",

messages:[
{
role:"system",
content:"You are Samzy Assisten , expert web developer."
},
{
role:"user",
content:req.body.prompt
}
]

});

res.json({
reply:completion.choices[0].message.content
});

}catch(err){

res.status(500).json({
reply:"Server Error"
});

}

});

app.listen(3000,()=>{
console.log("Samzy Assisten  running");
});