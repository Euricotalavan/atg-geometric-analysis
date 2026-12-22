// R165: sharp 25-of-28 on the fixed finite R164 hyperbolic eight-label table, for literal books with <=4 pages.

const S=10n**54n;
function f(s){s=String(s);if(s.startsWith('-'))return-f(s.slice(1));const [a,b='']=s.split('.');return BigInt(a||0)*S+BigInt(b.padEnd(54,'0'))}
const I=x=>[f(x),f(x)],Z=I(0),O=I(1),T=I(2);
const D=(a,b)=>(a-(a<0n?b-1n:0n))/b, U=(a,b)=>-D(-a,b);
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-b,-a],sub=(a,b)=>add(a,neg(b));
function mul([a,b],[c,d]){const p=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);return [D(p[0],S),U(p[3],S)]}
function div([a,b],[c,d]){if(c<=0n)throw Error('positive divisor');return[D(a*S,a<0n?c:d),U(b*S,b<0n?d:c)]}
function sq([a,b]){if(a>=0n)return mul([a,b],[a,b]);if(b<=0n)return mul([-b,-a],[-b,-a]);return[0n,U(a*a>b*b?a*a:b*b,S)];}
function isqrt(n){if(n<0n)throw Error('square root');if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){const y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
const sqrt=([a,b])=>[isqrt(a*S),isqrt(b*S)+1n];
const atoi=([a,b])=>a>=0n?[a,b]:b<=0n?[-b,-a]:[0n,(-a>b?-a:b)];
function exp([a,b]){
 if(b<0n)return div(O,exp([-b,-a]));
 if(a<0n)return [exp([a,a])[0],exp([b,b])[1]];
 if(b>26n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=168;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(169));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}


const center=["3.121481253051550348400764761344368945021438463959612642","-3.709809355019062148219478020278689272282600035232237258","0.805166093381382405176709084738146572851918779977723363","-2.358374984638095097237844261156704895150915539455433640","0.125496807743994374557453963851118590014278435016326340","-9.335019636684047971157064111657376327054843022363558964","3.100037768127768243349176566487532850945514144507815235","-12.385589691574485035551253545419024254234620381963363972","4.144211104812800295696174033423185440403653040464689997","-9.792257902713721788732890334262721519361574221704204920","3.258040635389151272155255180666872059432956709500654174","3.234838584932315168111940750714359248955772803553771571"];

const rad=f('.00000000000000000001'),X=center.map(x=>[f(x)-rad,f(x)+rad]);
const P=[[I(-1),X[0]],...Array.from({length:5},(_,i)=>X.slice(1+2*i,3+2*i)),[I('-.84'),X[11]]];
const lambda=I(50), hub=2, pg=[0,1,2,3,2,1,0], R=sq(sq(sq(sq(exp(I('-6.25'))))));
const L=P.map(([x,h])=>sqrt(add(sq(sub(lambda,x)),sq(h))));
const delta=P.map(([x,h],i)=>sub(div(sq(h),add(L[i],sub(lambda,x))),x));
const ya=exp(neg(delta[hub]));
const omit=new Set([6,15,36]);
function DB2(i,j){
 if(i===j)return Z;
 if(i===7||j===7)return sq(L[Math.min(i,j)]);
 const a=P[i],b=P[j],u=sub(a[0],b[0]),g=pg[i]===pg[j]?sub(a[1],b[1]):add(a[1],b[1]);
 return add(sq(u),sq(g));
}
const H=P.map((_,i)=>{
 if(i===hub)return [Z,ya];
 const cz=cosh(sqrt(DB2(i,hub))),w=exp(delta[i]),B=add(w,div(R,w));
 const den=sub(B,mul(T,mul(R,mul(ya,cz)))),y=div(sub(O,mul(R,sq(ya))),den);
 const v=neg(sqrt(sub(mul(T,mul(ya,mul(y,sub(cz,O)))),sq(sub(y,ya)))));
 return [v,y];
});
const Q=H.map(([v,y])=>[v,add(sq(v),sq(y))]);
const det3=(a,b,c)=>sub(mul(sub(b[0],a[0]),sub(c[1],a[1])),mul(sub(c[0],a[0]),sub(b[1],a[1])));
const am=A=>A[0]>0n?A[0]:A[1]<0n?-A[1]:0n;
let hmin=null, emin=null, hcount=0,ecount=0;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
 const [[v,Y],[w,Zz]]=[Q[i],Q[j]], A=det3([Z,O],[v,mul(Y,R)],[w,mul(Zz,R)]),a=am(A);
 if(emin===null||a<emin)emin=a;ecount++;
 for(let k=j+1;k<7;k++){
  const b=am(det3(Q[i],Q[j],Q[k]));
  if(hmin===null||b<hmin)hmin=b;hcount++;
 }
}
if(hcount!==35||ecount!==21||hmin<=f('.00000000094')||emin<=f('.000687'))throw Error('noncollinearity');
function detg(M){
 const [[a,b,c],[d,e,g],[h,i,j]]=M;
 return add(sub(mul(a,sub(mul(e,j),mul(g,i))),mul(b,sub(mul(d,j),mul(g,h)))),mul(c,sub(mul(d,i),mul(e,h))));
}

function hypCosh(i,j){
 const [v,y]=H[i],[w,z]=H[j];
 return add(O,div(add(sq(sub(v,w)),sq(sub(y,z))),mul(T,mul(y,z))));
}
function acoshEnclosure(target) {
 if(target[0]<=f(1))throw Error("not strictly positive");
 function scalar(c) {
  let a=0n,b=f(24);
  if(cosh([b,b])[0]<=c)throw Error("acosh initial upper");
  for(let i=0;i<130;i++){
   const x=(a+b)/2n,v=cosh([x,x]);
   if(v[1]<c)a=x;else if(v[0]>c)b=x;else break;
  }
  if(b-a>=f(".000000000000000000000000000001"))throw Error("acosh angular bracket too wide");
  return[a,b];
 }
 return [scalar(target[0])[0],scalar(target[1])[1]];
}
const eList=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)eList.push([i,j]);
const ed=(a,b)=>eList.findIndex(([i,j])=>a===i&&b===j);
const missIndices=eList.filter(([i,j])=>omit.has(10*i+j));
const actualSq=new Map(missIndices.map(([i,j])=>[10*i+j,sq(acoshEnclosure(hypCosh(i,j)))]));
function DD(i,j){
 if(i>j)return DD(j,i);
 return actualSq.get(10*i+j)??DB2(i,j);
}
const allWalls=[],unknown=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const q=[i,j,k,l],b=q.slice(1);
 const G=b.map(u=>b.map(v=>div(sub(add(DD(i,u),DD(i,v)),DD(u,v)),T)));
 const m=am(detg(G));
 let bits=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)bits|=1<<ed(q[i],q[j]);
 if(m>0n)allWalls.push([q,bits,m]);else unknown.push(q);
}

const extset=[0,1,3,5,6],z=P.map(([x,h])=>[x,neg(h)]);
let colMin=null;
for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){
 const M=am(det3(z[extset[a]],z[extset[b]],z[extset[c]]));
 if(colMin===null||M<colMin)colMin=M;
}
const rn=[];
for(const [i,j] of missIndices){
 const base=add(sq(sub(z[i][0],z[j][0])),sq(sub(z[i][1],z[j][1])));
 const wr=div(sub(DD(i,j),base),I(4)), rr=div(wr,mul(P[i][1],P[j][1]));
 rn.push(rr);
 if(rr[0]<=f(1)&&rr[1]>=f(1))throw Error("requires outlier ratio distinct from one");
}
const ratioBounds=[['.0050','.0052'],['1.08','1.081'],['.9997','.9998']];
if(colMin<=f('.0634')||rn.some(([a,b],i)=>a<=f(ratioBounds[i][0])||b>=f(ratioBounds[i][1])))throw Error("geometric guard");
console.log(JSON.stringify({minFTriple:Number(colMin)/1e54,ratios:rn.map(r=>r.map(x=>Number(x)/1e54))}));

const lab=q=>q.map(i=>i+1).join('');
if(allWalls.length!==65 || allWalls.some(z=>z[2]<=f('3.9')) ||
   JSON.stringify(unknown.map(lab))!=='["1358","2358","3458","3568","3578"]')throw Error("fixed table Gram guards");
const anchor=[2,4,7];
if(am(det3(P[2],P[4],[lambda,Z]))<=f('1'))throw Error("frozen Euclidean anchor triangle");
const masks=new Set(),counts=[0,0,0,0],maxmask=(1<<28)-1;
function nonPlanarForAssignment(h,q){
 const m=h[q[0]]|h[q[1]]|h[q[2]]|h[q[3]],p=m&(m-1);
 return !(p&(p-1)); // wall forbidden if <=2 positive pages
}
function membership(a,i,j) {return a[i]>0&&a[j]===a[i];}
const glabel=z=>z.map(v=>v+1);
for(let g=0;g<5**8;g++){
 let code=g,a=[],r=0;
 for(let j=0;j<8;j++){
   const v=code%5;code=(code/5)|0;
   if(v>r+1){a=[];break;} // unique first-appearance numbering of open pages; include <4
   if(v>r)r=v;
   a.push(v);
 }
 if(a.length!==8)continue;
 const h=a.map(x=>x?1<<x:0),req=[];
 for(const [q,b] of allWalls)if(nonPlanarForAssignment(h,q))req.push(b);
 const head=req.length?req[0]:maxmask;
 for(let w=head;w;){
   const lo=w&-w,i=31-Math.clz32(lo);w-=lo;
   let free=maxmask^lo;
   for(const b of req)if(!(b&lo))free&=b;
   for(;free;){
     const lo2=free&-free,j=31-Math.clz32(lo2);free-=lo2;
     if((head&lo2)&&j<i)continue;
     const A=eList[i],B=eList[j],bads=[...A,...B];
     if(new Set(bads).size!==4||bads.some(x=>anchor.includes(x)))
       throw Error("mask not disjoint within F");
     masks.add([lab(A),lab(B)].sort().join('+'));
     const e=extset.find(x=>!bads.includes(x));
     const n=p=>a.filter(x=>x===p).length;
     const eq=(u,v)=>membership(a,u,v);
     const pairAlone=b=>eq(...b)&&n(a[b[0]])===2;
     const solo=[0,1,2].find(j=>{const X=anchor.filter((_,k)=>j!==k);return pairAlone(X);});
     const spine=a.map((p,i)=>p===0?i:-1).filter(i=>i>=0);
     let type=-1;
     if(spine.length===1 && anchor.includes(spine[0]) && pairAlone(anchor.filter(x=>x!==spine[0])) &&
         pairAlone(A)&&pairAlone(B)&&a[e]>0&&n(a[e])===1)type=0;
     if(spine.length===0){
       if(solo!==undefined&&pairAlone([anchor[solo],e])&&pairAlone(A)&&pairAlone(B))type=1;
       if(anchor.every(v=>a[v]===a[anchor[0]])&&n(a[anchor[0]])===3&&pairAlone(A)&&pairAlone(B)&&n(a[e])===1)type=2;
       if(solo!==undefined&&n(a[e])===1){
         const Cc=anchor[solo],triple=(M,O)=>n(a[Cc])===3&&M.every(i=>eq(Cc,i))&&pairAlone(O);
         if(triple(A,B)||triple(B,A))type=3;
       }
     }
     if(type<0)throw Error("unclassified incidence "+a.join('')+" "+JSON.stringify(glabel(bads)));
     counts[type]++;
   }
 }
}
if(masks.size!==15 || JSON.stringify(counts)!=='[45,45,15,90]')throw Error("ostensible classification coverage");
console.log(JSON.stringify({intactHyperbolicGramWalls:allWalls.length,canonicalCountByType:counts,
 minGramWall:Number(allWalls.map(a=>a[2]).reduce((x,y)=>x<y?x:y))/1e54,allMasks:[...masks].sort()}));
