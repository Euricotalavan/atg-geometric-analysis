// Exact rational arithmetic only. These are numeric control vectors, not chart existence tests.
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;return b?gcd(b,a%b):a}
function frac(n,d){if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
function add([a,b],[c,d]){return frac(a*d+c*b,b*d)}
function neg([a,b]){return[-a,b]}
function eq(a,b){return a[0]===b[0]&&a[1]===b[1]}
function str(a){return a[0].toString()+"/"+a[1].toString()}
function D(p,q,i){if(p===1n)return[0n,1n];return add(frac((2n*i+1n-p-q)**2n-p*q,4n*p*q),neg(D(q,p%q,i%q)))}
function inv(a,m){for(let x=1;x<m;x++)if(a*x%m===1)return x;throw Error("nonunit")}
function heightPolynomial(p,k,r){
 const A=new Set(Array.from({length:k},(_,i)=>i*inv(r,p)%p));
 let h=0,hs=[];for(let i=0;i<p;i++){hs.push(h);h+=k-(A.has(i)?p:0)}
 if(h!==0)throw Error("not closed");
 const m=Math.min(...hs),H=Math.max(...hs)-m;const B=Array(H+1).fill(0);
 for(const z of hs)B[z-m]++;
 const a=Array(H-p+2).fill(0);
 for(let x=0;x<a.length;x++){a[x]=B[x];for(let y=Math.max(0,x-p+1);y<x;y++)a[x]-=a[y]}
 for(let x=0;x<B.length;x++){let s=0;for(let y=Math.max(0,x-p+1);y<=Math.min(x,a.length-1);y++)s+=a[y];if(s!==B[x])throw Error("quotient check")}
 if(a.some((z,i)=>z!==a[a.length-1-i])||a.reduce((x,y)=>x+y,0)!==1)throw Error("normalization");
 return a;
}
function test(p,q,a){
 const g=(a.length-1)/2;if(!Number.isInteger(g)||2*g>p)throw Error("not strict integer control");
 const T=[];for(let i=0;i<p;i++){let s=Math.min(i,p-i),t=0;for(let k=s+1;k<=g;k++)t+=(k-s)*a[g+k];T.push(t)}
 const result=[];
 for(const Q of new Set([q,p-q])){
  const L=Array.from({length:p},(_,i)=>D(BigInt(p),BigInt(Q),BigInt(i)));
  const U=Array.from({length:p},(_,i)=>add(D(BigInt(p),1n,BigInt(i)),[-2n*BigInt(T[i]),1n]));
  const [x,y]=add(L.reduce(add,[0n,1n]),neg(U.reduce(add,[0n,1n])));
  const delta=frac(x,y*BigInt(p));const matches=[];
  for(let h=1;h<p;h++)if(gcd(BigInt(h),BigInt(p))===1n)for(let c=0;c<p;c++)
   if(U.every((u,i)=>eq(add(u,delta),L[(c+h*i)%p])))matches.push([h,c]);
  result.push({p,q:Q,g,delta:str(delta),matches});
 }
 return result;
}
return {
 trefoil:test(5,4,[1,-1,1]),
 planar22:test(22,3,heightPolynomial(22,5,3)),
 numerical11:test(11,3,heightPolynomial(11,4,3))
};