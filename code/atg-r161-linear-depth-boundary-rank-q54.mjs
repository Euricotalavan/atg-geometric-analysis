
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
 if(b>28n*S)throw Error('exp range');
 const x=[a,b];let t=O,v=O;
 for(let j=1;j<=168;j++){t=div(mul(t,x),I(j));v=add(v,t);}
 const err=div(mul(t,x),I(169));
 return[v[0],v[1]+2n*err[1]];
}
function cosh(x){x=atoi(x);return div(add(exp(x),exp(neg(x))),T);}



const range=(s,r='.000001')=>[f(s)-f(r),f(s)+f(r)];
const X=[I(-1),...['-.4915870922931583','2.327027660045367','-4.154877197887842','-7.439661218284473','-4.965148934835604','-1.525621980238431'].map(s=>range(s))];
const lambda=range('15.384615384615385'), d=X.map(x=>sub(lambda,x));
const pg=[0,1,2,3,2,1,0],a=3;
const wires=[[0,2],[0,5],[1,2],[1,4],[2,4],[2,5],[2,6]];
const K=X.map((u,i)=>X.map((v,j)=>{
 if(i===j)return null;
 const delta=atoi(sub(u,v)), sh=div(sub(exp(delta),exp(neg(delta))),T), sc=div(sh,delta),
    xa=sub(O,sq(exp(neg(d[i])))),xb=sub(O,sq(exp(neg(d[j])))),
    num=mul(I(4),mul(exp(add(u,v)),mul(mul(d[i],d[j]),sc)));
 return sqrt(div(num,mul(xa,xb)));
}));
function det(A){
 const memo=new Map();
 function go(i,mask){
  if(mask===0)return O;if(memo.has(mask))return memo.get(mask);
  let ans=Z,p=0;
  for(let j=0;j<7;j++)if(mask&(1<<j)){
   const u=A[i][j];
   if(u[0]!==0n||u[1]!==0n){
    const v=mul(u,go(i+1,mask^(1<<j)));
    ans=add(ans,p%2?neg(v):v);
   }
   p++;
  }
  memo.set(mask,ans);return ans;
 }
 return go(0,127);
}
let min=null,signed=0;
for(let S=0;S<32;S++){
 const sg=[-1,...[0,1,2,3,4].map(i=>(S>>i)&1?1:-1)];sg.splice(a,0,0);
 const Kstar=X.map((_,i)=>i===a?Z:sg[i]===1?K[i][a]:neg(K[i][a]));
 const R=wires.map(([i,j])=>[0,1].map(s=>{
  const r=Array(7).fill(Z),v=s?K[i][j]:neg(K[i][j]);
  r[i]=sub(Kstar[i],v);r[j]=sub(neg(Kstar[j]),pg[i]===pg[j]?neg(v):v);
  r[a]=sub(Kstar[i],Kstar[j]);return r;
 }));
 for(let seq=0;seq<128;seq++){
  const D=det(R.map((rr,i)=>rr[(seq>>i)&1]));
  const margin=D[0]>0n?D[0]:D[1]<0n?-D[1]:0n;
  if(margin<=f('278000000'))throw Error('singular or insufficient interval '+S+' '+seq+' '+D);
  if(min===null||margin<min)min=margin;
  signed++;
 }
}
console.log(JSON.stringify({signed,sampleLongitudeRadius:.000001,sampleSpineRadius:.000001,detUsefulLower:Number(min)/1e54}));
