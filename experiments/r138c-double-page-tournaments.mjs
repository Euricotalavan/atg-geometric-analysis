// Exact finite check for strict double-page incidence tournaments.
// n <= 6 keeps every outgoing adjacency row within a JS integer bit mask.
function* permutations(xs) {
  if (xs.length === 0) { yield []; return; }
  for (let i=0; i<xs.length; ++i)
    for (const tail of permutations(xs.filter((_,j)=>j!==i)))
      yield [xs[i], ...tail];
}
function checkTournament(rows) {
  for (let i=0;i<rows.length;i++) {
    if ((rows[i]>>i)&1) throw Error("self arrow");
    for(let j=i+1;j<rows.length;j++)
      if (((rows[i]>>j)&1)+((rows[j]>>i)&1)!==1) throw Error("not a tournament");
  }
}
function findOrders(rows) {
  checkTournament(rows);
  let examined=0, accepted=0;
  for(const ascending of permutations(rows.map((_,i)=>i))) {
    examined++;
    const rank=Array(rows.length);
    ascending.forEach((v,i)=>{rank[v]=i;});
    const edges=(a,b)=>rank[a]>rank[b] ? (rows[a]>>b)&1 : (rows[b]>>a)&1;
    let live=ascending;
    while(live.length) {
      const remove=live.find(v=>{
        const degree=live.reduce((d,w)=>d+(w===v?0:edges(v,w)),0);
        return degree===0||degree===live.length-1;
      });
      if(remove===undefined) break;
      live=live.filter(v=>v!==remove);
    }
    if(!live.length) accepted++;
  }
  return {examined,accepted};
}
const n6=findOrders([22,44,24,49,34,5]);
if(n6.examined!==720||n6.accepted!==0) throw Error("six-page negative control failed");
const pairs=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
let accepted5=0;
for(let t=0;t<(1<<pairs.length);t++) {
  const rows=Array(5).fill(0);
  pairs.forEach(([i,j],k)=>{ if((t>>k)&1)rows[i]|=1<<j; else rows[j]|=1<<i; });
  if(findOrders(rows).accepted) accepted5++;
}
if(accepted5!==1024) throw Error("five-page positive exhaustive check failed");
console.log(JSON.stringify({sixPageWitness:n6,fivePageTournamentsAccepted:accepted5}));
