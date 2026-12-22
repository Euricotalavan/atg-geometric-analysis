// R163: exact finite Euclidean-book angular separation on the guarded 25-wire box.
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




const range=(s,r='.000001')=>[f(s)-f(r),f(s)+f(r)];
const X=[I(-1),...['-.4915870922931583','2.327027660045367','-4.154877197887842','-7.439661218284473','-4.965148934835604','-1.525621980238431'].map(s=>range(s))];
const lambda=range('15.384615384615385'), d=X.map(x=>sub(lambda,x));
const pg=[0,1,2,3,2,1,0],a=3;

const HCEIL='.50';
const wires=[[0,2],[0,5],[1,2],[1,4],[2,4],[2,5],[2,6]];

const H=I(HCEIL), HI=d.map(()=>H), L=d.map((di,i)=>sqrt(add(sq(di),sq([0n,HI[i][1]]))));
const dx=d.map((di,i)=>add(neg(X[i]),div(sq([0n,HI[i][1]]),add(L[i],di)))); // L_i-lambda
const scAt=a=>{const e=exp([a,a]);return div(sub(e,div(O,e)),[2n*a,2n*a]);};
const K=X.map((u,i)=>X.map((v,j)=>{
 if(i===j)return null;

 const loEll=sq(atoi(sub(dx[i],dx[j]))), loD=add(sq(sub(u,v)),sq(mul(pg[i]===pg[j]?O:T,H)));
 const fLo=sqrt(div(add(loEll,sq(sub(u,v))),T))[0], ellUp=sqrt(loEll)[1], dUp=sqrt(loD)[1];
 if(fLo<=0n||dUp<ellUp)throw Error("sinhc bounds");
 const m=sqrt(div(add([loEll[1],loEll[1]],[loD[1],loD[1]]),T))[1];
 const sc=[scAt(fLo)[0],div(add(add(scAt(ellUp),scAt(dUp)),mul(T,scAt(m))),I(4))[1]];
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


function solve(A,rhs){
 const n=A.length;
 A=A.map((r,i)=>[...r,rhs[i]]);
 for(let j=0;j<n;j++){
  let p=j;for(let i=j+1;i<n;i++)if(Math.abs(A[i][j])>Math.abs(A[p][j]))p=i;
  [A[j],A[p]]=[A[p],A[j]];
  if(Math.abs(A[j][j])<1e-24)return null;
  for(let i=j+1;i<n;i++){const rr=A[i][j]/A[j][j];for(let k=j;k<=n;k++)A[i][k]-=rr*A[j][k];}
 }
 let x=Array(n).fill(0);
 for(let i=n-1;i>=0;i--){let b=A[i][n];for(let j=i+1;j<n;j++)b-=A[i][j]*x[j];x[i]=b/A[i][i];}
 return x;
}
function certificate(seven){
 const M=seven.map(r=>r.map(z=>Number(z[0]+z[1])/2e54)), n=M.length;
 const tr=Array.from({length:n},(_,i)=>M.map(r=>r[i]));
 const c=solve(tr,M.map(()=>1)); if(!c||c.some(t=>!Number.isFinite(t)||Math.abs(t)>1000))return null;
 const r=c.map(x=>I(x.toFixed(14)));
 const margins=tr.map((_,j)=>seven.reduce((a,v,i)=>add(a,mul(r[i],v[j])),Z)[0]);
 return margins.reduce((x,y)=>x<y?x:y);
}

function improve(seven,its=3000){
 const n=seven.length, cols=7, scales=seven.map(r=>Math.max(...r.map(z=>Math.max(Math.abs(Number(z[0])/1e54),Math.abs(Number(z[1])/1e54)))));
 const aa=seven.map((r,i)=>r.map(z=>[Number(z[0])/(1e54*scales[i]),Number(z[1])/(1e54*scales[i])]));
 let w=Array(n).fill(0);
 for(let ix=0;ix<its;ix++){
  let best=Infinity,p=-1;
  for(let j=0;j<cols;j++){
   let val=0;for(let i=0;i<n;i++)val+=w[i]*aa[i][j][w[i]<0?1:0];
   if(val<best){best=val;p=j;}
  }
  if(best>=0.125){
   const r=w.map((x,i)=>I((x/scales[i]).toFixed(14)));
   const margins=aa[0].map((_,j)=>seven.reduce((a,v,i)=>add(a,mul(r[i],v[j])),Z)[0]);
   const m=margins.reduce((x,y)=>x<y?x:y);
   if(m>0n)return m; else return null;
  }
  let a=aa.map((row,i)=>row[p][w[i]<0?1:0]), v=a.reduce((x,y)=>x+y*y,0);
  if(!(v>0))return null;
  for(let i=0;i<n;i++)w[i]+=(1-best)*a[i]/v;
 }
 return null;
}
let trial={count:0,invertible:0,cone:0,remaining:[]}, min=null;
for(let S=0;S<32;S++){
 const sg=[-1,...[0,1,2,3,4].map(i=>(S>>i)&1?1:-1)];sg.splice(a,0,0);
 const Kstar=X.map((_,i)=>i===a?Z:sg[i]===1?K[i][a]:neg(K[i][a]));
 const R=wires.map(([i,j])=>[0,1].map(s=>{
  const r=Array(7).fill(Z),v=s?K[i][j]:neg(K[i][j]);
  r[i]=sub(Kstar[i],v);r[j]=sub(neg(Kstar[j]),pg[i]===pg[j]?neg(v):v);
  r[a]=sub(Kstar[i],Kstar[j]);return r;
 }));
 for(let seq=0;seq<128;seq++){
  const seven=R.map((rr,i)=>rr[(seq>>i)&1]); trial.count++;
  const mm=certificate(seven);
  if(mm!==null&&mm>0n){trial.cone++;if(min===null||mm<min)min=mm;continue;}
  const imp=improve(seven);if(imp!==null){trial.imp=(trial.imp||0)+1;if(min===null||imp<min)min=imp;continue;}
  const D=det(seven);if(D[0]>0n||D[1]<0n){trial.invertible++;continue;}

  const extra=[[0,1],[1,6],[4,5],[4,6],[5,6]];
  let success=null;
  for(let w=0;w<extra.length;w++){
   const [i,j]=extra[w];
   const ok=[0,1].map(s=>{
    const r=Array(7).fill(Z),v=s?K[i][j]:neg(K[i][j]);
    r[i]=sub(Kstar[i],v);r[j]=sub(neg(Kstar[j]),pg[i]===pg[j]?neg(v):v);
    r[a]=sub(Kstar[i],Kstar[j]);
    return improve([...seven,r],12000);
   });
   if(ok.every(m=>m!==null)){
     for(const z of ok)if(min===null||z<min)min=z;
     success=[w];break;
   }
  }
  if(success){trial.extra=(trial.extra||[]).concat([[S,seq,success[0]]]);continue;}

  const extraOptions=extra.map(([i,j])=>[0,1].map(s=>{
   const r=Array(7).fill(Z),v=s?K[i][j]:neg(K[i][j]);
   r[i]=sub(Kstar[i],v);r[j]=sub(neg(Kstar[j]),pg[i]===pg[j]?neg(v):v);
   r[a]=sub(Kstar[i],Kstar[j]);
   return r;
  }));
  let minAll=null, failed=[];
  for(let mask=0;mask<(1<<extra.length);mask++){
   const z=improve([...seven,...extraOptions.map((rows,i)=>rows[(mask>>i)&1])],12000);
   if(z===null)failed.push(mask);else if(minAll===null||z<minAll)minAll=z;
  }
  if(!failed.length){
   if(min===null||minAll<min)min=minAll;
   trial.all=(trial.all||[]).concat([[S,seq]]);continue;
  }
  trial.remaining.push([S,seq,failed]);
 }
}
if(trial.count!==4096 || trial.remaining.length!==0 || min===null || min<=f('.002'))
 throw Error('coverage or strict coefficient margin failed: '+JSON.stringify(trial));
console.log(JSON.stringify({checked:trial.count, midpoint:trial.cone, repair:trial.imp, byOneExtra:trial.extra.length, byFiveExtras:trial.all.length, minExactColumnMargin:Number(min)/1e54}));