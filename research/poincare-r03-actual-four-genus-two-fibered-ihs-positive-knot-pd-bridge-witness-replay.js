// Actual PD Wirtinger diagram coloring witness, not Fox 3-coloring.
// Input CASES is JSONL with actual name, pd, color; it uses only name,pd.
// The exact PD convention has under passages (a,c) and over strand (b,d).
// Standard bridging theorem arXiv:1705.03108 Thm 1.3 applies.
for (const line of CASES.trim().split("\n")) {
 const row=JSON.parse(line), PD=JSON.parse(row.pd), n=PD.length;
 let d=Array.from({length:2*n+1},(_,i)=>i);
 function root(x){while(d[x]!==x)x=d[x];return x}
 for(const [a,b,c,e] of PD){
  if(c!==a%(2*n)+1||(b%(2*n)+1!==e&&e%(2*n)+1!==b))throw Error("Actual crossing orientations");
  let x=root(b),y=root(e); d[y]=x;
 }
 const roots=[...new Set(Array.from({length:2*n},(_,i)=>root(i+1)))].sort((a,b)=>a-b);
 if(roots.length!==n)throw Error("Actual arc count");
 const X=PD.map(([a,b,c,e])=>[roots.indexOf(root(a)),roots.indexOf(root(b)),roots.indexOf(root(c))]);
 function test(ms){
  let m=ms,L=[];
  while(true){
   let prev=m;
   for(let j=0;j<X.length;j++){
    const [a,b,c]=X[j];if(!(m>>b&1))continue;
    if((m>>a&1)&&!(m>>c&1)){m|=1<<c;L.push([j,c,a,b])}
    else if((m>>c&1)&&!(m>>a&1)){m|=1<<a;L.push([j,a,c,b])}
   }
   if(m===prev)return m===(1<<n)-1?L:null;
  }
 }
 let found=false;
 for(let k=1;k<=3&&!found;k++){
  for(let m=1;m<1<<n;m++){
   if(m.toString(2).replace(/0/g,"").length!==k)continue;
   const L=test(m);if(L===null)continue;
   const seed=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
   console.log(JSON.stringify({name:row.name,k,seed,proof:L,X}));found=true;break;
  }
 }
 if(!found)throw Error("No genuine <=3 seed witness for "+row.name);
}
