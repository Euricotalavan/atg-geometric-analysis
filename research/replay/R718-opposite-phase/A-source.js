function replay(){
 const faces=[[0,2,6,4],[0,4,5,1],[1,5,7,3],[0,1,3,2]],specs=[];
 function makeSpec(level,E,d,pat){let C=[],own=[],b=0;if(E){C.push([b,b+1,b,b+1,b,b+1]);own.push(["T",b,b+1]);b+=2;}for(let i=0;i<d;i++){C.push([b,b,b+1,b+1]);own.push(["D",b,b+1]);b+=2;}for(let fset of pat){for(let f of fset)C.push(faces[f].map(x=>b+x));own.push(["C",...Array.from({length:8},(_,i)=>b+i)]);b+=8;}return {level,E,d,pat,C,own}}
 for(let l of [1,2]){ // indicated OPPOSITE middle level
   for(let p of [[[0,1,3]],[[0,1,2]]])specs.push(makeSpec(l,0,0,p));
   specs.push(makeSpec(l,1,0,[[0,1]]));
   if(l===2){specs.push(makeSpec(l,0,1,[[0,1]]));specs.push(makeSpec(l,1,1,[[0]]));specs.push(makeSpec(l,1,2,[]));}
 }
 function enumerate(E,cb){let lens=E?[6,4,4]:[4,4,4],N=lens.reduce((a,b)=>a+b),sig=[],o=0;for(let l of lens){for(let i=0;i<l;i++)sig.push(o+(i+1)%l);o+=l}
 let p=new Int8Array(N).fill(-1),rho=new Int8Array(N),V=new Int8Array(N);let base=0,norm=0,bipN=0,Otested=0;
 function rec(){let a=0;while(a<N&&p[a]>=0)a++;if(a<N){for(let b=a+1;b<N;b++)if(p[b]<0){p[a]=b;p[b]=a;rec();p[a]=p[b]=-1}return}base++;
 for(let i=0;i<N;i++)rho[i]=sig[p[i]];
 let D=[];V.fill(-1);
 for(let i=0;i<N;i++)if(V[i]<0){let c=[],j=i;do{V[j]=D.length;c.push(j);j=rho[j]}while(j!==i);if(c.length<2)return;D.push(c)}
 if(D.length!==3+E)return;
 let G=D.map(()=>[]);for(let i=0;i<N;i++)if(i<p[i]){G[V[i]].push(V[p[i]]);G[V[p[i]]].push(V[i])}
 let z=Array(D.length).fill(-1),Q=[0],bip=1;z[0]=0;for(let i=0;i<Q.length;i++)for(let j of G[Q[i]]){if(z[j]<0){z[j]=1-z[Q[i]];Q.push(j)}else if(z[j]===z[Q[i]])bip=0;}if(Q.length!==D.length)return;
 norm++;bipN+=bip;for(let k=0;k<D.length;k++)if(D[k].length===4&&D[k].every(i=>V[p[i]]!==k)){Otested++;cb({p:Array.from(p),rho:Array.from(rho),D:D.map(c=>c.slice()),V:Array.from(V),O:D[k].slice(),k,bip})}
 }rec();return {N,base,norm,bipN,Otested}}
 const target={C:[8,Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>[1,2,4].includes(i^j)?1:0))],T:[2,[[0,3],[3,0]]],D:[2,[[1,1],[1,1]]]};
 function fits(A,type){let [n,B]=target[type];if(A.length>n)return false;let perm=[],used=new Set;function x(i){if(i===A.length)return true;for(let j=0;j<n;j++)if(!used.has(j)&&A[i][i]<=B[j][j]&&perm.every((k,t)=>A[i][t]<=B[j][k])){used.add(j);perm.push(j);if(x(i+1))return true;perm.pop();used.delete(j)}return false;}return x(0)}
 function partial(spec,names,p,S){let U=[...new Set(names)].sort((a,b)=>a-b),u=new Map(U.map((v,i)=>[v,i])),A=U.map(()=>U.map(()=>0));for(let i=0;i<p.length;i++)if(i<p[i]){let a=u.get(names[i]),b=u.get(names[p[i]]);A[a][b]++;if(a!==b)A[b][a]++}
 let rem=new Set(U.map((_,i)=>i)),nt=0;while(rem.size){let a=rem.values().next().value,cc=[a];rem.delete(a);for(let k=0;k<cc.length;k++)for(let j=0;j<U.length;j++)if(A[cc[k]][j]&&rem.has(j)){rem.delete(j);cc.push(j)}
 cc.sort((a,b)=>a-b);let B=cc.map(i=>cc.map(j=>A[i][j])),namesC=cc.map(i=>U[i]),contains=namesC.some(v=>S.has(v));if(contains&&!Array.from(S).every(v=>namesC.includes(v)))return false;
 let types=(contains?["C"]:(spec.level===1?["C","T","D"]:["C","T"])).filter(t=>fits(B,t));if(!types.length)return false;if(types.length===1&&types[0]==="T"&&++nt>1)return false;
 if(namesC.length===2&&spec.own.some(o=>o[0]!=="C"&&o[1]===namesC[0]&&o[2]===namesC[1])){let closed=B.every((row,i)=>row.reduce((a,b)=>a+b,0)+row[i]===3);if(closed||(types.length===1&&types[0]==="T"))return false;}
 }return true}
 function cyclicEq(a,b){return a.length===b.length&&a.some((_,i)=>a.every((x,j)=>x===b[(i+j)%b.length]))}
 function planar(row){let {O,p,V,D}=row,seq=O.map(i=>V[p[i]]);if(new Set(seq).size===2&&seq[0]===seq[2]&&seq[1]===seq[3]&&seq[0]!==seq[1])return false;
 for(let j of new Set(seq)){let a=O.filter(i=>V[p[i]]===j).map(i=>p[i]),set=new Set(a),b=D[j].filter(i=>set.has(i));if(!cyclicEq(a,b))return false;}
 return true}
 let normStats={},results=[];
 for(let si=0;si<specs.length;si++){let spec=specs[si],cnt=[0,0,0,0],ds={},raw=[],unique=new Set;let phases=4;
 let stats=enumerate(spec.E,row=>{
   for(let sign=0;sign<phases;sign++){
    let names=spec.C.flatMap((c,i)=>i>0&&(sign>>(i-1)&1)?c.slice().reverse():c),{O,p,rho}=row;
    // actual original one-cap torus other-type self-pairing of opposite side occurrences
    let a=O.map(i=>names[i]),b=O.map(i=>names[p[i]]);
    let S=new Set(a.concat(b));
    if(S.size!==4||new Set(O.map((_,i)=>[a[i],b[i]].sort((x,y)=>x-y).join(","))).size!==4||a.some((x,i)=>x===b[i]))continue;
    if(Array.from(S).some(x=>a.filter(y=>y===x).length+b.filter(y=>y===x).length!==2))continue;
    if(O.some((x,i)=>b[i]!==a[(i+3)%4]||a[(i+1)%4]!==b[(i+2)%4]))continue;
    cnt[0]++;
    if(!partial(spec,names,p,S))continue;cnt[1]++;
    if(!planar(row))continue;cnt[2]++;if(row.bip)cnt[3]++;
    let deg=row.D.map(c=>c.length).sort((a,b)=>a-b).join(",")+"|"+row.bip;ds[deg]=(ds[deg]||0)+1;
    raw.push(sign+":"+p.join(".")+":"+O.join("."));
   }
 });normStats[spec.E]=stats;
 results.push({spec,cnt,ds,raw});
 }
 return {normStats,results}
}
return replay()