// Northlight Curling — static server (Node 22.18+, TypeScript run natively)
// Usage: node main.ts  ->  http://localhost:8080
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const types: Record<string,string> = {".html":"text/html",".js":"text/javascript",".css":"text/css",".png":"image/png"};
createServer(async (req,res)=>{
  const path = (req.url||"/").split("?")[0];
  const file = join(process.cwd(),"game", path==="/"?"index.html":path);
  try{ const data = await readFile(file);
    res.writeHead(200,{"content-type":types[extname(file)]||"application/octet-stream"}); res.end(data);
  }catch{ res.writeHead(404); res.end("not found"); }
}).listen(8080,()=>console.log("Northlight Curling at http://localhost:8080"));
