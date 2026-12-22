// R164 addendum: four pages needed for any choice of 25 matching wires of this fixed hyperbolic table.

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

const am=A=>A[0]>0n?A[0]:A[1]<0n?-A[1]:0n;
function detg(M){
 const [[a,b,c],[d,e,g],[h,i,j]]=M;
 return add(sub(mul(a,sub(mul(e,j),mul(g,i))),mul(b,sub(mul(d,j),mul(g,h)))),mul(c,sub(mul(d,i),mul(e,h))));
}
const E=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)E.push([i,j]);
function cH(i,j){
 const [[v,y],[w,z]]=[H[i],H[j]];
 return add(O,div(add(sq(sub(v,w)),sq(sub(y,z))),mul(T,mul(y,z))));
}
function inverseC(C){
 if(C[0]<=O[1]||C[1]>=cosh(I(26))[0])throw Error('inverse domain');
 function invert(c,lo){
  let a=0n,b=f(26);
  for(let k=0;k<120;k++){
   const m=(a+b)/2n, h=cosh([m,m]);
   if(h[1]<c)a=m;
   else if(h[0]>c)b=m;
   else if(lo)b=m;else a=m;
  }
  return lo?a:b;
 }
 return [invert(C[0],true),invert(C[1],false)];
}
const DS=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>{
 if(i>j)return null;
 if(i===j)return Z;
 return omit.has(10*i+j)?sq(inverseC(cH(i,j))):DB2(i,j);
}));
const QQ=[],reported=[],uncertain=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const a=[i,j,k,l], b=a.slice(1), G=b.map(u=>b.map(v=>div(sub(add(DS[i][u],DS[i][v]),DS[Math.min(u,v)][Math.max(u,v)]),T)));
 const m=am(detg(G));if(m>0n){QQ.push(a);reported.push(m);}else uncertain.push(a);
}
if(QQ.length!==65||uncertain.length!==5||uncertain.some(q=>![2,4,7].every(i=>q.includes(i))))throw Error('wrong quartet count');
const m0=reported.reduce((a,b)=>a<b?a:b);
if(m0<=f('3.93'))throw Error('Gram determinant threshold '+m0);
const qbad=E.map(([i,j])=>QQ.map(q=>q.includes(i)&&q.includes(j)));
const allowed=QQ.map(q=>E.flatMap(([i,j],k)=>q.includes(i)&&q.includes(j)?[k]:[]));
function hit(T,k){
 if(!T.length)return [];if(!k)return null;
 for(const i of allowed[T[0]]){
   const a=hit(T.filter(j=>!qbad[i][j]),k-1);
   if(a)return [i,...a];
 }
 return null;
}
let survivor=0,first=null,masks=0;
for(let g=0;g<4**8;g++){
 const vals=Array.from({length:8},(_,i)=>(g>>(2*i))&3);
 masks++;
 const T=QQ.flatMap((q,i)=>{
  let m=0;for(const j of q)m|=1<<vals[j];
  return (m&14)!==14?[i]:[];
 });
 const h=hit(T,3);
 if(h){survivor++;if(!first)first={vals,omit:h.map(i=>E[i].map(j=>j+1)),countBad:T.length};}
}
if(masks!==65536||survivor!==0)throw Error('not all assignments excluded');
console.log(JSON.stringify({hyperbolicQuartets:QQ.length+uncertain.length,certifiedNonplanar:QQ.length,minAbsGram:Number(m0)/1e54,masks,survivor,uncertain:uncertain.map(q=>q.map(i=>i+1))}));
