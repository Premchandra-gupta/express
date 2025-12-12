// var fs=require('fs')
// fs.readFile('abc.txt','utf-8',(err,data)=>{
//     if(err){console.log(err)}
//     else{console.log(data)}

//     content="Prem "

//     fs.writeFile('abcpromises.txt',connect,(err)=>{
//         if(err){console.log(err)}
//         else{console.log("file written success, check vs code")}
//     })
//     fs.readFile('abcpromises.txt','utf-8',(err)=>{
//         if(err){console.log(err)}
//     })
// })

// to avoid callback nesting, use promises, i.e. use then-catch block

// var fs=require('fs').promises
// fs.readFile('abc.txt','utf-8')
// .then((data)=>{
//     console.log(data)
// })
// .then(()=>{
//     content="Hii brother"
//     return fs.writeFile('promises1.txt',content)
// })
// .then(()=>{
//     return fs.readFile('promises.txt','utf-8')
// })

// .then((data)=>{console.log(data)})

// .catch((err)=>{console.log(err)})



async function proscessfile('abc.txt','utf-8')(){
    
}