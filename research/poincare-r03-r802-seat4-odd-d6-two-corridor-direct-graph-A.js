const KEYS=[{"rim":[0,4,1,2,5,6,3,7],"m":31199},{"rim":[0,4,1,5,2,3,6,7],"m":15327},{"rim":[0,5,1,6,7,2,3,4],"m":29663},{"rim":[0,5,6,1,2,7,3,4],"m":31647}];
let lens=[3,3,2,2,2],offs=[0,3,6,8,10],pre="ABCDE",free=[true,true,false,false,false],canonical=[0,null,null,4,null,null,1,5,2,6,3,7],rimMap={"A0":0,"B0":4,"C0":1,"C2":5,"D0":2,"D2":6,"E0":3,"E2":7},depth=lens.map(()=>0),all=0,regs=new Map;
function label(z){let t=offs.findLastIndex(q=>q<=z);return[t,z-offs[t]]}function act(z){return canonical[z]!==null}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]]}
function build(W,R,rim){
 let edges=[],at=new Map(),occ={};
 function add(u,v,s,p){let e=edges.length;edges.push({u,v,s,p});at.set(u,(at.get(u)||[]).concat(2*e));at.set(v,(at.get(v)||[]).concat(2*e+1));return e}
 for(let [V,prefix,off] of W.map((V,i)=>[V,pre[i],offs[i]]))for(let i=0;i<V.length;i++){let seq=[prefix+i,...V[i],prefix+(i+1)],s=i+off;for(let p=0;p<seq.length-1;p++){let u=seq[p],v=seq[p+1],e=add(u,v,s,p);if(u.includes(":"))(occ[u]??={})[s]={...occ[u][s],o:2*e};if(v.includes(":"))(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}
 let rimE=[];for(let i=0;i<rim.length;i++)rimE.push(add(rim[i],rim[(i+1)%rim.length],-1,i));
 for(let [x,os] of Object.entries(occ)){let [a,b]=x.split(":").map(Number),ra=os[a],rb=os[b];let r=[ra.i,rb.i,ra.o,rb.o];if(R[x])r.reverse();at.set(x,r)}
 for(let i=0;i<rim.length;i++){let v=rim[i],rin=2*rimE[(i-1+rim.length)%rim.length]+1,rout=2*rimE[i],int=at.get(v).filter(d=>edges[d>>1].s!==-1);if(int.length>1)throw Error("rim");at.set(v,[rin,...int,rout])}
 let next=[],face=[],p=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let L=[],q=d;while(face[q]===undefined){face[q]=fs.length;p[q]=L.length;L.push(q);q=next[q^1]}if(q!==d)throw Error("bad face");fs.push(L)}
 if(fs.length!==edges.length-at.size+2)throw Error("nonplanar");
 let outer=face[2*rimE[0]+1];if(!fs[outer].every(d=>edges[d>>1].s===-1))throw Error("outside wrong");return {edges,at,face,p,fs,rimE,outer}
}

function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]]}
let output=[];for(let key of KEYS){let rim=key.rim.map(x=>Object.keys(rimMap).find(k=>rimMap[k]===x)),words=Array.from({length:6},()=>[]),cross=[];
for(let i=1;i<=3;i++)for(let j=1;j<=3;j++)if(key.m>>(i+4*j)&1){let a=6+2*(i-1),b=7+2*(j-1),k=Math.min(a,b)+":"+Math.max(a,b);words[a-6].push(k);words[b-6].push(k);cross.push(k)}
let rows=[],tested=0;function rec(w){if(w.length<6){for(let p of perms(words[w.length]))rec([...w,p]);return}let P=[[],[],w.slice(0,2),w.slice(2,4),w.slice(4)];for(let m=0;m<1<<cross.length;m++){let R=Object.fromEntries(cross.map((k,i)=>[k,m>>i&1]));tested++;let G;try{G=build(P,R,rim)}catch(e){if(!/nonplanar|outside wrong/.test(String(e)))throw e;continue}rows.push({w,R})}}
rec([]);if(rows.length!==1)throw Error("not unique");
let {w,R}=rows[0],P=[[],[],w.slice(0,2),w.slice(2,4),w.slice(4)],G=build(P,R,rim);
function tok(d){let e=G.edges[d>>1];return e.s+":"+e.p+":"+(d&1)}
function cyc(a){return a.map((_,i)=>[...a.slice(i),...a.slice(0,i)].join(",")).sort()[0]}
let canon=G.fs.map((F,f)=>({f,k:cyc(F.map(tok))})).sort((a,b)=>a.k.localeCompare(b.k)),id=Object.fromEntries(canon.map((z,i)=>[z.f,i])),faces=canon.map(x=>x.k);
let start=id[G.face[G.at.get("A0").at(-1)]],end=id[G.face[G.at.get("B0").at(-1)]],adj=[];
for(let {f} of canon)for(let s=0;s<2;s++){let need=new Set([6,7,8,9,10,11].filter(i=>i%2!==s)),q=[],seq=[id[f]];function walk(g){if(!need.size){adj.push({a:2*id[f]+s,b:2*id[g]+1-s,path:q.slice(),faces:seq.slice()});return}for(let d of G.fs[g]){let e=G.edges[d>>1];if(!need.has(e.s))continue;need.delete(e.s);q.push(tok(d));seq.push(id[G.face[d^1]]);walk(G.face[d^1]);seq.pop();q.pop();need.add(e.s)}}walk(f)}
function reach(x,reverse){let seen=new Set([x]),q=[x];while(q.length){let a=q.pop();for(let e of adj){let u=reverse?e.b:e.a,v=reverse?e.a:e.b;if(u===a&&!seen.has(v)){seen.add(v);q.push(v)}}}return seen}
let q=reach(2*start,false),r=reach(2*end,true),good=adj.filter(e=>q.has(e.a)&&r.has(e.b)).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));let pairs=[];for(let p of good.filter(e=>e.a%2===0))for(let n of good.filter(e=>e.a%2===1)){let same=p.a/2===n.b/2,common=p.faces.filter(f=>n.faces.includes(f));let cross=[];for(let f of common){let i=p.faces.indexOf(f),j=n.faces.indexOf(f);if(!i||i===p.faces.length-1||!j||j===n.faces.length-1)continue;let rev=t=>t.slice(0,-1)+(t.endsWith("0")?"1":"0"),F=faces[f].split(","),port=[rev(p.path[i-1]),p.path[i],rev(n.path[j-1]),n.path[j]],v=port.map(t=>F.indexOf(t));if(v.some(x=>x<0)||new Set(v).size!==4)throw Error("port");let x=Math.min(v[0],v[1]),y=Math.max(v[0],v[1]),alt=(x<v[2]&&v[2]<y)!==(x<v[3]&&v[3]<y);cross.push({f,port,alt})}pairs.push({pos:p.a/2,neg:n.b/2,same,common,cross})}
output.push({key,tested,w,R:Object.entries(R).sort(),faces,start,end,good,pairs})}return output
