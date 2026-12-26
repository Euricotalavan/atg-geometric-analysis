// Exact finite diagnostic for actual splice torsion register, terminal denominators 4, 8, 9.
// No package dependencies. Ordinary JS; all coefficient sums use arbitrary precision BigInt.
// Parameter bound: each unordered positive coprime torus pair 2<=x<y<=12;
// unordered pair-of-pairs (i<=k), all four labelled product sign choices;
// h=|LU-1|<=1200; a=h>0 orientation; all unit j in [1,h-1] satisfying b*j*j=sign(LU-1)*U mod h.
// Some equivalent labelled rows are kept, intentionally. No arbitrary untested order claim.
function mod(a,p){return (a%p+p)%p;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function inv(a,p){
  let [r,s]=[p,mod(a,p)], [x,y]=[0,1];
  while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y];}
  if(r!==1)throw new Error("inverse of nonunit");
  return mod(x,p);
}
// Multiply exact cyclic vector by S_len(t^stride) in Z[t]/(t^p-1).
function convolve(v,len,stride,p){
  if(len<1||len>=p||gcd(stride,p)!==1)throw new Error("bad factor");
  let out=Array(p),sum=0n;
  for(let k=0;k<len;k++)sum+=v[mod(-k*stride,p)];
  let i=0;out[0]=sum;
  for(let k=1;k<p;k++){
    let next=mod(i+stride,p);
    sum+=v[next]-v[mod(i-(len-1)*stride,p)];
    out[next]=sum;i=next;
  }
  const V=v.reduce((a,b)=>a+b,0n),W=out.reduce((a,b)=>a+b,0n);
  if(W!==V*BigInt(len))throw new Error("augmentation mismatch");
  if(out.some(z=>typeof z!=="bigint"))throw new Error("missing slots");
  return out;
}
function inspect(c,d,u,v,b,j){
  const L=c*d,U=u*v,h=Math.abs(L*U-1),kappa=Math.sign(L*U-1);
  const numerator=[inv(b,h),j,mod(L*j,h)];
  const denominator=[mod(c*j,h),mod(d*j,h),mod(u*L*j,h),mod(v*L*j,h)];
  let co=Array(h).fill(0n);co[0]=1n;
  for(const e of numerator)co=convolve(co,e,1,h);
  for(const e of denominator)co=convolve(co,inv(e,h),e,h);
  let lo=co[0],hi=co[0];
  for(const x of co){if(x<lo)lo=x;if(x>hi)hi=x;}
  const range=hi-lo;
  if(range>2n)return {status:"range",range:String(range)};
  const B1=co.reduce((a,b)=>a+b,0n),diff=1n-BigInt(kappa)*B1;
  if(diff%BigInt(h)!==0n)throw new Error("linking augmentation congruence fails");
  const shift=diff/BigInt(h);
  const cent=co.map(x=>BigInt(kappa)*x+shift);
  if(cent.reduce((a,b)=>a+b,0n)!==1n)throw new Error("centered augmentation fails");
  if(cent.some(x=>x< -1n||x>1n))return {status:"center",range:String(range)};
  const nz=[];
  for(let i=0;i<h;i++)if(cent[i]!==0n)nz.push(i);
  let wrap=[],maxGap=0;
  for(let i=0;i<nz.length;i++){
    let j=(i+1)%nz.length, gap=mod(nz[j]-nz[i],h);
    if(nz.length===1)gap=h;
    maxGap=Math.max(maxGap,gap);
    if(cent[nz[i]]===cent[nz[j]])wrap.push({i,j,gap,value:cent[nz[i]]});
  }
  // First obtain the optimistic breadth irrespective of which gap must be the positive wrap.
  const optimistic=h-maxGap;
  if(BigInt(b)*BigInt(optimistic-1)>BigInt(h))return {status:"breadth",range:String(range),optimistic};
  // Actual positive monic staircase must have exactly one cyclic same-sign adjacency, and it is +,+.
  if(wrap.length!==1||wrap[0].value!==1n)return {status:"alternation",range:String(range),optimistic};
  const breadth=h-wrap[0].gap;
  if(breadth%2!==0||BigInt(b)*BigInt(breadth-1)>BigInt(h))
    return {status:"markedBreadth",range:String(range),optimistic,breadth};
  // This is the alignment whose first coefficient is immediately after the unique positive wrap.
  const aligned=Array.from({length:breadth+1},(_,i)=>cent[mod(nz[wrap[0].j]+i,h)]);
  if(aligned[0]!==1n||aligned[breadth]!==1n||aligned.some((x,i)=>x!==aligned[breadth-i]))
    return {status:"reciprocity",range:String(range),optimistic,breadth};
  // A genuine final hyperbolic fibre in the nonstandard source row has genus at least three.
  if(breadth<6)return {status:"genus",range:String(range),optimistic,breadth};
  return {status:"survives",range:String(range),optimistic,breadth};
}
const pairs=[];
for(let c=2;c<=12;c++)for(let d=c+1;d<=12;d++)if(gcd(c,d)===1)pairs.push([c,d]);
const status={},ranges={},denoms={},survivors=[];
let tested=0,parameterPairs=0,signPairs=0,denomRows=0;
for(let i=0;i<pairs.length;i++)for(let j=i;j<pairs.length;j++){
  parameterPairs++;
  for(const [s,t] of [[1,1],[-1,-1],[1,-1],[-1,1]]){
    const [ca,d]=pairs[i],[ua,v]=pairs[j],c=s*ca,u=t*ua,L=c*d,U=u*v;
    const h=Math.abs(L*U-1),kappa=Math.sign(L*U-1);
    if(h>1200)continue;
    signPairs++;
    for(const b of [4,8,9]){
      if(gcd(b,h)!==1)continue;
      denomRows++;
      for(let j=1;j<h;j++){
        if(gcd(j,h)!==1||BigInt(kappa*U-b*j*j)%BigInt(h)!==0n)continue;
        tested++;
        const row=inspect(c,d,u,v,b,j);
        status[row.status]=(status[row.status]||0)+1;
        ranges[row.range]=(ranges[row.range]||0)+1;
        denoms[b]??={tested:0,survives:0};denoms[b].tested++;
        if(row.status==="survives"){denoms[b].survives++;survivors.push({c,d,u,v,L,U,h,b,j,...row});}
      }
    }
  }
}
if(Object.values(status).reduce((a,b)=>a+b,0)!==tested)throw new Error("count fails");
console.log({absolutePairs:pairs.length,parameterPairs,signPairs,denomRows,tested,status,ranges,denoms,survivors});
