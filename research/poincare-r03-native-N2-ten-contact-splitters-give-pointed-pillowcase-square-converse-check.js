
const inv=w=>[...w].reverse().map(x=>-x);
const red=(...parts)=>{let n=[];for(let x of parts.flat()){if(n.at(-1)===-x)n.pop();else n.push(x);}return n};
const spell=w=>w.map(a=>a>0?["","x","y"][a]:["","X","Y"][-a]).join("")||"1";
// half-integer f on the base line, y=-1/10.
function stems(p,m,level){
 const xy=[];
 for(let y=0;y<2*m;y++){const xx=level+p*y;if(xx%m===0)xy[y%2]=[xx/m,y]}
 return xy.map(([x,y])=>{
   let w=[];
   for(let k=0;k<y;k++){
      // y0=-1/10, f0=1/2. Along straight interpolation toward endpoint.
      const numerator=2*p*k*(10*y+1)+(10*(y-k))+2*level*(10*k+1);
      const denominator=2*m*(10*y+1);
      if(numerator%denominator===0) throw Error("hit puncture");
      let floor=Math.floor(numerator/denominator);
      w.push((k%2+1)*(floor%2===0?1:-1));
   }
   return red(w);
 })
}
function accepts(gens, letters, target){
 let n=1, adj=[], end=0;
 const add=(i,j,a)=>adj.push([i,j,a]);
 for(const lp of letters.concat([[]])){
  const p=end;
  for(const g of gens){
   let u=p;
   for(let k=0;k<g.length;k++){
    let v=k===g.length-1?p:n++;
    add(u,v,g[k]);add(v,u,-g[k]);u=v;
   }
  }
  for(const a of lp){let v=n++;add(end,v,a);end=v;}
 }
 const eb=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j));
 for(let change=true;change;){
  change=false;
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(eb[i][k])for(let j=0;j<n;j++)if(eb[k][j]&&!eb[i][j]){eb[i][j]=true;change=true;}
  for(const [s,t,a] of adj)for(const [u,v,b] of adj)if(a===-b&&eb[t][u]&&!eb[s][v]){eb[s][v]=true;change=true;}
 }
 let live=eb[0].slice();
 for(const a of target){
   let next=Array(n).fill(false);
   for(const [s,t,b] of adj)if(live[s]&&a===b)for(let v=0;v<n;v++)if(eb[t][v])next[v]=true;
   live=next;
 }
 return live[end];
}
let data=[];
for(const p of [1,2,3,4,6,7,8,9]){
 let ps=stems(p,5,0),qs=stems(p,5,1), K=qs.map((w,j)=>red(w,[j+1],inv(w)));
 const result=[];
 for(let j=0;j<2;j++){
   let a=red(ps[j],[j+1],inv(ps[j])), t=red(ps[j],inv(qs[j]));
   const hits=[];
   for(const ss of [[1],[-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
    if(accepts(K,ss.map(e=>e===1?a:inv(a)),t))hits.push(ss.join(","));
   }
   result.push({a:spell(a),t:spell(t),hits});
 }
 data.push({p,ps:ps.map(spell),qs:qs.map(spell),K:K.map(spell),result})
}
const expected=[
["-1,-1","1,1"],["1,-1","1,-1"],["-1,1","1,-1"],["1,1","1,1"],
["-1,-1","-1,-1"],["1,-1","-1,1"],["-1,1","-1,1"],["1,1","-1,-1"]];
for(let i=0;i<data.length;i++)for(let j=0;j<2;j++){
 const actual=data[i].result[j].hits;
 if(actual.length!==1||actual[0]!==expected[i][j])throw Error("unexpected membership at row "+i+", label "+j);
}
const result=JSON.stringify(data,null,2);
if(typeof nodeRepl!=="undefined")nodeRepl.write(result);
else if(typeof console!=="undefined")console.log(result);
else text(result);
