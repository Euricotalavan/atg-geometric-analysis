// Independent method B: literal enumeration of closed two-state paths, not polynomial matrices.
let rows=[];
for(let n of [2,4,6]){
 function enumTypes(t,code,mult){
  if(t.length<n){for(let u=1;u<=3;u++)enumTypes(t.concat(u),code+(u-1)*mult,3*mult);return}
  let dst=[0,1,2]; for(let i=0;i<n;i++)if(t[i]===1||t[i]===3){let k=i&1;
    dst=dst.map(x=>x===k?k+1:x===k+1?k:x)}
  let fixed=dst.reduce((a,x,i)=>x===i?a.concat(i):a,[]);if(fixed.length!==1)return;
  let pos=fixed[0],orb=pos,edges=[];
  for(let i=0;i<n;i++){
   let upper=i%2===0,tip=upper?0:2,dim=orb===tip?1:0,delta=upper?1:-1;
   let e0=[0,0]; e0[dim]=delta;
   let e=[ ];
   // Each tuple is [start, end, exponent-U, exponent-V].
   if(upper){
    e.push([0,1,0,0],[1,1,0,0]);
    if(t[i]===1)e.push([0,0,...e0]);else e.push([0,1,...e0]);
   }else{
    e.push([0,0,0,0],[1,0,0,0]);
    if(t[i]===1)e.push([1,1,...e0]);else e.push([1,0,...e0]);
   }
   edges.push(e);
   if(t[i]!==2){let j=i&1;if(orb===j)orb=j+1;else if(orb===j+1)orb=j}
  }
  if(orb!==pos)throw Error("color mismatch");
  let hist={}; function walk(start,state,step,u,v){if(step===n){if(start===state){let key=u+","+v;hist[key]=(hist[key]||0)+1}return}for(let [a,b,x,y] of edges[step])if(a===state)walk(start,b,step+1,u+x,v+y)}
  walk(0,0,0,0,0);walk(1,1,0,0,0);
  let tr=Object.entries(hist).sort((a,b)=>a[0].localeCompare(b[0])),vals=tr.map(x=>x[1]),max=Math.max(...vals),ex=vals.reduce((s,x)=>s+Math.max(x-2,0),0);
  rows.push({k:n/2,mask:code,t,pos,max,ex,trace:tr});
 }
 enumTypes([],0,1)
}
rows.sort((a,b)=>a.k-b.k||a.mask-b.mask);return rows;