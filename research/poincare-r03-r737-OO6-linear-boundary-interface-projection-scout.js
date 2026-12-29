 const V=x=>x/3|0,K=x=>x%3,slot=(v,k)=>3*v+k,trans=(x,j,y)=>(K(y)+3-(j-K(x)+3)%3)%3;
 function exp(orders,ends){let off=[0];for(let o of orders)off.push(off.at(-1)+o.length);let lo=Array(3*off.at(-1)).fill(-1);for(let v=0;v<orders.length;v++)for(let j=0;j<orders[v].length;j++){let a=off[v]+j,b=off[v]+(j+1)%orders[v].length;lo[3*a+1]=3*b+2;lo[3*b+2]=3*a+1;let e=orders[v][j],w=ends[e].find(x=>x!==v),l=orders[w].indexOf(e);lo[3*a]=3*(off[w]+l)}return lo}
 function lo310(){let E=[[],[],[],[]],ends=[];for(let i=0;i<4;i++)for(let j=0;j<[3,1,3,1][i];j++){E[i].push(ends.length);ends.push([i,(i+1)%4])}return exp(E.map((a,v)=>[...E[(v+3)%4]].reverse().concat(a)),ends)}
 function lo211(){let ends=[],E=Array.from({length:4},()=>Array.from({length:4},()=>[]));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=0;k<((i===0&&j===1)||(i===2&&j===3)?2:1);k++){E[i][j].push(ends.length);E[j][i].push(ends.length);ends.push([i,j])}let rot=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];return exp(rot.map((r,i)=>r.flatMap(j=>i<j?E[i][j]:[...E[i][j]].reverse())),ends)}
 function cube(){return exp([[0,1,2,3],[3,2,1,0]],Array.from({length:4},()=>[0,1]))}
 function combine(a,b){return a.concat(b.map(x=>a.length+x))}
 function rings(lo){let seen=new Set(),F=[];for(let i=0;i<lo.length;i++)if(!seen.has(i)){let a=[],x=i;do{seen.add(x);a.push(x);let y=lo[x];x=slot(V(y),(K(y)+2)%3)}while(x!==i);F.push({side:a,edge:a.map(x=>Math.min(x,lo[x])),slot:a.map(x=>slot(V(x),(K(x)+2)%3)),id:F.length})}return F}
 function mid(lo,M,I){
 let idx=new Map(I.map((x,i)=>[x,i])),N=2*I.length,h0=Array(N),h1=Array(N),e0=Array(N),C=Array(N);
 for(let i=0;i<I.length;i++)for(let p=0;p<2;p++){let x=I[i],j=(K(x)+1+p)%3,a=slot(V(x),3-K(x)-j),b=lo[a],y=slot(V(b),trans(a,K(x),b)),d=(trans(a,j,b)-K(y)+3)%3-1,l=idx.get(y);if(l===undefined||d<0||d>1)return null;h0[2*i+p]=2*l+d;e0[2*i+p]=Math.min(a,b);C[2*i+p]=3*x+j;let w=M[x],q=idx.get(w),f=(trans(x,j,w)-K(w)+3)%3-1;if(q===undefined||f<0||f>1)return null;h1[2*i+p]=2*q+f}
 let seen=new Set(),F=[];for(let i=0;i<N;i++)if(!seen.has(i)){let c=[],x=i;do{if(seen.has(x))return null;seen.add(x);c.push(x);x=h0[x];if(seen.has(x))return null;seen.add(x);c.push(x);x=h1[x]}while(x!==i);F.push({codes:c.map(x=>C[x]),ids:c.filter((_,i)=>!(i%2)).map(x=>e0[x]),sides:c.filter((_,i)=>!(i%2)).map(x=>[C[x],C[h0[x]]])})}return F;
 }
function perm(a){if(!a.length)return[[]];let r=[];for(let i=0;i<a.length;i++)for(let b of perm(a.filter((_,j)=>j!==i)))r.push([a[i],...b]);return r}
function caps(M,C){
 let map=new Map();for(let s of C){let x=s/3|0,j=s%3,o=3-K(x)-j,z=slot(V(x),o);if(!map.has(z))map.set(z,[]);map.get(z).push(x)}
 if([...map.values()].some(a=>a.length!==2||a[0]===a[1]))return null;
 let unused=new Set(map.keys()),out=[];
 while(unused.size){let z=unused.values().next().value,start=z,x=map.get(z)[0],first=x,c=[];
 do{if(!unused.has(z))return null;unused.delete(z);let y=M[x];if(y<0)return null;let w=slot(V(y),trans(x,K(z),y));if(!map.has(w)||!map.get(w).includes(y))return null;c.push([z,Math.min(x,y)]);x=map.get(w).find(a=>a!==y);z=w}while(z!==start||x!==first);out.push(c)}
 return out;
}
function typ(c){let vs=c.map(x=>V(x[0])),es=c.map(x=>x[1]);if(c.length!==4)return"bad";if(new Set(vs).size===4&&new Set(es).size===4)return"C";if(new Set(vs).size===2&&new Set(es).size===3&&[...new Set(vs)].every(v=>vs.filter(x=>x===v).length===2)&&es.filter(e=>es.filter(x=>x===e).length===2).length===2)return"D";return"bad"}

const opp=s=>{let x=s/3|0,j=s%3;return 3*slot(V(x),j)+K(x)};
function getlo(F){let N=Math.max(...F.flat())+1,rot=Array.from({length:N},()=>[]),turn=Array.from({length:N},()=>new Map);F.forEach(f=>f.forEach((v,i)=>{let p=f[(i+f.length-1)%f.length],q=f[(i+1)%f.length];turn[v].set(p,q);if(!rot[v].includes(p))rot[v].push(p)}));let lo=Array(3*N).fill(-1);for(let v=0;v<N;v++){let a=rot[v][0],c=turn[v].get(a),b=turn[v].get(c);rot[v]=[a,b,c]}for(let v=0;v<N;v++)for(let k=0;k<3;k++){let w=rot[v][k],l=rot[w].indexOf(v);if(l<0)throw Error("bad rot");lo[3*v+k]=3*w+l}return lo}

function rank(z,ports,seq){
 let lo=getlo(z.faces),R=rings(lo),F=z.faces.map(f=>{let a=R.find(q=>q.slot.length===f.length&&q.slot.every(x=>f.includes(V(x))));if(!a)throw Error("face");return a});F.forEach((f,i)=>f.id=i);let fm=new Map(F.flatMap(f=>f.slot.map(x=>[x,f.id]))),M=Array(lo.length).fill(-1);
 let sl=(i,v)=>F[i].slot.find(x=>V(x)===v);for(let [v,w]of z.ed){let i=z.T.find(i=>z.faces[i].includes(v)),j=z.T.find(i=>z.faces[i].includes(w));let x=sl(i,v),y=sl(j,w);M[x]=y;M[y]=x}
 for(let i=0;i<z.mate.length;i++)if(z.mate[i]>i){let j=z.mate[i];z.faces[i].forEach((v,k)=>{let x=sl(i,v),y=sl(j,z.maps[i][k]);M[x]=y;M[y]=x})}
 let T=mid(lo,M,z.T.flatMap(i=>F[i].slot));if(!T||T.map(f=>f.codes.length).sort((a,b)=>a-b).join()!=="4,4,8,8")return{bad:"T"};
 let label=Array(lo.length/3);for(let i=0;i<label.length;i++)if(!label[i]){label[i]=[0,1,2];let q=[i];for(let u of q)for(let k=0;k<3;k++){let x=slot(u,k),y=lo[x],w=V(y),L=[];for(let j=0;j<3;j++)L[trans(x,j,y)]=label[u][j];if(!label[w]){label[w]=L;q.push(w)}else if(label[w].join()!=L.join())return{bad:"coherent"}}}
 let edges=lo.map((y,x)=>x<y?x:-1).filter(x=>x>=0),ei=new Map(edges.map((e,i)=>[e,i])),n=edges.length,c=n,eq=[],cols=new Map;
 function add(P){let x=0n;for(let e of P)x^=1n<<BigInt(e);eq.push(x)}
 for(let e of edges){let k=K(e),v=V(e),lab=label[v][k];for(let j of [1,2]){let f=fm.get(slot(v,(k+j)%3)),col=3*f+lab;if(!cols.has(col))cols.set(col,[]);cols.get(col).push(ei.get(e))}}
 for(let q of cols.values())add(q);
 let byV=new Map(edges.map(e=>[[V(e),V(lo[e])].sort((a,b)=>a-b).join(),ei.get(e)]));let eid=(a,b)=>byV.get([a,b].sort((x,y)=>x-y).join());
 for(let i=0;i<z.faces.length;i++)if(z.mate[i]>i){let f=z.faces[i],m=z.maps[i];for(let j=0;j<f.length;j++)add([eid(f[j],f[(j+1)%f.length]),eid(m[j],m[(j+1)%f.length])])}
 for(let f of T)add(f.ids.map(e=>ei.get(e)));
 
 let bas=new Map;for(let a of eq){while(a){let i=a.toString(2).length-1;if(!bas.has(i)){bas.set(i,a);break}a^=bas.get(i)}}
 function parity(x){let t=0;while(x){t^=1;x&=x-1n}return t}
 let portEdges=seq.flatMap(f=>f.map((v,i)=>eid(v,f[(i+1)%f.length]))),P=new Map;
 for(let j=0;j<n;j++)if(!bas.has(j)){let x=1n<<BigInt(j);for(let i=0;i<n;i++)if(bas.has(i)&&parity(bas.get(i)&x))x^=1n<<BigInt(i);let y=0n;for(let i=0;i<portEdges.length;i++)if(x>>BigInt(portEdges[i])&1n)y|=1n<<BigInt(i);while(y){let i=y.toString(2).length-1;if(!P.has(i)){P.set(i,y);break}y^=P.get(i)}}
 let piv=[...P.keys()].sort((a,b)=>a-b);for(let i of piv)for(let j of piv)if(j>i&&(P.get(j)>>BigInt(i)&1n))P.set(j,P.get(j)^P.get(i));
 let k=n-bas.size-P.size,one=(1n<<BigInt(portEdges.length))-1n;while(one){let i=one.toString(2).length-1;if(!P.has(i))break;one^=P.get(i)}let dim=k+(portEdges.length&&!one?1:0);
 return{bad:null,k,dim,basis:piv.map(i=>P.get(i).toString(16)),m:portEdges.length};
}
return rank;