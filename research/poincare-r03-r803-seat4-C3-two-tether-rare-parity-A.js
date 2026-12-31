let out=[];function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
for(let W1 of perms([0,1,2]))for(let mask=0;mask<8;mask++){
let W=[[0,1,2],W1],E=[],V=new Map,occ={};function add(a,b,s,p){let e=E.length;E.push({a,b,s,p});V.set(a,(V.get(a)||[]).concat(2*e));V.set(b,(V.get(b)||[]).concat(2*e+1));return e}
for(let s=0;s<2;s++){let w=["B"+s,...W[s].map(x=>"X"+x),"T"+s];for(let p=0;p<4;p++){let a=w[p],b=w[p+1],e=add(a,b,s,p);if(a.startsWith("X"))(occ[a]??={})[s]={...(occ[a][s]||{}),o:2*e};if(b.startsWith("X"))(occ[b]??={})[s]={...(occ[b][s]||{}),i:2*e+1}}}
let r=[add("B0","B1",-1,0),add("B1","B0",-1,1)];for(let x=0;x<3;x++){let o=occ["X"+x],a=[o[0].i,o[1].i,o[0].o,o[1].o];if(mask>>x&1)a.reverse();V.set("X"+x,a)}
for(let s=0;s<2;s++){let v="B"+s,prev=2*r[1-s]+1,next=2*r[s],z=V.get(v).find(d=>E[d>>1].s>=0);V.set(v,[prev,z,next])}
let next=[],face=[],fs=[];for(let a of V.values())for(let i=0;i<a.length;i++)next[a[i]]=a[(i+1)%a.length];for(let d=0;d<2*E.length;d++)if(face[d]===undefined){let q=d,f=[];while(face[q]===undefined){face[q]=fs.length;f.push(q);q=next[q^1]}if(q!==d)throw Error("face");fs.push(f)}
if(fs.length!==E.length-V.size+2)continue;let outer=face[2*r[0]+1];if(!fs[outer].every(d=>E[d>>1].s<0))continue;
function cname(F){let a=F.map(d=>{let e=E[d>>1];return e.s+":"+e.p+":"+(d&1)});return a.map((_,i)=>a.slice(i).concat(a.slice(0,i)).join(",")).sort()[0]}
let names=fs.map(cname),choices=[];for(let s=0;s<2;s++){let start=face[V.get("T"+s)[0]],adj=Array.from({length:fs.length},()=>[]),cnt=0;for(let e=0;e<E.length;e++){let z=E[e];if(z.s!==s||face[2*e]===face[2*e+1])continue;let a=face[2*e],b=face[2*e+1];adj[a].push([b,z.p]);adj[b].push([a,z.p]);cnt++}let m=new Map([[start,0]]),q=[start];while(q.length){let a=q.pop();for(let [b,p] of adj[a])if(!m.has(b)){m.set(b,m.get(a)^(1<<p));q.push(b)}}if(m.size!==fs.length-1||cnt!==fs.length-2)throw Error("tree");choices.push([...m].filter(([f,z])=>(z&7)===3).map(([f])=>names[f]).sort())}
let common=choices[0].filter(f=>choices[1].includes(f));out.push({W1,mask,choices,common})
}return out
