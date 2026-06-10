const chat = document.getElementById("chat");
const promptInput = document.getElementById("prompt");
const sendBtn = document.getElementById("send");

function addMessage(text,type){

const div=document.createElement("div");

div.className=`message ${type}`;

div.innerHTML=text;

chat.appendChild(div);

chat.scrollTop=chat.scrollHeight;

}

sendBtn.onclick=async()=>{

const prompt=promptInput.value;

if(!prompt)return;

addMessage(prompt,"user");

promptInput.value="";

const res=await fetch("/api/chat",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({prompt})
});

const data=await res.json();

addMessage(data.reply,"ai");

}