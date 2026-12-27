// Exact double-prefix marked Alexander test (Node / V8, no packages).
// Explicit controls: 17, 18, 22, 24. New tested orders: 26, 28, 33, 42, 48, 60.
const orders=[17,18,22,24,26,28,33,42,48,60];
const gcd=(a,b)=>b===0?a:gcd(b,a%b);
const mod=(n,p)=>((n%p)+p)%p;
function inverseDifference(p, i, target){
  const N=BigInt(p);
  if(target.reduce((a,b)=>a+b,0n)!==0n) throw Error("nonzero augmentation");
  const v=Array(p).fill(0n);
  for(let k=1;k<p;k++) v[k*i%p]=v[(k-1)*i%p]-target[k*i%p];
  const sum=v.reduce((a,b)=>a+b,0n);
  const A=v.map(a=>N*a-sum);
  if(A.some((a,k)=>A[mod(k-i,p)]-a!==N*target[k])) throw Error("prefix recurrence");
  return A;
}
function supportedPolynomial(B,p){
  if(B.reduce((a,b)=>a+b,0n)!==1n) throw Error("normalization");
  if(B.some((x,k)=>x!==B[mod(-k,p)])) return null;
  const e=[];
  for(let j=Math.floor(p/2);j>=1;j--){
    if(B[j]===0n) continue;
    const coefficient=(e.length%2?-1n:1n);
    const multiplicity=(2*j===p?2n:1n);
    if(B[j]!==coefficient*multiplicity) return null;
    e.push(j);
  }
  if(e.length<2 || e[0]<Math.max(5,Math.ceil((p+2)/4)) || e[0]>Math.floor(p/2)
      || e[1]!==e[0]-1 || B[0] !== (e.length%2?-1n:1n)) return null;
  return e;
}
const rows=[];
for(const p of orders){
  const P=BigInt(p), P2=P*P, units=[];
  for(let i=1;2*i<p;i++) if(gcd(i,p)===1) units.push(i);
  const target=Array(p).fill(0n);target[0]=1n;target[1]=-2n;target[2]=1n;
  let shifts=0;
  const hits=[];
  for(let a=0;a<units.length;a++){
    const i=units[a],Y=inverseDifference(p,i,target);
    for(let b=a;b<units.length;b++){
      const j=units[b],W=inverseDifference(p,j,Y);
      for(const eps of [-1n,1n]) for(let u=0;u<p;u++){
        shifts++;
        const N=W.map((_,k)=>eps*W[mod(k-u,p)]+P);
        if(N.some(x=>x%P2!==0n)) continue;
        const B=N.map(x=>x/P2), E=supportedPolynomial(B,p);
        if(!E) continue;
        if(B.some((v,k)=>v-B[mod(k-i,p)]-B[mod(k-j,p)]+B[mod(k-i-j,p)]
          !== eps*target[mod(k-u,p)])) throw Error("literal convolution check");
        hits.push({E,i,j,u,eps:Number(eps)});
      }
    }
  }
  rows.push({p,units,shifts,hits});
}
if(typeof console!=="undefined") console.log(JSON.stringify(rows,null,2));
else text(rows);
