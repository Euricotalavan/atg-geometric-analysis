 const V=x=>x/3|0,K=x=>x%3,slot=(v,k)=>3*v+k,trans=(x,j,y)=>(K(y)+3-(j-K(x)+3)%3)%3;
 function exp(orders,ends){let off=[0];for(let o of orders)off.push(off.at(-1)+o.length);let lo=Array(3*off.at(-1)).fill(-1);for(let v=0;v<orders.length;v++)for(let j=0;j<orders[v].length;j++){let a=off[v]+j,b=off[v]+(j+1)%orders[v].length;lo[3*a+1]=3*b+2;lo[3*b+2]=3*a+1;let e=orders[v][j],w=ends[e].find(x=>x!==v),l=orders[w].indexOf(e);lo[3*a]=3*(off[w]+l)}return lo}
 function lo310(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<[3,1,3,1][i];j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
 function lo211(){let ends=[],E=Array.from({length:4},()=>Array.from({length:4},()=>[]));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<((i===0&&j===1)||(i===2&&j===3)?2:1);k++){E[i][j].push(ends.length);E[j][i].push(ends.length);ends.push([i,j])}let rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];return exp(rot.map((r,i)=>r.flatMap(j=>i<j?E[i][j]:[...E[i][j]].reverse())),ends)}
 function cube(){return exp([[0,1,2,3],[3,2,1,0]],Array.from({length:4},()=>[0,1]))}
 function combine(a,b){return a.concat(b.map(x=>a.length+x))}
 function rings(lo){let seen=new Set(),F=[];for(let i=0;i<lo.length;i++)if(!seen.has(i)){let a=[],x=i;do{seen.add(x);a.push(x);let y=lo[x];x=slot(V(y),(K(y)+2)%3)}while(x!==i);F.push({side:a,edge:a.map(x=>Math.min(x,lo[x])),slot:a.map(x=>slot(V(x),(K(x)+2)%3)),id:F.length})}return F}
function lo220(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<2;j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}

let lo=lo220(),F=rings(lo),lab=Array(16);lab[0]=[0,1,2];let q=[0];
for(let v of q)for(let k=0;k<3;k++){
 let x=slot(v,k),y=lo[x],w=V(y),L=Array(3);
 for(let j=0;j<3;j++)L[trans(x,j,y)]=lab[v][j];
 if(!lab[w]){lab[w]=L;q.push(w)}else if(L.join()!=lab[w].join())throw Error("coherent color")
}
if(q.length!==16)throw Error("lower connectivity");
let cl=F.map(f=>[...new Set(f.slot.map(x=>lab[V(x)][K(x)]))]);if(cl.some(a=>a.length!==1))throw Error("cap color");
let out=[];
for(let [i,r] of records.filter(r=>r[6]).entries()){
 if(i!==2&&i!==7)continue;
 let M=Array(48).fill(-1);for(let [x,y]of r[1])M[x]=y,M[y]=x;
 let partner=[];
 for(let f of F.filter(f=>f.slot.length===4&&f.slot.every(x=>M[x]>=0))){
 let bs=F.filter(g=>f.slot.every(x=>g.slot.includes(M[x])));if(bs.length!==1)throw Error("native partner");let b=bs[0];
 let transport=new Set;for(let x of f.slot)for(let j=0;j<3;j++)if(j!==K(x))transport.add([lab[V(x)][j],lab[V(M[x])][trans(x,j,M[x])]].join("-"));
 partner.push({cap:f.id,partner:b.id,transport:[...transport].sort()})
 }
 out.push({i:i+1,partner})
}
return {lab,cl,out};