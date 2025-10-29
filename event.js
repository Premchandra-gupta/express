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