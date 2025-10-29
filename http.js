var a=require("http")
a.createServer((req,res)=>{
    res.write("Hello \n")
    res.write("My name is Prem \n")
    res.write("what about u\n")
    var a=10
    res.write(a.toString())
    res.write(`\nThis number is ${a}\n`)

    function add(x,y){
        return x+y
    }
    res.write("the addtion of two number is  "+add(4,5).toString())
    
    res.end()
}).listen(3000,()=>{
    console.log("server running , open browser")
})