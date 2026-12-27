// R615 exact low-order lens Alexander cyclic replay.
// Run with node or any ES2020+ JS runtime after defining print.
const gcd=(a,b)=>b?gcd(b,a%b):a;
const orders=[22,24];
const rows=[];
for (const p of orders) {
  const mod=x=>((x%p)+p)%p;
  const units=[];
  for(let i=1;2*i<p;i++) if(gcd(i,p)===1) units.push(i);
  const signedShifts=new Map();
  for(let u=0;u<p;u++) for(const sign of [1,-1]){
    const a=Array(p).fill(0);
    a[u]=sign; a[mod(u+1)]=-2*sign; a[mod(u+2)]=sign;
    signedShifts.set(a.join(","),[u,sign]);
  }
  for(let g=Math.max(6,Math.ceil((p+2)/4));g<=Math.floor(p/2);g++){
    let tests=0;const hits=[];
    for(let mask=0;mask<2**(g-2);mask++){
      const e=[g,g-1];
      for(let k=g-2;k>0;k--) if((mask>>>(k-1))&1) e.push(k);
      const b=Array(p).fill(0);
      b[0]=(-1)**e.length;
      e.forEach((v,k)=>{const c=(-1)**k;b[mod(v)]+=c;b[mod(-v)]+=c;});
      for(let a=0;a<units.length;a++) for(let c=a;c<units.length;c++){
        const i=units[a],j=units[c];
        const d=b.map((v,k)=>v-b[mod(k-i)]-b[mod(k-j)]+b[mod(k-i-j)]);
        const hit=signedShifts.get(d.join(","));
        if(hit) hits.push({e,i,j,u:hit[0],sign:hit[1]});
        tests++;
      }
    }
    rows.push({p,g,tests,hits});
  }
}
if (typeof console!=="undefined") console.log(JSON.stringify(rows,null,2));
else text(rows);
