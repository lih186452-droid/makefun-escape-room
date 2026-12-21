import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
createServer(async(req,res)=>{
 const path=req.url!.split('?')[0]
 try{
 if(!/^\/[\w./-]*$/.test(path)||path.includes('..')) throw Error()
 const data=await readFile(import.meta.dirname+'/game'+(path==='/'?'/index.html':path))
 res.setHeader('Content-Type',path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':'text/html')
 res.end(data)
 }catch{res.writeHead(404).end()}
}).listen(8080)
