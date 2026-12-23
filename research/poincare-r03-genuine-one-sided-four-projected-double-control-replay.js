// Execute with the unchanged linked-axis source as the argument axisSource.
"use strict";
const axis = axisSource.split("const assert=(x,m)")[0];
const F=new Function(axis+String.raw`
const assert=(q,m)=>{if(!q)throw Error(m)};
const terms=[["x",["b2","A","B","A","B","C","a1"],[0,0,0,1,1,0,1]],
             ["y",["b1","D","C","D","a2"],[0,0,1,1,1]]];
const order=["a1","b2","b1","a2"],E=[],V={},visits={};
for(let i=0;i<4;i++)E.push(["e"+i,0]);
for(const [s,path,sheet] of terms){
 for(let i=0;i+1<path.length;i++)E.push([s+i,sheet[i]^sheet[i+1]]);
 for(let i=1;i+1<path.length;i++)(visits[path[i]]??=[]).push([s+(i-1)+"-",s+i+"+"]);
}
for(const [v,[p,q]] of Object.entries(visits))
 V[v]=(v==="A"||v==="B")?[p[0],q[0],p[1],q[1]]:[p[0],q[1],p[1],q[0]];
for(const [i,v] of order.entries()){
 const germ={a1:"x5-",a2:"y3-",b1:"y0+",b2:"x0+"}[v];
 V[v]=["e"+i+"+",germ,"e"+((i+3)%4)+"-"];
}
const L={},R={};function pair(T,a,b){T[a]=b;T[b]=a;}
for(const v of Object.values(V))for(let i=0;i<v.length;i++)pair(L,v[i]+"l",v[(i+1)%v.length]+"r");
for(const [e,t] of E){pair(R,e+"+l",e+"-"+(t?"l":"r"));pair(R,e+"+r",e+"-"+(t?"r":"l"));}
const todo=new Set(Object.keys(L)),C=[];
while(todo.size){const b=todo.values().next().value,c=[];let k=b;
 do {c.push(k.slice(0,-1));todo.delete(k);todo.delete(R[k]);k=L[R[k]];} while(k!==b);
 C.push(c);
}
const contours0=[
 ["x0-","e1+","y0+","y2-","x4-","x1-","x3+","x2+"],
 ["x2-","x4+","y1-","y2-","x5+","e0+","x0+","x3+","x1-"],
 ["x5+","e3-","y3-","y1+"],
 ["y0-","e2+","y3-"],
 ["e3-","e2-","e1-","e0-"]];
const rotateEq=(a,b)=>a.length===b.length&&a.some((_,i)=>a.every((x,j)=>x===b[(i+j)%b.length]));
assert(C.length===5&&contours0.every(w=>C.some(v=>rotateEq(w,v))),"rotated banks");
const edge={e3:[1,1,1],x2:[2],x3:[3],x5:[4],y1:[5],y2:[6],y3:[7]};
const read=w=>w.flatMap(z=>z.endsWith("+")?(edge[z.slice(0,-1)]??[]):inv(edge[z.slice(0,-1)]??[]));
const caps=contours0.slice(0,3).map(w=>cyc(read(w))), oldNative=cyc(read(contours0[3]));
let D=[2,3,4,-1,5,6,7,1,1],J=oldNative;
for(const [i,g] of [6,5,7].entries()){
 const w=cyc(caps[i]),k=w.findIndex(x=>Math.abs(x)===g),a=w[k];
 assert(k>=0&&w.filter(x=>Math.abs(x)===g).length===1,"actual cap elimination");
 const T=[...inv(w.slice(0,k)),...inv(w.slice(k+1))],f=z=>z===a?T:z===-a?inv(T):[z];
 D=cyc(D.flatMap(f));J=cyc(J.flatMap(f));
 for(let j=i+1;j<caps.length;j++)caps[j]=cyc(caps[j].flatMap(f));
}
const K=whitehead([D],J,4);
assert(JSON.stringify(K.ops)==="[[3,158],[2,69],[4,65]]","Whitehead operations");
assert(K.B[0].join()==="2,3,-1,-2,-3,4,4,-1","marked old word");
assert(K.J.join()==="1,4,2,-3,1,4,2,-3,1,-4,3,2","marked bridge word");
const g=marked(K.B,4);
assert(g.rho.join()==="1,-2,3,4,-4,-1,-3,2"&&g.t.slice(1).every(a=>a===1),"original marked polygon");
const ev=axes(K.J,g.rho,g.t),cs=contours(K.J,ev);
const own=cs.flatMap((z,i)=>cyclicEq(z.word,K.B[0])?[i]:[]);
assert(ev.length===28&&cs.length===12&&own.join()==="3","actual original crossing/old contour");
assert(cs.every((z,i)=>i===3||z.word.length===0),"inexact disk contours");
const N=cs[3].adj;
assert(N.length===8&&new Set(N).size===8&&!N.includes(3)&&N.includes(0)&&N.includes(2)&&cs[0].adj.includes(2),"old first ring");
return {rotatedContours:contours0, operations:K.ops, originalProjectedDoubles:ev.length/2,
 eventOrder:ev.map(e=>[e.i,e.j,e.k,e.o,e.sign,e.mate]),originalOld:3,oldNeighbors:N,threeEdgePath:[3,0,2,3]};`);
console.log(JSON.stringify(F()));