// Exact outward interval certificate; Node >=18. Series computed after division by r².
const D=10n**24n;
const I=x=>BigInt(x)*D;
const UP=(a,b)=>(a+b-1n)/b;
const loM=(a,b)=>a*b/D, hiM=(a,b)=>UP(a*b,D);
const iv=(i,j)=>[i,j??i], add=([a,b],[c,d])=>[a+c,b+d], mul=([a,b],[c,d])=>[loM(a,c),hiM(b,d)];
function rootLo(a) {
  let t=1n<<BigInt(Math.ceil(a.toString(2).length/2));
  for(;;) {const u=(t+a/t)>>1n;if(u>=t)return t;t=u;}
}
// Bound normalized cosh: Ψ(r,w)= Σ_{k>=1} w² (r²w²)^{k-1}/(2k)!.
function psi(r,w){
  const w2=[loM(w,w),hiM(w,w)], z=mul([loM(r,r),hiM(r,r)],w2);
  let term=[w2[0]/2n,UP(w2[1],2n)], sum=term.slice();
  for(let k=2n;k<=32n;k++){const m=mul(term,z), b=(2n*k-1n)*(2n*k);term=[m[0]/b,UP(m[1],b)];sum=add(sum,term);}
  // Next ratio <64/(65*66), subsequent ratios even smaller, as r<=2 and w<=4.
  sum[1]+=2n*UP(hiM(term[1],z[1]),65n*66n);
  return sum;
}
function rhs(r,a,b){
  const P=psi(r,I(a)), Q=psi(r,I(b));
  return add(add(P,Q),mul([loM(r,r),hiM(r,r)],mul(P,Q)));
}
function bound(r,want,lb,ub,lower){
  let a=lb,b=ub;
  for(let i=0;i<35;i++){
    const q=(a+b)>>1n; const val=psi(r,q);
    if(lower){if(val[1]<=want)a=q;else b=q;}
    else {if(val[0]>=want)b=q;else a=q;}
  }return lower?a:b;
}
function wire(r0,r1,a,b,parent){
  const [,rhi]=rhs(r1,a,b),[rlo]=rhs(r0,a,b);
  const low=bound(r1,rlo,parent[0],parent[1],true);
  const high=bound(r0,rhi,parent[0],parent[1],false);
  return [low,high];
}
function cert([l,L],[j,J],[h,H]){
  const q=j-I(2), k=I(4)-H;
  const elo=loM(l,l)-I(2), ehi=hiM(L,L)-I(2);
  if(q<=0n||k<=0n||elo<=0n)return false;
  const t=k+rootLo((loM(k,k)+elo)*D/2n);
  return 2n*loM(q,t)+loM(q,q)>I(1)+ehi;
}
let passed=0, split=0, maxDepth=0;
const stack=[[D/32n,2n*D,[[D,2n*D],[2n*D,3n*D],[2n*D,4n*D]],0]];
while(stack.length){
 const [a,b,prev,dep]=stack.pop();
 const v=[wire(a,b,1,1,prev[0]),wire(a,b,1,2,prev[1]),wire(a,b,2,2,prev[2])];
 if(cert(...v)){passed++;maxDepth=Math.max(maxDepth,dep);continue;}
 if(dep>=28)throw Error("undecided at "+[a,b]);
 split++;const m=(a+b)>>1n;stack.push([a,m,v,dep+1],[m,b,v,dep+1]);
}
console.log({range:"[1/32,2]",passed,split,maxDepth,precision:"10^-24"});
