var eventemitter=require('events')
var obj=new eventemitter()

obj.addListener("marketOpen",(msg)=>{
    console.log(msg)
})
obj.emit("marketOpen","Please do your Task")
obj.emit("marketOpen","Please do your Task")

obj.on("weatherChange", (msg) => {
    console.log(msg)
})

obj.emit("weatherChange", "Weather has been changed")

obj.once("circus",(msg)=>{
    console.log(msg)
})

obj.emit("circus","circus arrived")
obj.emit("circus","circus arrived")


console.log(obj.getMaxListeners())
obj.setMaxListeners(20)
for(let i=0;i<15;i++){
    obj.on("marketOpen",(msg)=>{
        console.log(msg)
    })
}
obj.emit("marketOpen","Opened")

function fun1(){
    console.log("send image")

}

function fun2(){
    console.log("send doc file")
}

obj.on("chat",fun1)
obj.on("chat",fun2)
// obj.emit("chat")

obj.removeListener("chat",fun1)
obj.emit("chat")
obj.removeAllListeners("chat")
obj.emit("chat")