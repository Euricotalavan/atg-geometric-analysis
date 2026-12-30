// Method B: enumerate closed paths, building each block's prefix weights independently.
let rows=[];function run(t,code,pow){if(t.length<4){for(let j=1;j<=4;j++)run(t.concat(j),code+(j-1)*pow,pow*4);return}
 if((t[0]<=2&&t[0]===t[2])||(t[1]<=2&&t[1]===t[3]))return;
 let perm=[0,1,2],odd=t=>t===1||t===4;
 for(let i=0;i<4;i++)if(odd(t[i])){let j=i&1;perm=perm.map(x=>x===j?j+1:x===j+1?j:x)}
 let fixed=perm.reduce((a,x,i)=>x===i?a.concat(i):a,[]);if(fixed.length!==1)return;
 let pos=fixed[0],orb=pos,edges=[];
 for(let i=0;i<4;i++){
  let upper=i%2===0,tip=upper?0:2,sgn=upper?1:-1,swap=x=>x===(i&1)?(i&1)+1:x===(i&1)+1?(i&1):x;
  let n=t[i]<=2?t[i]:3,u=0,v=0,c=orb,e=[];
  if(upper)e.push([1,1,0,0]);else e.push([0,0,0,0]);
  for(let j=0;j<n;j++){e.push(upper?[0,1,u,v]:[1,0,u,v]);if(c===tip)v+=sgn;else u+=sgn;c=swap(c)}
  if(t[i]<=2)e.push(upper?[0,0,u,v]:[1,1,u,v]);
  if(odd(t[i]))orb=swap(orb);edges.push(e)
 }
 if(orb!==pos)throw Error("color");
 let hist={};function walk(start,state,step,u,v){if(step===4){if(state===start){let key=u+","+v;hist[key]=(hist[key]||0)+1}return}for(let [a,b,x,y] of edges[step])if(a===state)walk(start,b,step+1,u+x,v+y)}
 walk(0,0,0,0,0);walk(1,1,0,0,0);let tr=Object.entries(hist).sort((a,b)=>a[0].localeCompare(b[0])),v=tr.map(x=>x[1]);rows.push({mask:code,t,pos,max:Math.max(...v),ex:v.reduce((s,x)=>s+Math.max(x-2,0),0),trace:tr})
}run([],0,1);rows.sort((a,b)=>a.mask-b.mask);return rows;