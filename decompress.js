// var fs=require('fs')
// var zlib=require('zlib')
// var reader=fs.createReadStream('example.txt')
// var writer=fs.createWriteStream('examplec.txt1.gz')


// Transformable streams- Compressing

// Q. decompress the file using all the three methods of zlib module

var fs=require('fs')
var zlib=require('zlib')

var reader=fs.createReadStream('example.txt.gz')
var writer=fs.createWriteStream("test2.txt")

var gzip=zlib.createBrotliDecompress() // first method //
reader.pipe(gzip).pipe(writer)
console.log("file compressed")

var fs=require('fs')
var zlib=require('zlib')

var reader=fs.createReadStream('example1.txt.gz')
var writer=fs.createWriteStream("test3.txt")

var gzip=zlib.createInflate() // second method // createInflate()
reader.pipe(gzip).pipe(writer)
console.log("file compressed")



var fs=require('fs')
var zlib=require('zlib')

var reader=fs.createReadStream('example2.txt.gz')
var writer=fs.createWriteStream("test4.txt")

var gzip=zlib.createGunzip() // third method  // createGunzip
reader.pipe(gzip).pipe(writer)
console.log("file compressed")