function closedRoster(P) {
  const key = Q => [Q[0][1], ...Q[1]];
  const best=[];
  for(let sw=0;sw<2;sw++)for(let s of [-1,1])for(let a=0;a<8;a++){
    let Q=[P[sw],P[1-sw]].map(w=>w.map(i=>(s*i+a+8)%8).sort((a,b)=>a-b));
    if(Q[0][0]===0&&[2,4].includes(Q[0][1]))best.push(key(Q));
  }
  best.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
  if(!best.length)throw Error("no representative");
  return best[0];
}
const Pairs=[];
for(let d of [2,4])for(let i=1;i<8;i++)for(let j=i+1;j<8;j++)if(i!==d&&j!==d&&(i-j)%2===0)Pairs.push([[0,d],[i,j]]);
const roster=Pairs.map(P=>({P,can:closedRoster(P)}));
function retained(x){return x.t[0]<=x.t[1]&&x.t[2]<=x.t[3]&&JSON.stringify([x.P[0][1],...x.P[1]])===JSON.stringify(closedRoster(x.P));}
function gauge(){const R=geom().records.filter(x=>x.grids.reduce((a,g)=>a+g.proper.length*(g.proper.length+1),0)<=10);return{n:R.length,tip:R.filter(x=>x.t[0]<=x.t[1]&&x.t[2]<=x.t[3]).length,roster,indices:R.map((x,i)=>retained(x)?i:-1).filter(i=>i>=0)};}
