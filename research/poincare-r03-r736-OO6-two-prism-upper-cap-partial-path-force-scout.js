function run(z){
let F=z.faces,E=new Map;
F.forEach((a,i)=>a.forEach((v,k)=>{let w=a[(k+1)%a.length],e=[v,w].sort((a,b)=>a-b).join();if(!E.has(e))E.set(e,[]);E.get(e).push(i)}));
let adj=(f,v,dir)=>{let a=F[f],w=a[(a.indexOf(v)+dir+a.length)%a.length];return E.get([v,w].sort((a,b)=>a-b).join()).find(i=>i!==f)},key=(h,v)=>h+","+v,parse=s=>s.split(",").map(Number),A=new Map,used=new Map,edgeids=new Map;
for(let i=0;i<F.length;i++)for(let v of F[i])A.set(key(i,v),[]);
function add(f,v,g,w){let id=[key(f,v),key(g,w)].sort().join("|");for(let sign of [-1,1]){let h=adj(f,v,sign),k=adj(g,w,-sign),x=key(h,v),y=key(k,w);
 let a=key(f,v)+"@"+x,b=key(g,w)+"@"+y; if(used.has(a)&&used.get(a)!==b||used.has(b)&&used.get(b)!==a)return false;used.set(a,b);used.set(b,a);if(!A.has(x)||!A.has(y))throw Error("cap node");A.get(x).push([y,id,f]);A.get(y).push([x,id,g]);
}return true}
for(let [v,w]of z.ed)if(!add(z.T.find(i=>F[i].includes(v)),v,z.T.find(i=>F[i].includes(w)),w))return{bad:"ray"};
for(let i=0;i<F.length;i++)if(z.mate[i]>i){let j=z.mate[i];for(let k=0;k<F[i].length;k++)if(!add(i,F[i][k],j,z.maps[i][k]))return{bad:"ray"}}
let Q=new Set(A.keys()),forced=[],groups=[];
while(Q.size){let a=Q.values().next().value,q=[a];Q.delete(a);for(let x of q)for(let [y]of A.get(x))if(Q.delete(y))q.push(y);
 if(q.some(x=>A.get(x).length>2)||q.length>4)return{bad:"size"};
 let closed=q.every(x=>A.get(x).length===2),ends=q.filter(x=>A.get(x).length===1),vals=q.map(x=>parse(x)[1]),ids=[...new Set(q.flatMap(x=>A.get(x).map(r=>r[1])))];
 if(closed){if(q.length!==1&&q.length!==4)return{bad:"closedLen"};if(q.length===4&&!(new Set(vals).size===4&&ids.length===4||new Set(vals).size===2&&ids.length===3&&[...new Set(vals)].every(v=>vals.filter(x=>x===v).length===2)))return{bad:"closedType"}}
 else if(q.length===4){if(ends.length!==2)return{bad:"path"};let [x,y]=ends,[h,v]=parse(x),[k,w]=parse(y),f=[adj(h,v,-1),adj(h,v,1)].find(j=>j!==A.get(x)[0][2]),g=[adj(k,w,-1),adj(k,w,1)].find(j=>j!==A.get(y)[0][2]);
 if(f===undefined||g===undefined||z.T.includes(f)||z.T.includes(g)||f===g||z.mate[f]>=0||z.mate[g]>=0)return{bad:"forcedPort"};
 let sign=[-1,1].find(s=>adj(f,v,s)===h);if(adj(g,w,-sign)!==k)return{bad:"forcedSign"};let L=F[f].length;if(L!==F[g].length)return{bad:"forcedLength"};
 // actual normal belt partner map reverses coherently outward cyclic cap order; all physical phases of actual normal belts satisfy.
 let M=F[f].map((_,i)=>F[g][(F[g].indexOf(w)+F[f].indexOf(v)-i+L)%L]);forced.push([f,g,M]);
 }
 groups.push([q.length,closed,q.map(x=>[parse(x),A.get(x).length])])
}
return{bad:null,forced,groups}
}return run;