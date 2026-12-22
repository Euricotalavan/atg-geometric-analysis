// R162 supplement: exact Q54 angle-rank and Cramer ratios for an explicit positive depth floor.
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

const ratioCeil=[119,148,143,157,21,16,2308];
for(const collapse of [-1,0,1,2,3,4,5,6]){
const HCEIL=collapse<0?'.005':'.25';
const wires=[[0,2],[0,5],[1,2],[1,4],[2,4],[2,5],collapse===6?[1,6]:[2,6]];

const H=I(HCEIL), HI=d.map((_,i)=>i===collapse?I('.001'):H), L=d.map((di,i)=>sqrt(add(sq(di),sq([0n,HI[i][1]]))));
const dx=d.map((di,i)=>add(neg(X[i]),div(sq([0n,HI[i][1]]),add(L[i],di)))); // L_i-lambda
const scAt=a=>{const e=exp([a,a]);return div(sub(e,div(O,e)),[2n*a,2n*a]);};
const K=X.map((u,i)=>X.map((v,j)=>{
 if(i===j)return null;
 const a=atoi(sub(dx[i],dx[j]))[0], b=sqrt(add(sq(sub(u,v)),sq(add(HI[i],HI[j]))))[1];
 if(a<=0n||b<a)throw Error("sinhc bounds");
 const sc=[scAt(a)[0],scAt(b)[1]];
 const xa=sub(O,sq(exp(neg(L[i])))), xb=sub(O,sq(exp(neg(L[j]))));
 const num=mul(I(4),mul(exp(neg(add(dx[i],dx[j]))),mul(mul(L[i],L[j]),sc)));
 const phiMax=add(div(HI[i],d[i]),div(HI[j],d[j]));
 const sf=sub(O,div(sq(phiMax),I(24))), af=div(O,sqrt(sub(O,sq(div(phiMax,T)))));
 return mul(sqrt(div(num,mul(xa,xb))),[sf[0],af[1]]);
}));
function det(A){
 const memo=new Map();
 function go(i,mask){
  if(mask===0)return O;if(memo.has(mask))return memo.get(mask);
  let ans=Z,p=0;
  for(let j=0;j<A.length;j++)if(mask&(1<<j)){
   const u=A[i][j];
   if(u[0]!==0n||u[1]!==0n){
    const v=mul(u,go(i+1,mask^(1<<j)));
    ans=add(ans,p%2?neg(v):v);
   }
   p++;
  }
  memo.set(mask,ans);return ans;
 }
 return go(0,(1<<A.length)-1);
}

let min=null,signed=0,maxRatio=O[1];
for(let S=0;S<32;S++){
 const sg=[-1,...[0,1,2,3,4].map(i=>(S>>i)&1?1:-1)];sg.splice(a,0,0);
 const Kstar=X.map((_,i)=>i===a?Z:sg[i]===1?K[i][a]:neg(K[i][a]));
 const R=wires.map(([i,j])=>[0,1].map(s=>{
  const r=Array(7).fill(Z),v=s?K[i][j]:neg(K[i][j]);
  r[i]=sub(Kstar[i],v);r[j]=sub(neg(Kstar[j]),pg[i]===pg[j]?neg(v):v);
  r[a]=sub(Kstar[i],Kstar[j]);return r;
 }));
 for(let seq=0;seq<128;seq++){
  const seven=R.map((rr,i)=>rr[(seq>>i)&1]); 
  if(collapse<0){
   const d=det(seven), m=d[0]>0n?d[0]:d[1]<0n?-d[1]:0n;
   if(m<=f('217000000'))throw Error('singular all-depth small '+S+' '+seq);
   if(min===null||m<min)min=m;
   signed++;
   continue;
  }
  const rows=seven.map(r=>r.filter((_,j)=>j!==collapse));
  let margin=0n, winner=-1;
  for(let q=0;q<7;q++){
   const D=det(rows.filter((_,j)=>j!==q)), m=D[0]>0n?D[0]:D[1]<0n?-D[1]:0n;
   if(m>margin){margin=m;winner=q;}
  }
  if(margin<=0n)throw Error('singular or insufficient interval '+S+' '+seq);
  const selected=rows.filter((_,j)=>j!==winner), skipped=seven.filter((_,j)=>j!==winner).map(r=>r[collapse]);
  for(let j=0;j<6;j++){
   const replaced=selected.map((r,i)=>r.map((u,k)=>k===j?skipped[i]:u));
   const ratio=div(atoi(det(replaced)),[margin,margin])[1];
   if(ratio>maxRatio)maxRatio=ratio;
  }
  if(min===null||margin<min)min=margin;
  signed++;
 }
}
if(collapse>=0 && maxRatio>=f(ratioCeil[collapse]))throw Error('ratio ceiling');
console.log(JSON.stringify({signed,collapse:collapse+1,heightCeiling:HCEIL,minDet:Number(min)/1e54,maxRatio:Number(maxRatio)/1e54}));
}
