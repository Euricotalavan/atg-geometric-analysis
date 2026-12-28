// Input is the actual selected-row JSONL text INPUT.
const mod3=x=>(x%3+3)%3;
function data(PD){
 let n=PD.length,par=Array.from({length:2*n+1},(_,i)=>i);
 function root(x){while(par[x]!==x)x=par[x];return x}
 for(let [a,b,c,d] of PD){if(c!==a%(2*n)+1)throw Error("under orientation");if((b%(2*n)+1!==d)&&(d%(2*n)+1!==b))throw Error("over orientation");par[root(d)]=root(b)}
 let labels=[...new Set(Array.from({length:2*n},(_,j)=>root(j+1)))].sort((a,b)=>a-b);
 if(labels.length!==n)throw Error("arcs");
 let arc=Array.from({length:2*n},(_,j)=>labels.indexOf(root(j+1)));
 let crossings=PD.map(([a,b,c,d])=>[arc[a-1],arc[b-1],arc[c-1]]);
 let colors=[];for(let mask=1;mask<3**(n-1);mask++){let v=[0,...Array.from({length:n-1},(_,j)=>Math.floor(mask/3**j)%3)];if(crossings.every(([a,b,c])=>mod3(v[a]+v[c]-2*v[b])===0))colors.push(v)}
 return {arc,crossings,colors}
}
function rowIndex(M){
 let A=M.map(r=>r.map(BigInt)),diag=[],p=0,n=A[0].length;
 for(let j=0;j<n;j++){
  if(p>=A.length)break;
  let k=A.findIndex((r,i)=>i>=p&&r[j]!==0n);if(k<0)continue;
  [A[p],A[k]]=[A[k],A[p]];
  for(let i=p+1;i<A.length;i++)while(A[i][j]!==0n){let q=A[p][j]/A[i][j];A[p]=A[p].map((x,c)=>x-q*A[i][c]);[A[p],A[i]]=[A[i],A[p]]}
  if(A[p][j]<0n)A[p]=A[p].map(x=>-x);
  diag.push(A[p][j]);p++;
 }
 if(diag.length!==n)return {rank:diag.length,order:"infinite",diag:diag.map(String),basis:A.slice(0,p).map(r=>r.map(String))}
 return {rank:p,order:String(diag.reduce((a,x)=>a*x,1n)),diag:diag.map(String),basis:A.slice(0,p).map(r=>r.map(String))}
}
function filled(crossings,v){
 let n=v.length,edge=v.map(c=>[0,1,2].filter(x=>x!==c));
 let par=[0,1,2],root=x=>par[x]===x?x:root(par[x]),tree=[];
 for(let i=0;i<n;i++){let [a,b]=edge[i];if(root(a)!==root(b)){par[root(a)]=root(b);tree.push(i)}}
 if(tree.length!==2)throw Error("not connected");
 let cols=Array.from({length:n},(_,i)=>i).filter(i=>!tree.includes(i));
 function walk(word,start){let s=start,r=Array(n).fill(0);for(let i of word){let t=mod3(2*v[i]-s);r[i]+=s<t?1:s>t?-1:0;s=t}if(s!==start)throw Error("not closed");return cols.map(i=>r[i])}
 let rows=crossings.flatMap(([a,b,c])=>[0,1,2].map(s=>walk([c,b,a,b],s)));
 return {tree,cols,rows,...rowIndex(rows)}
}

function fieldRank(M,p) {
 let A=M.map(r=>r.map(x=>((Number(x)%p)+p)%p)),k=0,n=A[0].length;
 for(let j=0;j<n;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]!==0);if(i<0)continue;[A[k],A[i]]=[A[i],A[k]];
 let inv=Array.from({length:p-1},(_,i)=>i+1).find(x=>(x*A[k][j])%p===1);
 A[k]=A[k].map(x=>x*inv%p);
 for(let i=k+1;i<A.length;i++){let q=A[i][j];A[i]=A[i].map((x,c)=>((x-q*A[k][c])%p+p)%p)} k++}
 return k
}
function ordinary(PD,d,v,dir,reverseTree) {
 let n=v.length,C=d.crossings,edges=Array.from({length:3*n},(_,i)=>[Math.floor(i/n),i%n,mod3(2*v[i%n]-Math.floor(i/n))]),
  par=[0,1,2],root=x=>par[x]===x?x:root(par[x]),tree=[];
 let order=Array.from({length:edges.length},(_,i)=>i);if(reverseTree)order.reverse();
 for(let i of order){let [s,a,t]=edges[i];if(root(s)!==root(t)){par[root(s)]=root(t);tree.push(i)}}
 if(tree.length!==2)throw Error("tree");
 let pot=[0,null,null];for(let z=0;z<3;z++)for(let i of tree){let [s,a,t]=edges[i];if(pot[s]!==null)pot[t]=pot[s]+1;else if(pot[t]!==null)pot[s]=pot[t]-1}
 if(pot.some(x=>x===null))throw Error("pot");
 let vals=edges.map(([s,a,t])=>1+pot[s]-pot[t]);
 if(tree.some(i=>vals[i]!==0))throw Error("tree potentials");
 let eps=PD.map(([a,b,c,d])=>dir*(d%(2*n)+1===b?1:-1)),
  rels=C.map(([a,b,c],j)=>[-(c+1),eps[j]*(b+1),a+1,-eps[j]*(b+1)]);
 let ord=PD.map((_,j)=>j).sort((a,b)=>PD[a][0]-PD[b][0]);
 if(ord.some((j,k)=>C[j][2]!==C[ord[(k+1)%n]][0]))throw Error("actual cyclic underarc order");
 let base=C[ord[0]][0],V=ord.slice().reverse().map(j=>eps[j]*(C[j][1]+1)),w=eps.reduce((s,x)=>s+x,0),lon=V.concat(Array(Math.abs(w)).fill(-Math.sign(w)*(base+1)));
 const muJ=v[base]*n+base;
 if(tree.includes(muJ)||vals[muJ]!==1)throw Error("not singleton time");
 const colsQ=Array.from({length:3*n},(_,i)=>i).filter(x=>!tree.includes(x)),colsN=colsQ.filter(i=>i!==muJ);
 function walk(w,start,checkTime) {let s=start,r=Array(3*n).fill(0);for(let k of w){let i=Math.abs(k)-1,t=mod3(2*v[i]-s);r[(k>0?s:t)*n+i]+=Math.sign(k);s=t}if(s!==start)throw Error("not closed");if(checkTime&&r.reduce((q,x,j)=>q+x*vals[j],0))throw Error("not time zero");return r}
 let relRows=rels.flatMap(w=>[0,1,2].map(s=>walk(w,s,true))),
 capRows=Array.from({length:n},(_,i)=>[0,1,2].map(s=>walk(s===v[i]?[i+1]:[i+1,i+1],s,false))).flat();
 let matQ=relRows.concat(capRows).map(r=>colsQ.map(i=>r[i])),matN=relRows.concat([0,1,2].map(s=>walk(lon,s,true))).map(r=>colsN.map(i=>r[i]));
 let Q=rowIndex(matQ),N=rowIndex(matN);
 return {tree,pot,base,muJ,eps,ord,lon,Q:{rank:Q.rank,order:Q.order,diag:Q.diag,mod2:fieldRank(matQ,2),mod7:fieldRank(matQ,7)},N:{rank:N.rank,order:N.order,diag:N.diag,mod2:fieldRank(matN,2),mod5:fieldRank(matN,5)}}
}

for(let row of INPUT.trim().split("\n").map(JSON.parse)){
 let PD=JSON.parse(row.pd),d=data(PD),orbits=[];
 for(let v of d.colors.filter(v=>v.find(x=>x!==0)===1)){
   let f=filled(d.crossings,v),q0=ordinary(PD,d,v,1,false);
   if(f.order!==q0.Q.order||v.length-2-f.rank!==3*v.length-2-q0.Q.rank)throw Error("independent branched ranks");
   for(let v0 of [v,v.map(x=>mod3(-x))])for(let sign of [-1,1])for(let reverse of [false,true]){
     let a=ordinary(PD,d,v0,sign,reverse);
     if(a.Q.order!==q0.Q.order||a.Q.rank!==q0.Q.rank||a.N.order!==q0.N.order||a.N.rank!==q0.N.rank)throw Error("tree/sign/sheet");
   }
   orbits.push({color:v,Q:{free:3*v.length-2-q0.Q.rank,order:q0.Q.order},N:{free:3*v.length-2-q0.N.rank,order:q0.N.order}});
 }
 orbits.sort((a,b)=>a.color.join("").localeCompare(b.color.join("")));
 console.log(JSON.stringify({name:row.name,det:row.det,orbits}));
}
