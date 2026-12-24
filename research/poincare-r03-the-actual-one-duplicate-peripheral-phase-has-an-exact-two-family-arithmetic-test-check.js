/* Sanity replay for the proved marked two-family R/Z phase, not a general chart
   enumeration. Run node <file>. Test all widths and reflected phases for 2<=n<=80. */
"use strict";
const all=n=>Array.from({length:n},(_,i)=>i);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const inv=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase();
const inverse=w=>[...w].reverse().map(inv).join("");
const edge=(x,y)=>[x,y].sort().join(":");
const assert=(x,m)=>{if(!x)throw Error(m);};
function check(n,a,k) {
  const N=2*n,C=all(N), mod=x=>(x%N+N)%N;
  const corners=[0,a,n,n+a],K=new Set(corners);
  const family=i=>i%n<a;
  const P=i=>mod(a-1-i+(family(i)?n:0)), Q=i=>mod(k-i);
  const Pg=j=>mod(a-j+(family(j)?n:0)), Qg=j=>mod(k+1-j);
  const dup=corners.filter(j=>j<Qg(j)&&K.has(Qg(j))).length;
  if(dup!==1)return null;
  assert([n,mod(n+2*a)].includes(mod(k+1)),"unique duplicate phase");
  const seen=new Set(), endpointLengths=[];
  for(let i of C)if(!seen.has(i)){
    let j=i,len=0;while(!seen.has(j)){seen.add(j);len++;j=Q(P(j));}
    endpointLengths.push(len);
  }
  const G=Array.from({length:N+1},()=>[]);
  const add=(j,k)=>{G[j].push(k);G[k].push(j);};
  for(let j of C){
    if(K.has(j))add(j,N);
    else if(j<Pg(j)) add(j,Pg(j));
    if(j<Qg(j))add(j,Qg(j));
  }
  const U=new Set(), components=[];
  for(let i=0;i<=N;i++)if(!U.has(i)){
    const V=[i];U.add(i);
    for(let j=0;j<V.length;j++)for(let u of G[V[j]])if(!U.has(u)){U.add(u);V.push(u);}
    const rank=V.reduce((s,j)=>s+G[j].length,0)/2-V.length+1;
    components.push({root:V.includes(N),rank,fixed:V.filter(j=>j<N&&Qg(j)===j).length});
  }
  const actual=endpointLengths.length===2&&components.length===2
      &&components.some(z=>z.root&&z.rank===2&&z.fixed===0)
      &&components.some(z=>!z.root&&z.rank===0&&z.fixed===2);
  const expected=n%4===2&&gcd(a,n)===2;
  assert(actual===expected,"arithmetic/lift discrepancy: "+[n,a,k,components]);
  if(actual){
    const H="yxYX", start=mod((k+1)/2), positive=i=>mod(i-start)<n;
    const orbit=[],orig=[];let i=0;
    do{
      orbit.push(i);assert(i%2===0,"old plus parity");
      const c=family(i)?"x":"y",letter=i<n?c:inv(c),minus=P(i);
      assert(minus%2===1,"old minus parity");
      orig.push(letter+"t"+(positive(minus)?H:inverse(H))+"T");
      i=Q(minus);
    }while(i!==0);
    assert(orbit.length===n,"exact old single seam count");
    const w=orig.join(""),cycle=["x","y","X","t","Y","T"];
    const edges=new Set([...w].map((x,i)=>edge(x,inv(w[(i+1)%w.length]))));
    assert(cycle.every((x,i)=>edges.has(edge(x,cycle[(i+1)%6]))),"literal old Whitehead cycle");
    assert([..."xyt"].every(x=>[...w].filter(z=>z===x).length===[...w].filter(z=>z===inv(x)).length),"old abelianization");
  }
  return actual;
}
const summary={widthsAndPhases:0,uniqueDuplicate:0,physicalArithmeticPasses:0,passesByQ:{}};
for(let n=2;n<=80;n++)for(let a=1;a<n;a++)for(let k=1;k<2*n;k+=2){
  summary.widthsAndPhases++;const out=check(n,a,k);
  if(out!==null)summary.uniqueDuplicate++;
  if(out){summary.physicalArithmeticPasses++;summary.passesByQ[2*n]=(summary.passesByQ[2*n]||0)+1;}
}
console.log(JSON.stringify(summary,null,2));
