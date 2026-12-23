const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0)+(b[i]??0));
function mul(a,b){
 const c=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];
 return c;
}
const S=m=>Array.from({length:m},(_,i)=>(-1)**i);
const L=m=>Array.from({length:m-1},(_,i)=>i===0?0:(-1)**(i-1));
function polynomial(m,n,b,tau,N){
 const g=2*b-N, h=-b;
 const E=[1,0,-tau,0,2*tau-1,0,-tau,0,1],H=[0,0,h,0,g,0,h];
 const P=E.map((x,i)=>x-(H[i-1]??0)-(H[i+1]??0));
 return add(mul(mul(S(m),S(n)),P),
            mul(add(mul(L(m),S(n)),mul(S(m),L(n))),H));
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,n)=>((a%n)+n)%n;
const finite=[],stable=[];
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
for(let m=3;m<=31;m+=2)for(const b of [1,2])
for(const tau of (b===1?[0,1]:[-1,0]))for(let N=1;N<=7;N++){
 for(let n=m;n<=m+12;n+=2){
  const f=polynomial(m,n,b,tau,N),nz=f.filter(x=>x!==0);
  if(nz.some((x,i)=>x!==(-1)**i))continue;
  if(n===m+12)stable.push([m,b,tau,N]);
  const q=(m+n)/2,p=Math.abs(m*n-4*q*N);
  if(q>=9&&gcd(m,n)===1&&p>0&&p<3*q&&gcd(p,q)===1&&Math.abs(p-2*q)!==1)
   finite.push([m,n,b,tau,N,q,p]);
 }
}
if(!same(stable,[[3,1,1,1]])||!same(finite,[[7,11,1,1,2,9,5],[7,13,1,1,2,10,11]]))
 throw Error("coherence roster");
function casson(q,p,A){
 let ded=0;
 for(let j=1;j<q;j++)ded+=(2*j-q)*(2*mod(p*j,q)-q);
 return [-1,1].filter(e=>q*(4*q-1)*(2*q-1)+3*e*p*q-6*e*ded===12*q*A);
}
const long=[];
for(let q=9;q<=14;q++)if(gcd(q,3)===1){
 const p=2*q-9,A=14+q*(q-1)/2;
 if(casson(q,p,A).length)long.push(q);
}
if(long.length)throw Error("long candidate did not fail");
const survivors=[];
for(const [m,n,b,tau,N,q,p] of finite){
 const A=16-4*tau+(m*m+n*n-2)/8+q*N;
 const eps=casson(q,p,A);
 if(eps.length)survivors.push([q,p,A,eps]);
}
if(!same(survivors,[[9,5,51,[-1]]]))throw Error("short exact table");
const f=polynomial(7,11,1,1,2);
const exponents=f.flatMap((x,i)=>i>12&&x?[i-12]:[]);
if(f.length!==25||f[12]!==-1||!same(exponents,[2,4,5,7,8,11,12]))throw Error("surviving exact polynomial");
console.log(JSON.stringify({stable,finite,survivors,exponents}));
