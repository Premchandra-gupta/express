// Transformable streams- Compressing

// Q. compress the file using all the three methods of zlib module

var fs=require('fs')
var zlib=require('zlib')

var reader=fs.createReadStream('example.txt')
var writer=fs.createWriteStream("example.txt.gz")

var gzip=zlib.createBrotliCompress() // first method //
createBrotliDecompress()
reader.pipe(gzip).pipe(writer)
console.log("file compressed")

var fs=require('fs')
var zlib=require('zlib')

var reader=fs.createReadStream('example.txt')
var writer=fs.createWriteStream("example1.txt.gz")

var gzip=zlib.createDeflate() // second method // createInflate()
reader.pipe(gzip).pipe(writer)
console.log("file compressed")



var fs=require('fs')
var zlib=require('zlib')

var reader=fs.createReadStream('example.txt')
var writer=fs.createWriteStream("example2.txt.gz")

var gzip=zlib.createGzip() // third method  // createGunzip
reader.pipe(gzip).pipe(writer)
console.log("file compressed")