// R164 independent Gram audit: all 21 nonspine pair distances from actual UHP coordinates.
// Seven distances to E are exact by the finite star reconstruction throughout the certified box.
// No use of equality of any of the 12 root residuals in the quartet calculation.
// For the analytic incidence finish, see atg-r164-any-25-analytic-incidence-proof.md.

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

// log(x)=2 atanh((x−1)/(x+1)); |w|<.34 makes the omitted tail
// no more than twice the first omitted term. Bounds are entirely integer-directed.
function logNear(x){
 const w=div(sub(x,O),add(x,O)),s=sq(w);if(atoi(w)[1]>=f('.34'))throw Error('log series range');
 let p=w,v=w;
 for(let n=1;n<48;n++){p=mul(p,s);v=add(v,div(p,I(2*n+1)));}
 const e=2n*atoi(div(mul(p,s),I(97)))[1];
 return [2n*(v[0]-e),2n*(v[1]+e)];
}
const ln2=logNear(T);
function lpoint(a){
 let X=[a,a],n=0;
 while(X[1]>2n*S){X=div(X,T);n++;}
 return add(logNear(X),mul(I(n),ln2));
}
function Log(x){return [lpoint(x[0])[0],lpoint(x[1])[1]]}
function inverseC(C){
 if(C[0]<=S)throw Error('positive range');
 return Log(add(C,sqrt(sub(sq(C),O))));
}
const DS=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>{
 if(i>j)return null;
 if(i===j)return Z;
 return j===7?DB2(i,j):sq(inverseC(cH(i,j)));
}));
const QQ=[],reported=[],uncertain=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const a=[i,j,k,l], b=a.slice(1), G=b.map(u=>b.map(v=>div(sub(add(DS[i][u],DS[i][v]),DS[Math.min(u,v)][Math.max(u,v)]),T)));
 const m=am(detg(G));if(m>0n){QQ.push(a);reported.push(m);}else uncertain.push(a);
}
if(QQ.length!==65||uncertain.length!==5)throw Error('wrong quartet count');
const m0=reported.reduce((a,b)=>a<b?a:b);
if(m0<=f(.1))throw Error('Gram determinant threshold '+m0);
console.log(JSON.stringify({all21ActualHyperbolicDistances:true,certificateCount:QQ.length,minAbsGramExact:String(m0),minAbsGram:Number(m0)/1e54,uncertain:uncertain.map(q=>q.map(i=>i+1))}));