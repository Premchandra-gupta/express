var fs=require('fs')
// var data=""
// var reader=fs.createReadStream('example.txt')
// reader.setEncoding('utf-8')

// reader.on('data',(chunk)=>{
//     data=data+chunk
//     console.log(data)
// })

// reader.on('end',()=>{
//     console.log(data)
//     console.log("reading finished")
// })

// reader.on("error",()=>{
//     console.log("error in opening the file")
// })


// content="rjsjfnakbgdf sfdjhgjn sdjhhfebgfj  hdsfjghje"
// var writer=fs.createWriteStream("example.txt")
// writer.write(content, ()=>{
//     console.log("writing the content , u can check a file is created ")
// })
// writer.end()
// writer.on('finish',()=>{
//     console.log("writing finished")
// })
// writer.on('error',()=>{
//     console.log("error")
// })

var reader= fs.createReadStream('example.txt')
var writer=fs.createWriteStream("examplepipe.txt")
writer.on('pipe',()=>{
    console.log("working on pipe")
})
// reader.pipe(writer)

reader.unpipe(writer)