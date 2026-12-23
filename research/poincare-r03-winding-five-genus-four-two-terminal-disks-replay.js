"use strict";
// Inputs: unchanged mod-two, phase, original linked-axis and seven-panel sources.
const marker="console.log(JSON.stringify(result));";
if(!panelSource.includes(marker))throw Error("missing certified panel output");
const extra=String.raw`
function cycles(X,chosen){
 const ev=tools.axes(X.J,X.rho,[0,...X.theta]),C=tools.contours(X.J,ev),n=ev.length;
 const w0=j=>X.J[mod(j,X.J.length)];
 const int=(s,t)=>s<=t?Array.from({length:t-s},(_,i)=>w0(s+i)):inv(Array.from({length:s-t},(_,i)=>w0(t+i)));
 const EW=ev.map((a,i)=>int(a.projectedAnchor,ev[(i+1)%n].projectedAnchor+(i===n-1?X.J.length:0)));
 const O=C.find(x=>x.word.length);
 const old=new Set(O.path.map(Math.abs));
 const disks=C.filter(x=>x!==O).map(c=>({c,D:c.path.filter(e=>old.has(Math.abs(e)))})).sort((x,y)=>y.D.length-x.D.length);
 const P=disks.map(({c})=>{let W=[],q={};for(const x of c.path){const y=EW[Math.abs(x)-1];if(x<0){W=red(W.concat(inv(y)));q[-x]=W;}else{q[x]=W;W=red(W.concat(y));}}return q;});
 let pts=new Map(),S=new Map(),J=new Map();
 function join(G,k,l,w){if(G.has(k)||G.has(l)||k===l)throw Error("double pairing");G.set(k,[l,w]);G.set(l,[k,inv(w)]);}
 for(let k=0;k<chosen.length;k++){
  const [z,a,b]=chosen[k],D=disks[z].D,aa=D.findIndex(x=>Math.abs(x)===a),bb=D.findIndex(x=>Math.abs(x)===b);
  if(aa<0||bb<0)throw Error("missing door");
  (pts.has(a)?pts.get(a):pts.set(a,[]).get(a)).push({key:k+"a",off:mod(bb-aa,D.length),sign:Math.sign(D[aa])});
  (pts.has(b)?pts.get(b):pts.set(b,[]).get(b)).push({key:k+"b",off:mod(aa-bb,D.length),sign:Math.sign(D[bb])});
  const w=red(inv(P[z][a]).concat(P[z][b])),same=Math.sign(D[aa])===Math.sign(D[bb]);
  for(let q=0;q<=1;q++)join(S,k+"a"+q,k+"b"+(q^+same),w);
 }
 let T=[];
 for(let e=1;e<=n;e++){
  const p=pts.get(e)??[];p.sort((a,b)=>a.sign*(b.off-a.off));
  if(new Set(p.map(x=>x.sign)).size>1)throw Error("bank signs");
  for(const x of p)T.push({e,key:x.key});
 }
 for(let k=0;k<T.length;k++){
  const a=T[k],b=T[(k+1)%T.length];let W=[];
  for(let j=a.e;j<b.e+(k===T.length-1?n:0);j++)W.push(...EW[mod(j-1,n)]);
  join(J,a.key+1,b.key+0,red(W));
 }
 let rem=new Set(S.keys()),O0=[];
 while(rem.size){
  let x=rem.values().next().value,W=[],keys=[],k=x;
  do{if(!rem.has(k))throw Error("wrong walk");const [a,w]=J.get(k);const [b,u]=S.get(a);
   keys.push(k,a);W=red(W.concat(w,u));rem.delete(k);rem.delete(a);k=b;
  }while(k!==x);
  while(W.length>1&&W[0]===-W.at(-1)){W.shift();W.pop();}
  O0.push({W,keys});
 }
 return O0;
}
for(let k=0;k<charts.length;k++){if(charts[k].theta[0])throw Error("terminal primitive root not original-even");result[k].cycles=cycles(charts[k],result[k].chosen);}
`;
new Function("source","phaseSource","axisSource","console",panelSource.replace(marker,extra+"\n"+marker))
 (source,phaseSource,axisSource,{log(t){
  const rows=JSON.parse(t);
  for(const r of rows){
   const q=r.cycles.filter(z=>z.W.length);
   const balls=r.cycles.filter(z=>!z.W.length);
   if(q.length!==1||balls.length!==4||q[0].keys.length!==4||balls.some(z=>z.keys.length!==6)||
     q[0].W.length!==3||Math.abs(q[0].W[0])!==1||q[0].W.some(x=>x!==q[0].W[0]))
      throw Error("wrong actual spot closure");
   const basis=[];let rk=0;
   for(const w of r.words){let v=w.reduce((b,x)=>b^(1<<(Math.abs(x)-1)),0);
    for(let i=0;v;i++)if(v>>i&1){if(basis[i])v^=basis[i];else{basis[i]=v;rk++;break;}}}
   if(rk!==3)throw Error("cut span not rank three");
  }
  if(rows.length!==16)throw Error("wrong terminal model count");
  const out=rows.map(r=>({slot:r.slot,u:r.u,cycles:r.cycles,cutRank:3}));
  console.log(JSON.stringify(out));
 }});