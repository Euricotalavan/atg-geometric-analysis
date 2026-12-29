const lower=man.lower,v=x=>x/3|0,k=x=>x%3,sl=(v,k)=>3*v+k,rev=(x,j,y)=>sl(v(y),(k(y)+3-(j-k(x)+3)%3)%3);
const caps=man.F.map(f=>f.map(e=>sl(v(e),(k(e)+2)%3))),C=new Map(caps.flatMap((a,i)=>a.map(x=>[x,i]))),I=caps.filter(a=>a.length===8).flat().sort((a,b)=>a-b);

const canonWord=A=>[A,A.slice().reverse()].flatMap(B=>B.map((_,i)=>B.slice(i).concat(B.slice(0,i)))).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))[0];
const orderRows=A=>A.sort((a,b)=>a.key.localeCompare(b.key)||a.id.localeCompare(b.id));
function slotCounts(h){let d=new Map;h.forEach((x,i)=>{let a=d.get(x)||[];a.push(i);d.set(x,a)});let a=[...d.values()];if(a.filter(x=>x.length===2).length!==2||a.filter(x=>x.length===1).length!==2)return null;return a}

let out=[];for(let [key,mode,DR] of input){if(mode!=="12")throw Error("mode");let m=Array(48).fill(-1);key.split(",").map(Number).forEach((x,i)=>m[I[i]]=x);
for(let [id] of DR){let D=id.split(",").map(Number),s=D[0],seen=new Set,h0=[],loops=[],op=[];
do{let x=s/3|0,j=s%3,h=sl(v(x),3-k(x)-j),w=lower[h],x1=rev(h,k(x),w),j1=k(rev(h,j,w)),t=3*x1+j1;if(!D.includes(t)||seen.has(s)||seen.has(t))throw Error("h0 side");seen.add(s);seen.add(t);let bid=Math.min(h,w);h0.push(bid);let z=sl(v(x),j),z1=rev(h,j,w),s1=3*z+k(x),s2=3*z1+k(x1);op.push({cap:C.get(z),id:bid,op:[s1,s2].sort((a,b)=>a-b)});
let y=m[x1],j2=k(rev(x1,j1,y));if(v(x1)===v(y))loops.push([x1,y].sort((a,b)=>a-b));s=3*y+j2;if(!D.includes(s))throw Error("h1 side");
}while(s!==D[0]);if(seen.size!==12)throw Error("D exhaustion");
let counts=slotCounts(h0);if(!counts)continue;let U=counts.filter(x=>x.length===1).flat(),pairs=counts.filter(x=>x.length===2).concat([U]),p=Array(6);for(let [a,b] of pairs){p[a]=b;p[b]=a}
let cap=[],vis=new Set;for(let i=0;i<6;i++)if(!vis.has(i)){let n=0,x=i;do{vis.add(x);n+=U.includes(x)?3:1;x=(p[x]+1)%6}while(x!==i);cap.push(n)}
out.push({key,id,h0:canonWord(h0),cap:cap.sort((a,b)=>a-b),loops:loops.sort((a,b)=>a[0]-b[0]),op:op.filter(o=>h0.filter(x=>x===o.id).length===1).sort((a,b)=>a.cap-b.cap)})
}}return orderRows(out)
