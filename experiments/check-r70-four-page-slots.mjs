const edges=[[0,1,0],[2,3,0],[0,2,1],[1,3,1],[0,3,2],[1,2,2]];
// F_3, 1x1 matrices, all joint tags, including nonuniform type multiplicities.
const tags=Array.from({length:27},(_,i)=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)]);
let slotCount=0, coefficientCount=0, tupleCount=0;
for(const c of tags){
  const tau=1+((c[0]+c[1]+c[2])%3);
  const count=Array.from({length:4},()=>Array(27).fill(0));
  for(let s=0;s<3**6;s++){
    const t=Array.from({length:4},()=>Array(3).fill(-1));
    for(let j=0;j<edges.length;j++){
      const [i,h,k]=edges[j],p=Math.floor(s/3**j)%3,w=(c[k]*c[k])%3;
      const q=(w-p+3)%3;
      if((p+q)%3!==w) throw Error("coefficient");
      t[i][k]=p;t[h][k]=q;coefficientCount+=tau;
    }
    for(let i=0;i<4;i++)count[i][t[i][0]+3*t[i][1]+9*t[i][2]]+=tau;
    slotCount+=tau;
  }
  for(const row of count) for(const n of row){
    if(n!==27*tau) throw Error("local fiber size");
    tupleCount++;
  }
}
console.log({slotCount,coefficientCount,tupleCount});
