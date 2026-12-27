// R654 exact six-vertex nonroot necessary doubled-matching register.
// No hypothetical realization. Positions 1..12 in the actual preserved R path.
// Target labels 0,..,5 are A1,Y,X,B1,B2,A2 from the actual folded-core theorem.
const word=[0,1,2,3,0,3,4,5,4,1,2,5];
const Y=[0,1,2,3,4,5],pos=Y.map(y=>word.flatMap((x,i)=>x===y?[i+1]:[]));
function match(a){
 if(!a.length)return [[]];
 let out=[];
 for(let j=1;j<a.length;j++)
  for(let m of match(a.slice(1,j).concat(a.slice(j+1))))
   out.push([[a[0],a[j]],...m]);
 return out;
}
const cross=(a,b)=>a[0]<b[0]&&b[0]<a[1]&&a[1]<b[1]||
                   b[0]<a[0]&&a[0]<b[1]&&b[1]<a[1];
const rows=[];
for(let unmatched of [[],...Y.flatMap(a=>Y.filter(b=>a<b).map(b=>[a,b]))]){
 let rest=Y.filter(y=>!unmatched.includes(y)),tested=0,planar=0,good=[];
 for(let m of match(rest))for(let k=0;k<(1<<m.length);k++){
  tested++;
  let e=[];
  for(let j=0;j<m.length;j++){
   let [a,b]=m[j];
   for(let i=0;i<2;i++)
    e.push([pos[a][i],pos[b][i^(k>>j&1)]].sort((x,y)=>x-y));
  }
  if(e.some((a,i)=>e.slice(i+1).some(b=>cross(a,b))))continue;
  planar++;
  // For each unmatched target, one occurrence has the actual R-boundary arm.
  // A paired edge cuts off the interval strictly between its two endpoints.
  if(unmatched.some(y=>pos[y].every(p=>e.some(([a,b])=>a<p&&p<b))))continue;
  let adj=e.filter(([a,b])=>b-a===1);
  if(!adj.length)throw Error("no guaranteed adjacent actual segment");
  good.push({m,k,e,adj});
 }
 rows.push({unmatched,tested,planar,good});
 console.log(JSON.stringify(rows.at(-1)));
}
console.log(JSON.stringify({word,pos,totals:rows.reduce((a,r)=>{a.tested+=r.tested;a.planar+=r.planar;a.good+=r.good.length;return a},{tested:0,planar:0,good:0})}));
