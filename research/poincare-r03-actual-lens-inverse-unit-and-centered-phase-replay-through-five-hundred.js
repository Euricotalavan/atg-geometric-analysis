// Node / standalone V8. Default complete exact scan, 17 <= p <= 500.
// Arithmetic: indices <= 500; all coefficient/invariant arithmetic is BigInt.
const mod=(n,p)=>((n%p)+p)%p;
function inverse(a,p) {
  let r=p,s=a,u=0,v=1;
  while(s){const q=Math.floor(r/s);[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}
  return r===1?mod(u,p):0;
}
function prefix(p,i,f){
  const P=BigInt(p),v=Array(p).fill(0n);
  if(f.reduce((a,b)=>a+b,0n)!==0n) throw Error("augmentation");
  let prev=0;
  for(let k=1;k<p;k++){const now=k*i%p;v[now]=v[prev]-f[now];prev=now;}
  const S=v.reduce((a,b)=>a+b,0n),A=v.map(x=>P*x-S);
  if(A.some((a,k)=>A[mod(k-i,p)]-a!==P*f[k])) throw Error("literal inverse");
  return A;
}
function analyze(p,lower=5){
  const P=BigInt(p),P2=P*P, c=Array(p).fill(0n);
  c[0]=1n;c[1]=-2n;c[2]=1n;
  let pairs=0,shifts=0;const hits=[];
  function dedNumerator(q) {
    let z=0n;
    for(let k=1;k<p;k++) z+=BigInt(2*k-p)*BigInt(2*(q*k%p)-p);
    return z;
  }
  const C1=dedNumerator(1);
  for(let i=1;2*i<p;i++){
    const v=inverse(i,p); if(!v) continue;
    const j=Math.min(v,p-v), eps=BigInt(j===v?1:-1);
    if(j<i) continue;
    pairs++;
    const W=prefix(p,j,prefix(p,i,c));
    if(W.some(x=>(eps*x+P)%P2!==0n)) throw Error("positive congruence false");
    const phase=mod(i+j-2,p), times=[];
    if(p%2)times.push(phase*((p+1)/2)%p);
    else if(phase%2===0)times.push(phase/2,phase/2+p/2);
    for(const u of times){
      shifts++;
      const B=W.map((_,k)=>(eps*W[mod(k-u,p)]+P)/P2);
      if(B.reduce((a,b)=>a+b,0n)!==1n||B.some((x,k)=>x!==B[mod(-k,p)]))
        throw Error("forced center");
      const E=[];let valid=true;
      for(let k=Math.floor(p/2);k>0;k--){if(B[k]===0n)continue;
        if(B[k]!==BigInt((E.length%2?-1:1)*(2*k===p?2:1))){valid=false;break;}
        E.push(k);
      }
      if(!valid||E.length<2||E[0]<Math.max(lower,Math.ceil((p+2)/4))||
        E[1]!==E[0]-1||B[0]!==BigInt(E.length%2?-1:1))continue;
      if(B.some((x,k)=>x-B[mod(k-i,p)]-B[mod(k-j,p)]+B[mod(k-i-j,p)]
         !==eps*c[mod(k-u,p)]))throw Error("literal convolution");
      const q=i*inverse(j,p)%p, S=dedNumerator(q);
      const d2=2n*E.reduce((n,k,l)=>n+(l%2?-1n:1n)*BigInt(k)**2n,0n);
      const C=-C1+4n*P*d2;
      hits.push({E,i,j,u,eps:Number(eps),q,d2:Number(d2),numerators:[String(C),String(S)],
        casson:C===S||C===-S});
    }
  }
  return {p,pairs,shifts,hits};
}

const result=Array.from({length:484},(_,i)=>analyze(17+i));
const zeroTorsion=result.filter(r=>!r.hits.length).map(r=>r.p);
const zeroCasson=result.filter(r=>!r.hits.some(h=>h.casson)).map(r=>r.p);
const counts=result.reduce((x,r)=>x.map((n,i)=>n+
  [r.pairs,r.shifts,r.hits.length,r.hits.filter(h=>h.casson).length][i]),[0,0,0,0]);
const checks=[18,19,20,21,22,23,24,102,138,228,348];
const answer={orders:result.length,pair_phase_torsion_Casson:counts,
  zeroTorsion,zeroCasson,selected:result.filter(r=>checks.includes(r.p))};
if(typeof console!=="undefined")console.log(JSON.stringify(answer,null,2));
else text(answer);
