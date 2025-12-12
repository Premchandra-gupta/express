var eventemitter=require('events')
var obj=new eventemitter()
var fs=require("fs")

var eventcount={
    marketOpen:0,
    weatherchange:0,
    circus:0,
    chat:0
}

if(fs.existsSync('eventcount.json')){
    var data=fs.readFileSync('eventcount.json','utf-8')
    eventcount=JSON.parse(data)
}
function savecount(){
    fs.writeFileSync('eventcount.json',JSON.stringify(eventcount))
}
obj.on("marketOpen",()=>{
    eventcount.marketOpen++
    savecount()
})
obj.emit("marketOpen")

obj.on("weatherchange",()=>{
    eventcount.weatherchange++
    savecount()
})
obj.emit("weatherchange")

obj.on("circus",()=>{
    eventcount.circus++
    savecount()
})
obj.emit("circus")

obj.on("chat",()=>{
    eventcount.chat++
    savecount()
})
obj.emit("chat")

console.log("summary",eventcount)