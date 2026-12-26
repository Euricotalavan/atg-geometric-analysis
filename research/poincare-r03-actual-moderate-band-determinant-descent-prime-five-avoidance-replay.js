// Exact finite check: both unit-square cosets, primes 7 <= p < 149,
// and the only exceptional higher prime powers 7^2, 11^2.
function mod(x,m){return ((x%m)+m)%m}
function isPrime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
function good(h,m){
  const descent1=6*h<m && mod(m-12*h,5)!==0;
  const descent2=3*h>m && 2*h<m && mod(h,5)!==0;
  return descent1 ? "low" : descent2 ? "high" : null;
}
function run(){
  const rows=[];
  const primeCases=[];
  for(let p=7;p<149;p++)if(isPrime(p))primeCases.push([p,p]);
  const cases=primeCases.concat([[7,49],[11,121]]);
  for(const [p,m] of cases){
    const sqp=new Set();
    for(let u=1;u<p;u++)sqp.add(mod(u*u,p));
    let nonresidue=2;
    while(sqp.has(nonresidue))nonresidue++;
    const witnesses=[];
    for(const b of [1,nonresidue]){
      let witness=null;
      for(let u=1;u<m;u++){
        if(u%p===0)continue;
        const q=mod(b*u*u,m);
        const h=Math.min(q,m-q);
        const direction=good(h,m);
        if(!direction)continue;
        const after=direction==="low"?Math.abs(m-12*h):Math.abs(12*h-5*m);
        if(!(after>0&&after<m&&after%5!==0&&after%2===1))throw Error("bad witness");
        witness={b,u,h,direction,after};
        break;
      }
      if(!witness)throw Error("missing witness: "+JSON.stringify({p,m,b}));
      witnesses.push(witness);
    }
    rows.push({p,m,witnesses});
  }
  return {primeCases:primeCases.length,higherCases:2,cosets:2*rows.length,rows};
}
module.exports={run};
