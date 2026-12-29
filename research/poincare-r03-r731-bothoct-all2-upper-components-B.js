let out=[];for(let [i,r] of records.filter(r=>r[6]).entries()){
 let u=Array.from({length:16},(_,n)=>n);const find=x=>{while(u[x]!==x)x=u[x];return x};
 for(let [x,y]of r[1])u[find(Math.floor(x/3))]=find(Math.floor(y/3));
 let g=new Map;for(let j=0;j<16;j++){let x=find(j);if(!g.has(x))g.set(x,[[],0]);g.get(x)[0].push(j)}
 for(let [x,y]of r[1])g.get(find(Math.floor(x/3)))[1]++;
 out.push({key:i+1,comp:[...g.values()].sort((a,b)=>a[0][0]-b[0][0])})
}return out;