// R719 local h6 exposed two-square partial ribbon domain, actual phase both directions conservative.
function run(){
 const ms=[],rs=[];
 for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3-a-b;c++)rs.push([a,b,c,3-a-b-c]);
 function matrix(rows,rem){if(rows.length===4){if(rem.every(x=>x===0))ms.push(rows.flat());return}for(let z of rs)if(z.every((x,i)=>x<=rem[i]))matrix([...rows,z],rem.map((x,i)=>x-z[i]))}matrix([], [3,3,3,3]);
 function cc(n,E){let A=Array.from({length:n},()=>[]);for(let [x,y] of E){A[x].push(y);A[y].push(x)}let seen=new Set,out=[];for(let v=0;v<n;v++)if(!seen.has(v)){let q=[v];seen.add(v);for(let i=0;i<q.length;i++)for(let w of A[q[i]])if(!seen.has(w)){seen.add(w);q.push(w)}out.push(q.sort((a,b)=>a-b))}return out}
 function walk(mate,pred,act){let seen=new Set,R=[];for(let x of act)if(!seen.has(x)){let F=[],d=x;do{if(seen.has(d))throw Error("bad permutation");seen.add(d);F.push(d);d=pred[mate[d]];if(d===undefined||d<0)throw Error("bad walk")}while(d!==x);R.push(F)}return R}
 const norm=f=>{let k=f.indexOf(Math.min(...f));return [...f.slice(k),...f.slice(0,k)].join(',')},len=F=>F.map(f=>f.length).sort((a,b)=>a-b).join(',');
 const H=(v,k,s)=>6*v+2*k+s,V=x=>x/6|0,K=x=>x%6>>1,S=x=>x&1;
 const R0=new Int8Array(48).fill(-1),R2=new Int8Array(48).fill(-1),RM=new Int8Array(48).fill(-1),A0=[],A2=[],AM=[];
 for(let v=0;v<8;v++)for(let [cyc,R,act] of [[[0,2,4],R0,A0],[[1,3,5],R2,A2],[[1,4,3,0,5,2],RM,AM]])for(let i=0;i<cyc.length;i++){R[6*v+cyc[i]]=6*v+cyc[(i+cyc.length-1)%cyc.length];act.push(6*v+cyc[i])}
 const pd=[],idx=new Map,pa=[],pr=new Int16Array(96);
 const pk=(v,j,k,s)=>3*H(v,k,s)+j;
 for(let v=0;v<8;v++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(k!==j)for(let s=0;s<2;s++){idx.set(pk(v,j,k,s),pd.length);pa.push(pd.length);pd.push([v,j,k,s])}
 for(let v=0;v<8;v++)for(let j=0;j<3;j++){let a=(j+1)%3,b=(j+2)%3,L=[[a,1],[b,1],[a,0],[b,0]].map(([k,s])=>idx.get(pk(v,j,k,s)));for(let i=0;i<4;i++)pr[L[i]]=L[(i+3)%4]}
 const rows=[[12,["2|1:6","2|1:6","4|0:2,2,4,4"]],[22,["2|1:6","6|0:2,2,4,4,6"]],[40,["4|0:2,2,4,4","4|1:6,6"]],[50,["8|0:2,2,4,4,6,6"]]];
 const bysig=new Map(rows.map(([id,L])=>[L.slice().sort().join(';'),id]));
 const init=()=>({ribbon:0,phases:0,up:0,planar:0,closed:0,leaf:0,mark:0,mirror:0});const C={matrix:ms.length,rotations:0,rows:Object.fromEntries(rows.map(([id])=>[id,init()]))},passing=[],registry=[],diagnostics=[];
 // All genuine marked D partial components, or induced subset of true upper cube. No assumed cube outside phase.
 function upper(mate){let E=[],adj=Array.from({length:8},()=>new Int8Array(8)),loops=[];for(let x=1;x<48;x+=2)if(mate[x]>=0&&x<mate[x]){let a=V(x),b=V(mate[x]);E.push([a,b]);adj[a][b]++;if(a!==b)adj[b][a]++}
 let U=cc(8,E);for(let g of U){let l=g.filter(x=>adj[x][x]);if(l.length){if(g.length>2||l.length!==g.length||g.some(x=>adj[x][x]!==1)||g.length===2&&adj[g[0]][g[1]]!==1)return null;loops.push(...l)}
 else {if(g.some(x=>g.some(y=>adj[x][y]>1)))return null;
  let used=new Set,as=new Map;function rec(i){if(i===g.length)return true;let x=g[i];for(let v=0;v<8;v++)if(!used.has(v)){let ok=true;for(let j=0;j<i;j++){let y=g[j],w=as.get(y),m=v^w,d=(m===1||m===2||m===4)?1:0;if(d!==adj[x][y]){ok=false;break}}if(ok){used.add(v);as.set(x,v);if(rec(i+1))return true;used.delete(v);as.delete(x)}}return false}if(!rec(0))return null}
 }return{U,loops}}
 const alpha="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl";
 for(let M of ms){let tail=[],al=[],stars=Array.from({length:8},()=>[]),E=[];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<M[4*i+j];k++){let d=tail.length;tail.push(i,4+j);al.push(d+1,d);stars[i].push(d);stars[4+j].push(d+1);E.push([i,4+j])}
  const comp=cc(8,E),mk=M.join('');
  if(!rows.some(([id,L])=>L.map(z=>parseInt(z)).sort((a,b)=>a-b).join(',')===comp.map(c=>c.length).sort((a,b)=>a-b).join(',')))continue;
  for(let mask=0;mask<256;mask++){
   C.rotations++;let sig=new Int8Array(24);for(let v=0;v<8;v++){let st=stars[v],step=mask>>v&1?2:1;for(let i=0;i<3;i++)sig[st[i]]=st[(i+step)%3]}
   let F=[],seen=new Uint8Array(24);for(let d=0;d<24;d++)if(!seen[d]){let f=[],x=d;do{seen[x]=1;f.push(x);x=sig[al[x]]}while(x!==d);F.push(f)}
   let shape=comp.map(c=>{let L=F.filter(f=>c.includes(tail[f[0]])).map(f=>f.length).sort((a,b)=>a-b);return c.length+"|"+(2+c.length/2-L.length)/2+":"+L.join(',')}).sort().join(';');let id=bysig.get(shape);if(!id)continue;let c=C.rows[id];c.ribbon++;let flags=[];
   let frame=stars.map((st,v)=>mask>>v&1?st:[...st].reverse()),ray=d=>frame[tail[d]].indexOf(d),base=new Int8Array(48).fill(-1);
   for(let d=0;d<24;d+=2){let x=H(tail[d],ray(d),0),y=H(tail[d+1],ray(d+1),0);base[x]=y;base[y]=x}
   let X=F.map(f=>f.map((d,i)=>H(tail[d],3-ray(al[f[(i+f.length-1)%f.length]])-ray(d),1)));
   if(new Set(X.flat()).size!==24)throw Error("opposite roster");
   let i2=F.flatMap((f,i)=>f.length===2?[i]:[]),i6=F.flatMap((f,i)=>f.length===6?[i]:[]),i4=F.flatMap((f,i)=>f.length===4?[i]:[]);if([i2,i4,i6].some(x=>x.length!==2))throw Error("bad roster");
   let mirror=new Int16Array(96).fill(-1),PORT=[];
   for(let u of i4){let f=F[u];for(let i=0;i<4;i++){let d=f[i],v=tail[d],j=ray(d),k=K(X[u][i]),next=f[(i+1)%4],w=tail[next],jj=ray(al[d]),l=K(X[u][(i+1)%4]);let a=idx.get(pk(v,j,k,1)),b=idx.get(pk(w,jj,l,1));if(a===undefined||b===undefined||a===b||mirror[a]>=0||mirror[b]>=0)throw Error("port mirror");mirror[a]=b;mirror[b]=a;PORT.push(a,b)}}
   if(new Set(PORT).size!==16)throw Error("port total");
   for(let sh2=0;sh2<2;sh2++)for(let rv6=0;rv6<2;rv6++)for(let sh6=0;sh6<6;sh6++){c.phases++;let mate=base.slice();
    for(let [i,j,r,sh] of [[i2[0],i2[1],0,sh2],[i6[0],i6[1],rv6,sh6]]){let L=F[i].length;for(let k=0;k<L;k++){let a=X[i][k],b=X[j][(sh+(r?L-k:k))%L];mate[a]=b;mate[b]=a}}
    let U=upper(mate);if(!U){flags.push(0);continue}c.up++;
    const pm=new Int16Array(96).fill(-1),PE=[];
    for(let x=0;x<48;x++)if(mate[x]>=0&&x<mate[x]){let y=mate[x],v=V(x),w=V(y),k=K(x),l=K(y),s=S(x);for(let [j,jj] of [[(k+2)%3,(l+1)%3],[(k+1)%3,(l+2)%3]]){let a=idx.get(pk(v,j,k,s)),b=idx.get(pk(w,jj,l,s));pm[a]=b;pm[b]=a;PE.push([3*v+j,3*w+jj])}}
    let PC=cc(24,PE),lab=new Int8Array(24);PC.forEach((g,i)=>g.forEach(x=>lab[x]=i));
    let rims=[],rsn=new Set,portRim=new Int16Array(96).fill(-1);
    // Deleted half-rays are actual port flags encountered in cyclic gaps: advance predecessor until retained dart.
    for(let p0 of pa)if(pm[p0]>=0&&!rsn.has(p0)){let f=[],P=[],x=p0;do{if(rsn.has(x))throw Error("partial rim");rsn.add(x);f.push(x);let z=pr[pm[x]];while(pm[z]<0){P.push(z);z=pr[z]}x=z}while(x!==p0);let p=pd[f[0]],b=lab[3*p[0]+p[1]];for(let q of P){if(portRim[q]>=0)throw Error("dup port rim");portRim[q]=rims.length}rims.push({f,P,b})}
    if(PORT.some(x=>portRim[x]<0))throw Error("lost port");let geom=PC.map((g,i)=>{let e=PE.filter(([a])=>lab[a]===i).length,r=rims.filter(q=>q.b===i).length;return [g.length,e,r,(2-g.length+e-r)/2]});if(geom.some(g=>g[3]!==0)){flags.push(1);continue}c.planar++;
    let I=PC.map(()=>[]),marks=PC.map(()=>0),rimCount=PC.map(()=>0),portCount=PC.map(()=>0);for(let q of rims){rimCount[q.b]++;portCount[q.b]+=q.P.length;if(q.P.length)continue;let f=q.f,level=f.map((z,i)=>pd[z][3]+pd[pm[f[(i+f.length-1)%f.length]]][3]);if(level.some(x=>x!==level[0]))throw Error("level");if(level[0]===0&&[2,6].includes(f.length))I[q.b].push(f.length);if(level[0]===2&&f.length===1)marks[q.b]++}
    if(I.flat().sort((a,b)=>a-b).join(',')!=="2,2,6,6")throw Error("incomplete lost");
    if(I.some((z,i)=>!z.length&&!portCount[i])){flags.push(2);continue}c.closed++;
    // assign actual eventual physical components A,B,C. indistinguishable two leaves resolved by first incomplete digon.
    let assignment=Array(PC.length).fill(-1),leaves=I.flatMap((q,i)=>q.includes(2)?[i]:[]);if(I.some(q=>q.includes(2)&&q.length!==1)||leaves.length!==2){flags.push(3);continue}assignment[leaves[0]]=0;assignment[leaves[1]]=1;for(let i=0;i<I.length;i++)if(I[i].includes(6))assignment[i]=2;c.leaf++;
    let goodMark=0,goodMir=0,as=[];
    function search(i){if(i<PC.length){if(assignment[i]>=0)search(i+1);else for(let q=0;q<3;q++){assignment[i]=q;search(i+1);assignment[i]=-1}return}
     let counts=[0,0,0];for(let j=0;j<PC.length;j++)counts[assignment[j]]+=marks[j];if(counts[0]>2||counts[1]>2||counts[2]>4)return;goodMark++;
     let by=new Map;for(let p of PORT){let b=lab[3*pd[p][0]+pd[p][1]],b2=lab[3*pd[mirror[p]][0]+pd[mirror[p]][1]],k=assignment[b]+":"+assignment[b2];if(!by.has(k))by.set(k,[]);by.get(k).push(b)}
     let E=[];for(let L of by.values())for(let i=1;i<L.length;i++)E.push([L[0],L[i]]);
     let C=cc(PC.length,E);if(C.length!==3||C.some(g=>g.some(i=>assignment[i]!==assignment[g[0]])))return;
     goodMir++;as.push(assignment.join(''))
    }search(0);
    if(goodMark)c.mark++;if(!goodMir){flags.push(goodMark?5:4);if(id===40&&goodMark){let ports=PORT.map(z=>({b:lab[3*pd[z][0]+pd[z][1]],fb:lab[3*pd[mirror[z]][0]+pd[mirror[z]][1]]}));diagnostics.push([PC.map((g,i)=>[g.length,I[i].slice().sort((a,b)=>a-b).join(','),marks[i],portCount[i]]).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))),goodMark,ports.map(p=>[p.b,p.fb])]);}continue}flags.push(6);c.mirror++;
    passing.push({id,key:mk+":"+mask+":"+sh2+":"+rv6+":"+sh6,pack:Array.from(mate,x=>x<0?'_':alpha[x]).join(''),PC,geom,I,marks,PORT:PORT.map(x=>3*H(pd[x][0],pd[x][2],1)+pd[x][1]),mirror:PORT.map(x=>3*H(pd[mirror[x]][0],pd[mirror[x]][2],1)+pd[mirror[x]][1]),portRim:PORT.map(x=>portRim[x]),rimPorts:rims.filter(q=>q.P.length).map(q=>[q.b,q.P.map(x=>3*H(pd[x][0],pd[x][2],1)+pd[x][1])]),assign:as,upper:U.U})
   }
   if(flags.length!==24)throw Error("phase count "+flags.length);registry.push([id,mk,mask,flags.join('')]);
  }
 }
 return {C,passing,registry,diagnostics}
}
return run();