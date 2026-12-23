// Exact finite replay of the symbolic proof's four degree-three coordinates.
// V8 or Node. Run unchanged; emits a checksum and fails on the first mismatch.
const assert=(ok,s)=>{if(!ok)throw Error(s);};
const inv=w=>[...w].reverse().map(s=>s===s.toLowerCase()?s.toUpperCase():s.toLowerCase()).join("");
const comm=(a,b)=>a+b+inv(a)+inv(b);
const ad=(a,w)=>a+w+inv(a);
const boundary=comm("t","u");
const C1="xr",C2=inv(boundary)+"tu";
const images={x:ad(C1,"X"),r:ad(C1,"R"),t:ad(C2,"T"),u:ad(C2,"U")};
const image=w=>[...w].map(c=>c===c.toLowerCase()?images[c]:inv(images[c.toLowerCase()])).join("");
const reduce=w=>{const a=[];for(const c of w){if(a.length&&a[a.length-1]===inv(c))a.pop();else a.push(c);}return a.join("");};
assert(reduce(image(comm("x","r")))==="xrXR","first boundary");
assert(reduce(image(boundary))==="tuTU","second boundary");
for(const c of "xrtu")assert(reduce(image(image(c)))===reduce(ad(c==="x"||c==="r"?comm("x","r"):inv(boundary),c)),"based square");
const cyc=w=>{let a=reduce(w);while(a.length>=2&&a[0]===inv(a[a.length-1]))a=a.slice(1,-1);return a;};
const conj=(w,v)=>{w=cyc(w);v=cyc(v);return w.length===v.length&&(w+w).includes(v);};
// Every homogeneous degree d<=3 coefficient of a product of exp(±A)
// has denominator dividing d!, hence divides 6. Store six times it.
const magnus=w=>{
  let M=new Map([["",6n]]);
  for(const c of w){
    const A=c.toUpperCase(),s=c===A?-1n:1n;
    const values=[6n,6n*s,3n,s];
    const N=new Map();
    for(const [v,a] of M)for(let i=0;i+v.length<=3;i++){
      const z=v+A.repeat(i), num=a*values[i];
      // Each individual summand denominator also divides (degree)!.
      assert(num%6n===0n,"denominator");
      N.set(z,(N.get(z)||0n)+num/6n);
    }
    M=N;
  }
  return M;
};
const get=(M,w)=>M.get(w)||0n;
let checksum=0n;
for(let p=1;p<=25;p++){
  const J="x".repeat(p)+"u"+"Xu".repeat(p)+"tUT".repeat(p+1);
  const M=magnus(image(J)+inv(J)), C=BigInt(p*(p+1)/2), m=BigInt(p+1);
  const sum=BigInt(p*(p+1)*(2*p+1)/6);
  assert([...M].every(([w,a])=>w===""||w.length===3||a===0n),"degree 1,2");
  const got=["XXR","TXU","XTU","XXU"].map(w=>get(M,w));
  const want=[0n,0n,6n*C,-6n*sum];
  assert(got.every((a,j)=>a===want[j]),"four coefficients at p="+p);
  assert(m*sum-C*C>0n,"obstruction");
  checksum+=m*sum-C*C;
}
const b=comm("Y","t"), yImage=ad("Yt","Y");
for(let a=1;a<=24;a++){
  const J=b.repeat(a)+ad("y",b), Jp=b.repeat(a)+ad(yImage,b), expected=b.repeat(a)+ad("Y",b);
  assert(conj(Jp,expected),"based minority image");
  assert(cyc(J).length===4*a+2&&cyc(Jp).length===4*a+2,"minority length");
  assert(conj(J,Jp)===(a===1),"minority forward exception");
}
const output={balanced:25,degree3Checksum:String(checksum),minority:24,exception:[1]};
if(typeof console!=="undefined")console.log(output);else text(output);