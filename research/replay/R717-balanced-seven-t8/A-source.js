// R717 A compact: row matrix recursion, directed dart faces, true physical explicit selected darts.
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
 const rows=[[10,2,["2|0:2,2,2","6|1:2,8,8"]],[49,2,["8|0:2,2,2,2,8,8"]],[28,4,["6|0:2,2,4,4,6","2|1:6"]],[12,6,["2|1:6","2|1:6","4|0:2,2,4,4"]],[22,6,["2|1:6","6|0:2,2,4,4,6"]],[40,6,["4|0:2,2,4,4","4|1:6,6"]],[50,6,["8|0:2,2,4,4,6,6"]]];
 const bysig=new Map;for(let [id,h,L] of rows){let k=L.slice().sort().join(';');if(!bysig.has(k))bysig.set(k,[]);bysig.get(k).push([id,h])}
 const init=()=>({ribbon:0,phases:0,loop:0,upper:0,middle:0,projection:0,planar:0,c3:0,marks:0,path:0});
 const C={matrices:ms.length,rotations:0,rows:Object.fromEntries(rows.map(([id])=>[id,init()]))},registry=[],passing=[];
 function pairings(F,ty){let out=[];function rec(todo,P){if(!todo.length){out.push(P);return}const [x,...R]=todo;for(let y of R)if(F[x].length===F[y].length&&ty[x]===ty[y])rec(R.filter(z=>z!==y),[...P,[x,y]])}rec(F.map((_,i)=>i),[]);return out}
 const abc="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijkl";
 for(let M of ms){let tail=[],alpha=[],stars=Array.from({length:8},()=>[]),E=[];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<M[4*i+j];k++){let d=tail.length;tail.push(i,4+j);alpha.push(d+1,d);stars[i].push(d);stars[4+j].push(d+1);E.push([i,4+j])}
  const comp=cc(8,E),mk=M.join('');
  if(!rows.some(([id,h,L])=>L.map(z=>parseInt(z)).sort((a,b)=>a-b).join(',')===comp.map(c=>c.length).sort((a,b)=>a-b).join(',')))continue;
  for(let mask=0;mask<256;mask++){
   C.rotations++;let sig=new Int8Array(24);
   for(let v=0;v<8;v++){let st=stars[v],step=mask>>v&1?2:1;for(let i=0;i<3;i++)sig[st[i]]=st[(i+step)%3]}
   let F=[],seen=new Uint8Array(24);for(let d=0;d<24;d++)if(!seen[d]){let f=[],x=d;do{seen[x]=1;f.push(x);x=sig[alpha[x]]}while(x!==d);F.push(f)}
   let k=comp.map(c=>{let L=F.filter(f=>c.includes(tail[f[0]])).map(f=>f.length).sort((a,b)=>a-b);return c.length+"|"+(2+c.length/2-L.length)/2+":"+L.join(',')}).sort().join(';');
   let types=bysig.get(k);if(!types)continue;
   let frame=stars.map((st,v)=>mask>>v&1?st:[...st].reverse()),ray=d=>frame[tail[d]].indexOf(d),base=new Int8Array(48).fill(-1);
   for(let d=0;d<24;d+=2){let x=H(tail[d],ray(d),0),y=H(tail[d+1],ray(d+1),0);base[x]=y;base[y]=x}
   let X=F.map(f=>f.map((d,i)=>H(tail[d],3-ray(alpha[f[(i+f.length-1)%f.length]])-ray(d),1)));
   if(new Set(X.flat()).size!==24)throw Error("opposite ray roster");
   let X0=F.map(f=>norm(f.map(d=>H(tail[d],ray(d),0))));
   for(let [id,h] of types){let c=C.rows[id],stats=init();c.ribbon++;stats.ribbon++;
    let ty=F.map(f=>f.length===2||f.length===h?1:0);
    if(ty.filter(x=>x).length!==4)throw Error("incomplete occurrence roster");
    let Pairs=pairings(F,ty);
    for(let P of Pairs){let phases=[];function go(j,mate){
     if(j<P.length){let [u,v]=P[j],l=F[u].length;
      for(let rev=0;rev<(l===2?1:2);rev++)for(let sh=0;sh<l;sh++){let m=mate.slice();for(let i=0;i<l;i++){let a=X[u][i],b=X[v][(sh+(rev?l-i:i))%l];if(a===b||m[a]>=0||m[b]>=0)throw Error("pair");m[a]=b;m[b]=a}phases.push([rev,sh]);go(j+1,m);phases.pop()}return}
     stats.phases++;let loop=new Uint8Array(8),non=new Uint8Array(8),UE=[];
     for(let x=1;x<48;x+=2)if(x<mate[x]){let a=V(x),b=V(mate[x]);UE.push([a,b]);if(a===b)loop[a]++;else non[a]++,non[b]++}
     if(loop.some(x=>x!==1)||non.some(x=>x!==1))return;stats.loop++;
     let f0=walk(mate,R0,A0),f2=walk(mate,R2,A2),UC=cc(8,UE);
     if(f0.map(norm).sort().join('|')!==X0.slice().sort().join('|'))throw Error("lower face coordinates");
     if(UC.length!==4||UC.some(q=>q.length!==2||len(f2.filter(f=>q.includes(V(f[0]))))!=="1,1,4"))return;stats.upper++;
     let fm=walk(mate,RM,AM);if(fm.length!==12||fm.some(f=>f.length!==4))return;stats.middle++;
     const pm=new Int16Array(96).fill(-1),PE=[];
     for(let x=0;x<48;x++)if(x<mate[x]){let y=mate[x],v=V(x),w=V(y),k=K(x),l=K(y),s=S(x);
      for(let [j,jj] of [[(k+2)%3,(l+1)%3],[(k+1)%3,(l+2)%3]]){let a=idx.get(pk(v,j,k,s)),b=idx.get(pk(w,jj,l,s));if(a===b||pm[a]>=0||pm[b]>=0)throw Error("physical pair");pm[a]=b;pm[b]=a;PE.push([3*v+j,3*w+jj])}}
     let pf=walk(pm,pr,pa),proj=[[],[],[]],physicalRims=[],ok=true;
     for(let f of pf){let lev=f.map((d,i)=>pd[d][3]+pd[pm[f[(i+f.length-1)%f.length]]][3]);if(lev.some(x=>x!==lev[0])){ok=false;break}let fkey=norm(f.map(d=>H(pd[d][0],pd[d][2],pd[d][3])));proj[lev[0]].push(fkey);physicalRims.push({level:lev[0],key:fkey,len:f.length,at:3*pd[f[0]][0]+pd[f[0]][1]})}
     if(!ok||!proj.every((q,i)=>q.sort().join('|')===[f0,fm,f2][i].map(norm).sort().join('|')))return;stats.projection++;
     let PC=cc(24,PE),labels=new Int8Array(24);PC.forEach((G,i)=>G.forEach(x=>labels[x]=i));
     let geo=PC.map((G,i)=>{let n=G.length,r=physicalRims.filter(f=>labels[f.at]===i).length;return[n,2*n,r,(2+n-r)/2]});
     if(geo.some(z=>z[3]!==0))return;stats.planar++;if(PC.length!==3)return;stats.c3++;
     let marks=[0,0,0];for(let f of physicalRims)if(f.level===2&&f.len===1)marks[labels[f.at]]++;
     if(marks.slice().sort((a,b)=>a-b).join(',')!=="2,2,4")return;stats.marks++;
     let inkeys=new Set(X0.filter((_,i)=>ty[i])),I=[[],[],[]];
     for(let f of physicalRims)if(f.level===0&&inkeys.has(f.key))I[labels[f.at]].push(f.len);
     if(!I.every((q,i)=>q.sort((a,b)=>a-b).join(',')===(marks[i]===4?h+","+h:"2")))return;
     stats.path++;
     passing.push([id,mk+":"+mask+":"+P.map(x=>x.join('-')).join('.')+":"+phases.map(x=>x.join('-')).join('.'),Array.from(mate,x=>abc[x]).join(''),Array.from(labels).join(''),marks.join(''),I.map(q=>q.join(',')).join('/'),geo.map(q=>q.join(',')).join('/')]);
    }go(0,base)}
    for(let z in stats)if(z!=="ribbon")c[z]+=stats[z];registry.push([id,mk,mask,Object.values(stats).slice(1)]);
   }
  }
 }
 return {counts:C,registry,passing}
}
return run();