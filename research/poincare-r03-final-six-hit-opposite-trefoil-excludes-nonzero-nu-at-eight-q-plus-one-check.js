
const limit=36,L1=6; 
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function isPrime(p){for(let u=2;u*u<=p;u++)if(p%u===0)return false;return p>=2}
for(let q=2;q<=2;q++){
 const D=24*q+1;let p=500000+((1-500000)%D+D)%D;while(!isPrime(p))p+=D;
 const mod=x=>(x%p+p)%p;
 function pw(a,n){let b=1;while(n){if(n%2)b=mod(b*a);a=mod(a*a);n=Math.floor(n/2)}return b}
 let z;for(let j=2;j<p;j++){z=pw(j,(p-1)/D);let k=1,o;for(o=1;o<=D;o++){k=mod(k*z);if(k===1)break;}if(o===D)break;}
 const roots=[],vt=[];for(let j=1;j<=D/2;j++)if(gcd(j,D)===1){const w=mod(pw(z,j)+pw(z,D-j));roots.push(w);vt.push(mod(2+mod(w*w)*w-3*w));}
 const a0=roots.map(w=>mod(1+w)), b0=[...a0], c0=roots.map((w,j)=>mod(w*a0[j]));
 let seen=0,test2=0; const secondNorm=[]; const surviving=[];
 function test(x,y,a){
  if(x*x+x*y+y*y>limit)return;
  seen++;
  let n=1;for(const a_j of a)n=mod(n*a_j);
  if(n!==1&&n!==p-1)return;test2++;
  let r=1;for(let j=0;j<a.length;j++){const d=mod(2-vt[j]*mod(a[j]*a[j]));let P0=1,P1=d;for(let i=2;i<q;i++)[P0,P1]=[P1,mod(d*P1-P0)];r=mod(r*P1);}
  secondNorm.push([x,y,x*x+x*y+y*y,n,r]);
  if(r===1||r===p-1)surviving.push([x,y]);
 }
 const first=(a,b,c)=>a.map((a_j,j)=>mod(b[j]*c[j]-a_j));
 const second=(a,b,c)=>a.map((a_j,j)=>mod(a_j*c[j]-b[j]));
 function dfs(x0,y0,x1,y1,a,b,c){
  const x=x0+x1,y=y0+y1;
  if(Math.abs(x)+Math.abs(y)>L1)return;
  test(x,y,c);
  dfs(x,y,x1,y1,c,b,first(a,b,c));
  dfs(x0,y0,x,y,a,c,second(a,b,c));
 }
 test(1,0,a0);test(0,1,a0);
 dfs(1,0,0,1,a0,b0,c0);
 if(seen!==13||test2!==5||surviving.length)throw Error('wrong actual thirteen slopes');
 const expected=[[1,0,1,500388,173659],[0,1,1,500388,173659],[1,1,3,500388,296500],[1,2,7,1,23198],[2,1,7,1,23198]];
 if(JSON.stringify(secondNorm)!==JSON.stringify(expected))throw Error('wrong exact unit residues');
 console.log(JSON.stringify({q,p,n:seen,firstUnitCandidates:test2,secondNorm,surviving}));
}
const squares=[];
for(let s=3;s<=34;s++){
 const v=4*s**4-52*s**3+244*s**2-456*s+229;
 if(v<=0)continue;
 for(let j=1;j*j<=v;j++)if(j*j===v)squares.push([s,v]);
}
if(JSON.stringify(squares)!=="[[5,49],[9,4225]]")throw Error("wrong discriminants");
if(!(31**7*6>25**8))throw Error("wrong trace cutoff");
console.log(JSON.stringify({squares}));
