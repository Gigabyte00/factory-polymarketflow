import {createServer} from "node:http";
const manual = {slug:"archive-fixture",title:"Historical briefing fixture",excerpt:"Archived fixture only",content:"## Verified archived content",category:"Market Insights",published_at:"2026-11-20T12:00:00Z",type:"briefing"};
const user = {id:"66e3f50c-9154-4dba-8992-acdeac543251",aud:"authenticated",role:"authenticated",email:"fixture@example.test",user_metadata:{},app_metadata:{},created_at:"2026-11-20T12:00:00Z"};
const watchlist = {id:"watchlist-fixture",name:"Saved market names",watchlist_items:[{id:1,events:{title:"Archived market title fixture",slug:"historical-market",category:"historical",volume_24h:9999999999,volume:9999999999}}]};
createServer((req,res) => {
 const url = new URL(req.url, "http://127.0.0.1");
 const single = (req.headers.accept || '').includes("vnd.pgrst.object");
 res.setHeader("content-type","application/json");
 if (req.method !== "GET" && req.method !== "HEAD") {
   console.error("UNEXPECTED WRITE", req.method, url.pathname);
   res.writeHead(405).end('{}'); return;
 }
 console.log(req.method,url.pathname);
 if (url.pathname === "/auth/v1/user") return res.end(JSON.stringify(user));
 if (url.pathname.endsWith("/users")) return res.end(JSON.stringify(single ? {...user,tier:"free"} : [{...user,tier:"free"}]));
 if (url.pathname.endsWith("/watchlists")) return res.end(JSON.stringify([watchlist]));
 if (url.pathname.endsWith("/posts")) return res.end(JSON.stringify(single ? manual : [manual]));
 if (url.pathname.endsWith("/site_settings")) return res.end(JSON.stringify(single ? {value:false} : [{value:false}]));
 if (url.pathname.endsWith("/outbound_links")) return res.end(JSON.stringify([{slug:"polymarket",destination:"https://example.test",append_path:false,active:true}]));
 return res.end('[]');
}).listen(45491,"127.0.0.1");
