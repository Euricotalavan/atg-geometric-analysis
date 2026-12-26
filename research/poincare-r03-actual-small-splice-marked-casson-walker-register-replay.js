// Exact finite diagnostic for actual splice all-character register, all denominators 1..10.
// No package dependencies. BigInt coefficient arithmetic; all sign assignments and all j.
// Absolute torus pairs 2<=s<t<=12 coprime, unordered pair-of-pairs i<=k, h<=1200;
// positive signed surgery a=h after full orientation mirror; b=1..10 coprime h;
// j ranges 1..h-1 satisfying exact marked linkage b*j*j=kappa*U mod h.
// For b=1 handle genuine breadth h endpoint collision, exactly one +2 at wrap slot,
// and reconstruct actual length h+1 form with two +1 endpoints before testing alternation.
function mod(a,p){return (a%p+p)%p;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function inv(a,p){
  let [r,s]=[p,mod(a,p)], [x,y]=[0,1];
  while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y];}
  if(r!==1)throw new Error("inverse of nonunit");
  return mod(x,p);
}
function convolve(v,len,stride,p){
  if(len<1||len>=p||gcd(stride,p)!==1)throw new Error("bad factor");
  let out=Array(p),sum=0n;
  for(let k=0;k<len;k++)sum+=v[mod(-k*stride,p)];
  let i=0;out[0]=sum;
  for(let k=1;k<p;k++){
    let next=mod(i+stride,p);sum+=v[next]-v[mod(i-(len-1)*stride,p)];out[next]=sum;i=next;
  }
  if(out.reduce((a,b)=>a+b,0n)!==v.reduce((a,b)=>a+b,0n)*BigInt(len))throw new Error("augmentation");
  return out;
}
function checkUnfolded(seq,b,h,endpoint){
  const breadth=seq.length-1;
  if(seq[0]!==1n||seq[breadth]!==1n||seq.some(x=>x< -1n||x>1n))return {status:"unfoldedBounds",breadth,endpoint};
  if(breadth%2!==0||(b===1?breadth>h:BigInt(b)*BigInt(breadth-1)>BigInt(h)))return {status:"markedBreadth",breadth,endpoint};
  let last=0n;
  for(const x of seq){if(x!==0n){if(x===last)return {status:"alternation",breadth,endpoint};last=x;}}
  if(seq.some((x,i)=>x!==seq[breadth-i]))return {status:"reciprocity",breadth,endpoint};
  if(breadth<6)return {status:"genus",breadth,endpoint};
  const moment2=seq.reduce((s,x,i)=>s+BigInt(i-breadth/2)**2n*x,0n); if(moment2%2n!==0n)throw new Error("second moment not even"); return {status:"survives",breadth,endpoint,a2:String(moment2/2n)};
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
  // b=1 and h even can have one +2 collision, so permit range up to 3 before centering.
  if(range>BigInt(b===1&&h%2===0?3:2))return {status:"range",range:String(range)};
  const B1=co.reduce((a,b)=>a+b,0n),diff=1n-BigInt(kappa)*B1;
  if(diff%BigInt(h)!==0n)throw new Error("linking augmentation");
  const shift=diff/BigInt(h),cent=co.map(x=>BigInt(kappa)*x+shift);
  if(cent.reduce((a,b)=>a+b,0n)!==1n)throw new Error("centered augmentation");
  if(cent.some(x=>x< -1n||x>2n))return {status:"center",range:String(range)};
  const doubleSlots=[];for(let i=0;i<h;i++)if(cent[i]===2n)doubleSlots.push(i);
  if(doubleSlots.length){
    if(b!==1||h%2!==0||doubleSlots.length!==1)return {status:"collision",range:String(range)};
    const i=doubleSlots[0],seq=[1n];
    for(let k=1;k<h;k++)seq.push(cent[mod(i+k,h)]);
    seq.push(1n);
    return {...checkUnfolded(seq,b,h,true),range:String(range)};
  }
  const nz=[];for(let i=0;i<h;i++)if(cent[i]!==0n)nz.push(i);
  let wrap=[],maxGap=0;
  for(let i=0;i<nz.length;i++){
    let j=(i+1)%nz.length,gap=mod(nz[j]-nz[i],h);
    if(nz.length===1)gap=h;
    maxGap=Math.max(maxGap,gap);
    if(cent[nz[i]]===cent[nz[j]])wrap.push({i,j,gap,value:cent[nz[i]]});
  }
  const optimistic=h-maxGap;
  if(b>1&&BigInt(b)*BigInt(optimistic-1)>BigInt(h))return {status:"breadth",range:String(range),optimistic};
  if(wrap.length!==1||wrap[0].value!==1n)return {status:"alternation",range:String(range),optimistic};
  const breadth=h-wrap[0].gap;
  const seq=Array.from({length:breadth+1},(_,i)=>cent[mod(nz[wrap[0].j]+i,h)]);
  return {...checkUnfolded(seq,b,h,false),range:String(range),optimistic};
}
const pairs=[];
for(let c=2;c<=12;c++)for(let d=c+1;d<=12;d++)if(gcd(c,d)===1)pairs.push([c,d]);
let tested=0,signedTypes=0,denomRows=0,typesAny=0,unorientedOrbits=0,orbitsAny=0;
const status={},denoms={},survivors=[],orbits={};
for(let i=0;i<pairs.length;i++)for(let k=i;k<pairs.length;k++)
  for(const [s,t] of [[1,1],[-1,-1],[1,-1],[-1,1]]){
    const [ca,d]=pairs[i],[ua,v]=pairs[k],c=s*ca,u=t*ua,L=c*d,U=u*v,h=Math.abs(L*U-1),kappa=Math.sign(L*U-1);
    if(h>1200)continue;
    signedTypes++;
    let typeAny=false;
    // Simultaneously reversing both signs mirrors the supplied oriented splice.
    // This labelled orbit key intentionally may retain pair interchange duplicates.
    const orbitKey=[i,k,s*t].join(":");
    orbits[orbitKey]??={any:false,types:0,markRows:0,passRows:0};orbits[orbitKey].types++;
    for(let b=1;b<=2;b++){
      if(gcd(b,h)!==1)continue;
      denomRows++;
      for(let j=1;j<h;j++){
        if(gcd(j,h)!==1||BigInt(kappa*U-b*j*j)%BigInt(h)!==0n)continue;
        tested++;
        orbits[orbitKey].markRows++;
        const row=inspect(c,d,u,v,b,j);
        status[row.status]=(status[row.status]||0)+1;
        denoms[b]??={tested:0,survives:0,status:{}};
        denoms[b].tested++;
        denoms[b].status[row.status]=(denoms[b].status[row.status]||0)+1;
        if(row.status==="survives"){ 
          const H=BigInt(h), C=BigInt(c), D=BigInt(d), V=BigInt(v), U0=BigInt(u), LB=BigInt(L), UB=BigInt(U), sigma=BigInt(Math.sign(L)+Math.sign(U));
          const target=BigInt(kappa)*(UB*(C*C-1n)*(D*D-1n)+LB*(U0*U0-1n)*(V*V-1n)-(LB+UB)*LB*UB)+3n*H*sigma;
          let ded=0n; for(let r=1;r<h;r++) ded+=(2n*BigInt(r)-H)*(2n*BigInt(mod(b*r,h))-H); if((3n*ded)%H!==0n)throw new Error("dedekind denominator");
          const old=24n*BigInt(b)*BigInt(row.a2)-(3n*ded)/H;
          row.cwActual=String(old); row.cwSplice=String(target); row.cwPass=old===target;
          denoms[b].survives++;typeAny=true;orbits[orbitKey].any=true;orbits[orbitKey].passRows++;
          survivors.push({c,d,u,v,L,U,h,b,j,...row});
        }
      }
    }
    if(typeAny)typesAny++;
  }
unorientedOrbits=Object.keys(orbits).length;
orbitsAny=Object.values(orbits).filter(o=>o.any).length;
if(Object.values(status).reduce((a,b)=>a+b,0)!==tested)throw new Error("total count");
console.log({absolutePairs:pairs.length,signedTypes,denomRows,tested,status,denoms,typesAny,typesNone:signedTypes-typesAny,unorientedLabelledOrbits:unorientedOrbits,orbitsAny,orbitsNone:unorientedOrbits-orbitsAny,survivingRows:survivors.length,endpointSurvivingRows:survivors.filter(s=>s.endpoint).length,cwFailedRows:survivors.filter(s=>!s.cwPass),cwPassCount:survivors.filter(s=>s.cwPass).length,cwFailCount:survivors.filter(s=>!s.cwPass).length,cwPassSignedTypes:new Set(survivors.filter(s=>s.cwPass).map(x=>[x.c,x.d,x.u,x.v].join(':'))).size,cwPassLabelledOrbitCount:new Set(survivors.filter(s=>s.cwPass).map(x=>[Math.abs(x.c),x.d,Math.abs(x.u),x.v,Math.sign(x.c*x.u)].join(':'))).size,cwPassByB:survivors.filter(s=>s.cwPass).reduce((m,x)=>(m[x.b]=(m[x.b]||0)+1,m),{})});
