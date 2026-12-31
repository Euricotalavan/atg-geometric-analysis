function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}let out=[];
for(let W1 of perms([0,1,2]))for(let mask=0;mask<8;mask++){let W=[[0,1,2],W1],V={},I={},rev={},pr=[];
function add(u,v,s,p){let a=s+":"+p+":0",b=s+":"+p+":1";(V[u]??=[]).push(a);(V[v]??=[]).push(b);I[a]={s,p,u,plus:true};I[b]={s,p,u:v,plus:false};rev[a]=b;rev[b]=a;pr.push(a)}
for(let s=0;s<2;s++){let q=["B"+s,...W[s].map(x=>"X"+x),"T"+s];for(let p=0;p<4;p++)add(q[p],q[p+1],s,p)}add("B0","B1",-1,0);add("B1","B0",-1,1);
for(let s of [0,1])V["B"+s]=["-1:"+(1-s)+":1",s+":0:0","-1:"+s+":0"];
for(let x=0;x<3;x++){let ds=V["X"+x],find=(s,plus)=>ds.find(d=>I[d].s===s&&I[d].plus===plus),r=[find(0,false),find(1,false),find(0,true),find(1,true)];V["X"+x]=mask>>x&1?[r[0],r[3],r[2],r[1]]:r}
let next={},F={},fs=[];for(let l of Object.values(V))for(let i=0;i<l.length;i++)next[l[i]]=l[(i+1)%l.length];for(let d of [...pr,...pr.map(a=>rev[a])])if(F[d]===undefined){let q=d,L=[];while(F[q]===undefined){F[q]=fs.length;L.push(q);q=next[rev[q]]}if(q!==d)throw Error("cycle");fs.push(L)}
if(fs.length!==pr.length-Object.keys(V).length+2)continue;let outer=F["-1:0:1"];if(!fs[outer].every(d=>I[d].s===-1))continue;
function cname(a){let k=a.join(",");for(let i=1;i<a.length;i++){let h=a.slice(i).concat(a.slice(0,i)).join(",");if(h<k)k=h}return k}
let names=fs.map(cname),choices=[];
for(let s=0;s<2;s++){let start=F[V["T"+s][0]],edges=pr.filter(d=>I[d].s===s&&F[d]!==F[rev[d]]).map(d=>[F[d],F[rev[d]],I[d].p]),ok=new Set(fs.map((_,i)=>i).filter(i=>i!==outer));for(let p=0;p<3;p++){let e=edges.find(x=>x[2]===p);if(!e)throw Error("missing proper chord");let seen=new Set([start]),q=[start];while(q.length){let a=q.pop();for(let [u,v,k]of edges){if(k===p)continue;let b=u===a?v:v===a?u:-1;if(b>=0&&!seen.has(b)){seen.add(b);q.push(b)}}}for(let f of [...ok])if((!seen.has(f))!==(p<2))ok.delete(f)}choices.push([...ok].map(f=>names[f]).sort())}
let common=choices[0].filter(f=>choices[1].includes(f));out.push({W1,mask,choices,common})}return out
