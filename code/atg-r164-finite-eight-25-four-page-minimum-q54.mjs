// R164 addendum: exact noncollinearity and necessity of four pages without prescribed spine incidence.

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
const walls=[],others=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const a=[i,j,k,l];if(a.some((u,ii)=>a.slice(ii+1).some(v=>omit.has(10*u+v))))continue;
 const b=a.slice(1),G=b.map(u=>b.map(v=>div(sub(add(DB2(i,u),DB2(i,v)),DB2(u,v)),T)));
 const m=am(detg(G));
 if(m>0n)walls.push([a,m]);else others.push(a);
}
if(walls.length!==27||others.length!==5||walls.some(([a,m])=>m<=f(555)))throw Error('certified quartet Gram floor');
const short=[[1,2,3,4],[5,6,7,8],[1,2,5,8],[3,4,5,6],[2,3,7,8],[1,3,4,8],[1,3,5,6],[1,2,4,5],[1,2,4,8]].map(q=>q.map(i=>i-1));
for(const row of short)if(!walls.some(([a])=>a.every((u,i)=>u===row[i])))throw Error('short separator');
const survivors=Array(short.length).fill(0);
for(let g=0;g<4**8;g++){
 for(let k=0;k<short.length;k++){
  let m=0;for(const i of short[k])m|=1<<((g>>(2*i))&3);
  if((m&14)!==14)break;
  survivors[k]++;
 }
}
if(JSON.stringify(survivors)!=='[15360,3600,1680,744,300,78,24,6,0]')throw Error('3-page enumeration');
console.log(JSON.stringify({triplesOff:hcount,triplesSpine:ecount,minOrientedOff:Number(hmin)/1e54,minOrientedWithSpineScaled:Number(emin)/1e54,
 intactQuartets:walls.length+others.length,certifiedNonplanar:walls.length,remainingAssignmentsAfterEachOfNineQuartets:survivors}));
