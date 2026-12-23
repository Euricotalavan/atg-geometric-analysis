
"use strict";
const M=100000n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x;
const mod=(a,n)=>(a%n+n)%n;
const divFloor=(a,n)=>(a-mod(a,n))/n,divCeil=(a,n)=>-divFloor(-a,n);
const check=(a,b)=>{if(!a)throw Error(b);};
const add=(p,q)=>p.map((x,i)=>x+q[i]);
const neg=p=>p.map(x=>-x);
const sub=(p,q)=>add(p,neg(q));
const sm=(c,p)=>p.map(x=>c*x);
const det=(p,q)=>p[0]*q[1]-p[1]*q[0];
const per=p=>[-p[1],p[0]];
const dot=(p,q)=>p[0]*q[0]+p[1]*q[1];
const eq=(p,q)=>p.every((x,i)=>x===q[i]);
const str=m=>m.join(",");
const sgn=x=>x<0n?-1:x>0n?1:0;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}

function eg(a,b){
 if(!b)return [abs(a),a<0n?-1n:1n,0n];
 const z=a/b,[g,x,y]=eg(b,a%b);return [g,y,x-z*y];
}
function fox(U,V){
 const [r,s]=U;
 let [g,a,b]=eg(r,s);
 check(g===1n,"primitive U");
 if(b%2n){a-=s;b+=r;}
 let p=-s*V[0]+r*V[1],q=a*V[0]+b*V[1];
 if(p<0n){p=-p;q=-q;}
 check(p>0n&&p%2n===0n&&mod(q,2n)===1n&&a*r+b*s===1n&&b%2n===0n,"marked Fox data");
 const sig=[];
 for(let j=1n;j<p;j++)sig.push(mod(divFloor(q*j,p),2n)?-1n:1n);
 const center=(sig.reduce((x,y)=>x+y,0n)-1n)/2n;
 let prefix=0n,l=0n,c2=0n;
 for(let j=0;j<sig.length;j++){
  const s=sig[j];
  check(s===sig[sig.length-1-j],"nonpalindromic Fox");
  if(j%2===0){const m=prefix+(s-1n)/2n-center;l+=s;c2+=s*m*m;}
  prefix+=s;
 }
 check(c2%2n===0n,"half-integral cubic");
 return [l,c2/2n,p,mod(q,2n*p)];
}
const foxrows=[];
for(const d of [1714n,-1714n]){
 const C=4n*d-25n;
 for(let a=-abs(C);a<=abs(C);a++){
  if(a===0n||C%a||mod(a,8n)!==7n)continue;
  const b=C/a;if(mod(b,8n)!==1n)continue;
  const m=(a-15n)/4n,u=(5n-b)/4n;
  if(![2n,3n].includes(mod(m,5n))||![2n,3n].includes(mod(u,5n)))continue;
  const H=[m+5n,m],L=[u,5n-3n*u];
  const [l,c,p,q]=fox(H,L),[P]=fox(H,[1n,0n]),[Q]=fox([1n,-2n],L);
  const A2=(P-Q)*(P-Q)-l*(P+Q), goal=2n*(l*l*l-l-12n*c)+48n*A2;
  const poss=[];
  for(const e of [-1n,1n]){
   const prod=l*l+e;
   if(prod===0n){if(!goal)poss.push("zero family");continue;}
   for(let x=1n;x*x<=prod;x++)if(prod%x===0n)for(const s of [-1n,1n]){
    const sig=e===1n?2n*s:0n;
    if(3n*e*sig+s*(x+prod/x)*(2n*l*l-prod-2n)===goal)poss.push(str([s*x,s*(prod/x),e]));
   }
  }
  check(p===abs(d)&&det(H,L)===d,"exact signed determinant");
  foxrows.push(str([d,m,u,p,q,l,c,P,Q,A2,goal])+";"+poss.join("/"));
 }
}
check(foxrows.join("\n")===[
 "1714,-78,7,1714,1033,-7,24,-7,1,22,-192;",
 "1714,-12,53,1714,2441,1,14,-2,4,34,1296;",
 "1714,2,-73,1714,969,-7,24,1,-7,22,-192;",
 "1714,48,-7,1714,2393,1,14,4,-2,34,1296;",
 "-1714,-2,247,1714,2203,23,28,-1,25,124,29568;12,44,-1",
 "-1714,242,3,1714,1027,23,28,25,-1,124,29568;12,44,-1"
].join("\n"),"signed Fox roster");

const base={B:101n,A:103n,E:107n,D:109n};
const capOrient={B:-1n,A:1n,E:-1n,D:1n};
const face={A:[],B:[],J:[]};
function put(k,a,b,n,h){
 check(!eq(a,b),"zero segment "+n);
 face[k].push({k,a,b,n,h,i:face[k].length});
}
const wire=[["A",[0n,0n]],["B",[0n,1n]]];
const U=[3n,1n],V=[247n,-489n];
for(const [k,o] of wire){
 const p=sm(M,o),r=sm(M,add(o,U));
 put(k,p,r,"upper",3);
 put(k,r,sub(r,sm(M,V)),"lower",0);
}
const circle=[];
for(let x=-65n;x<=65n;x++)for(let y=-65n;y<=65n;y++)if(x*x+y*y===4225n)circle.push([x,y]);
const centers=[[1n,2n],[1n,1n],[0n,1n],[0n,0n],[0n,-1n],[1n,-1n],[1n,-2n],[1n,-3n]];
const names=["B","A","E","D","E","A","B","A"];
const box=["BA","AE","ED","ED","AE","BA"];
const wick={BA:-1n,AE:1n,ED:-1n};
function foot(n,d,sc){
 return sm(base[n],add(sm(63n,d),sm(-sc*16n,per(d))));
}
for(let i=0;i<6;i++){
 const n=names[i], t=names[i+1], dir=sub(centers[i+1],centers[i]);
 const root=sm(M,centers[i]), end=sm(M,centers[i+1]);
 const departure=foot(n,dir,capOrient[n]),arrival=foot(t,neg(dir),capOrient[n]);
 const next=sub(centers[i+2],centers[i+1]);
 const target=foot(t,next,capOrient[t]), co=capOrient[t];
 check(co*det(arrival,target)>0n,"registered cap sector is not its proper oriented arc");
 const nodes=circle.map(x=>sm(base[t],x)).filter(x=>co*det(arrival,x)>0n&&co*det(x,target)>0n);
 nodes.sort((a,b)=>sgn(-co*det(a,b)));
 const path=[arrival,...nodes,target].map(x=>add(end,x));
 put("J",add(root,departure),path[0],box[i],capOrient[n]===wick[box[i]]?2:1);
 for(let j=1;j<path.length;j++)put("J",path[j-1],path[j],"cap "+t,1);
}
function orbitPt(x,y,d){
 const u=mod(x,2n*M*d),v=mod(y,2n*M*d);
 const u1=mod(-u,2n*M*d),v1=mod(-v,2n*M*d);
 const [a,b]=u<u1||u===u1&&v<=v1?[u,v]:[u1,v1];
 const g=gcd(gcd(a,b),d);
 return str([a/g,b/g,d/g]);
}
const segs=Object.values(face).flat(),crossings=[],seen=new Set(), endpoint=[];
for(let i=0;i<segs.length;i++)for(let j=i;j<segs.length;j++){
 const P=segs[i],Q=segs[j],Pdir=sub(P.b,P.a),Qdir=sub(Q.b,Q.a);
 for(const k of [-1n,1n]){
  const qa=sm(k,Q.a),qb=sm(k,Q.b),v=sm(k,Qdir);
  let d=det(Pdir,v),s=sgn(d);
  const lo=P.a.map((_,r)=>divCeil(min(P.a[r],P.b[r])-max(qa[r],qb[r]),2n*M));
  const hi=P.a.map((_,r)=>divFloor(max(P.a[r],P.b[r])-min(qa[r],qb[r]),2n*M));
  for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++){
   if(i===j&&k===1n&&x===0n&&y===0n)continue;
   const delta=sub(add(qa,sm(2n*M,[x,y])),P.a);
   let a=det(delta,v),b=det(delta,Pdir);
   if(!s){
    if(b===0n){
     const q0=dot(delta,Pdir),q1=q0+dot(v,Pdir),d0=dot(Pdir,Pdir);
     const r=min(d0,max(q0,q1))-max(0n,min(q0,q1));
     check(r<=0n,"positive collinear overlap "+[P.k,P.i,Q.k,Q.i,s,x,y]);
     if(r===0n){
       const genuine=P.k===Q.k&&((Q.i===P.i&&((P.k==="A"||P.k==="B")&&k===-1n))||Q.i===P.i+1||P.i===0&&Q.i===face[P.k].length-1);
       check(genuine,"false collinear endpoint "+[P.k,P.i,Q.k,Q.i,k,x,y]);
     }
    }
    continue;
   }
   const dd=d*BigInt(s); a*=BigInt(s); b*=BigInt(s);
   if(a<0n||a>dd||b<0n||b>dd)continue;
   if(a===0n||b===0n||a===dd||b===dd){
     const cyclicEdges=P.k===Q.k&&(Q.i===P.i+1||P.i===0&&Q.i===face[P.k].length-1);
     check(cyclicEdges&&(a===0n||a===dd)&&(b===0n||b===dd),"false endpoint crossing "+[P.k,P.i,Q.k,Q.i,a,b,dd,s,x,y]);
     endpoint.push([P.k,P.i,Q.k,Q.i]);
     continue;
   }
   const orb=orbitPt(P.a[0]*dd+Pdir[0]*a,P.a[1]*dd+Pdir[1]*a,dd);
   check(!seen.has(orb),"repeated or triple crossing "+orb);seen.add(orb);
   const selfBand=P.k==="J"&&Q.k==="J";
   check(P.h!==Q.h,"crossing within same height");
   if(selfBand)check(P.n===Q.n&&P.n in wick,"unexpected old knot crossing");
   const e0={k:P.k,i:P.i,pos:a,den:dd},e1={k:Q.k,i:Q.i,pos:b,den:dd};
   const first=P.h>Q.h;
   crossings.push({above:first?e0:e1,below:first?e1:e0,sign:first?s:-s});
  }
 }
}
const compare=(a,b)=>a.i-b.i||sgn(a.pos*b.den-b.pos*a.den);
const event={A:[],B:[],J:[]};const signed={},counts={};
for(let i=0;i<crossings.length;i++){
 const q=crossings[i],co=[q.above.k,q.below.k].sort().join("");
 counts[co]=(counts[co]||0)+1; signed[co]=(signed[co]||0)+q.sign;
 event[q.above.k].push({...q.above,u:false,id:i,s:q.sign});
 event[q.below.k].push({...q.below,u:true,id:i,s:q.sign});
}
for(const ev of Object.values(event))ev.sort(compare);
check(JSON.stringify(signed)==='{"AA":24,"AB":-46,"AJ":0,"BB":24,"BJ":0,"JJ":-1}',"unexpected signed rows "+JSON.stringify(signed));

const P=11;
const norm=n=>(n%P+P)%P;
function pm(m){
 const a=m.map(norm),k=a.find(x=>x);
 check(k!==undefined,"invalid projective matrix");
 return k>5?a.map(x=>norm(-x)):a;
}
const unit=[1,0,0,1];
function mul(m,n){
 const [a,b,c,d]=m,[e,f,g,h]=n;
 return pm([a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h]);
}
const inv=([a,b,c,d])=>pm([d,-b,-c,a]);
function power(a,n){if(n<0){a=inv(a);n=-n;}let b=unit;for(;n;n>>=1,a=mul(a,a))if(n&1)b=mul(b,a);return b;}
const show=d=>JSON.stringify(d);
const data=[[12,44,[2,1,1,1]],[44,12,[5,0,7,9]]];
const cert=[];
for(const [a0,b0,j] of data){
 const raw={A:[0,1,10,1],B:[0,2,5,10],J:j};
 for(const [a,b,c,d] of Object.values(raw))check(norm(a*d-b*c)===1,"determinant");
 const mer=Object.fromEntries(Object.entries(raw).map(([k,m])=>[k,pm(m)]));
 const cur={...mer},W={A:unit,B:unit,J:unit},above=[];
 const stage=[["A",event.A.filter(g=>g.i===0)],["B",event.B.filter(g=>g.i===0)],
              ["J",event.J],["A",event.A.filter(g=>g.i===1)],["B",event.B.filter(g=>g.i===1)]];
 let total=0;
 for(const [k,ev] of stage)for(const g of ev){
  if(!g.u){check(!above[g.id],"overcrossing visited twice");above[g.id]=cur[k];}
  else {
   check(above[g.id],"missing overcrossing at "+g.id);
   const h=g.s===1?above[g.id]:inv(above[g.id]);
   cur[k]=mul(mul(inv(h),cur[k]),h);
   W[k]=mul(W[k],h);
   total++;
  }
 }
 check(total===crossings.length,"unvisited crossings");
 for(const k of Object.keys(mer))check(str(cur[k])===str(mer[k]),"closing meridian at "+k);
 const ell=Object.fromEntries(Object.keys(mer).map(k=>[k,mul(W[k],power(mer[k],-signed[k+k]))]));
 const filled={A:mul(power(mer.A,a0),ell.A),B:mul(power(mer.B,b0),ell.B),J:mul(mer.J,power(ell.J,-2))};
 for(const m of Object.values(filled))check(str(m)===str(unit),"nontrivial fill slope");
 check(str(mer.A)!==str(unit),"trivial witness");
 cert.push({a0,b0,mer,W,ell,filled});
}
const audit={foxrows,counts,signed,endpoint:endpoint.length,segments:Object.fromEntries(Object.entries(face).map(([k,v])=>[k,v.length])),cert};
check(Object.values(counts).reduce((x,y)=>x+y,0)===5361&&audit.endpoint===74,"exact total counts");
if(typeof console!=="undefined")console.log(JSON.stringify(audit,null,2));else text(JSON.stringify(audit,null,2));
