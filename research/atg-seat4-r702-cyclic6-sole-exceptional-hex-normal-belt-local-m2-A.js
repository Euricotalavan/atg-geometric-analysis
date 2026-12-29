// R702 exact necessary cyclic6 H(6,4,4) domain and local M2 T-component test. Version A.
function run(){
 const mats=[];
 for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3-c;d++){
   const R0=[a,b,3-a-b],R1=[c,d,3-c-d],R2=R0.map((x,i)=>3-x-R1[i]);
   if(R2.some(x=>x<0))continue;
   const M=[R0,R1,R2],adj=Array.from({length:6},()=>[]);
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j]){adj[i].push(j+3);adj[j+3].push(i)}
   const vis=new Set([0]),Q=[0];
   while(Q.length)for(const w of adj[Q.pop()])if(!vis.has(w)){vis.add(w);Q.push(w)}
   if(vis.size===6)mats.push(M);
 }
 const counts={matrices:mats.length,rotations:0,threeHex:0,repeatedCorner:0,identityCandidate:0,cyclicParity:0,normalBeltCandidate:0,pass:0};
 const stats={},rows=[];
 for(let mi=0;mi<mats.length;mi++){
  const M=mats[mi];
  const stars=Array.from({length:6},()=>[]),ends=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<M[i][j];k++){
    const e=ends.length;ends.push([i,j+3]);stars[i].push(2*e);stars[j+3].push(2*e+1)
  }
  const orig=d=>ends[d>>1][d&1];
  for(let rot=0;rot<64;rot++){
   counts.rotations++;
   const sig=Array(18);
   for(let i=0;i<6;i++){
    const s=[...stars[i]];if((rot>>i)&1)s.reverse();
    for(let j=0;j<3;j++)sig[s[j]]=s[(j+1)%3];
   }
   const vis=new Set(),faces=[];
   for(let d=0;d<18;d++)if(!vis.has(d)){
    const f=[];let z=d;do{vis.add(z);f.push(z);z=sig[z^1]}while(z!==d);
    faces.push(f);
   }
   if(faces.length!==3||faces.some(f=>f.length!==6))continue;
   counts.threeHex++;
   if(!faces.some(f=>new Set(f.map(orig)).size<6)){counts.identityCandidate++;continue}
   counts.repeatedCorner++;
   let ok=false;
   for(let bits=0;bits<8;bits++){
    const signs=Array(18);
    for(let j=0;j<3;j++)for(let k=0;k<6;k++)signs[faces[j][k]]=((bits>>j)&1)^(k&1);
    if(signs.every((x,k)=>x!==signs[k^1])){ok=true;break}
   }
   if(!ok)continue;counts.cyclicParity++;
   for(let f=0;f<3;f++)for(let a=0;a<6;a++){
    const F=Array.from({length:6},(_,i)=>faces[f][(a+i)%6]),G=faces[(f+1)%3],H=faces[(f+2)%3];
    const p=F[0]^1,q=F[3]^1;
    if(F.includes(p)||F.includes(q)||G.includes(p)===G.includes(q))continue;
    const pj=G.includes(p)?G.indexOf(p):G.indexOf(q),qk=H.includes(p)?H.indexOf(p):H.indexOf(q);
    for(const dir of [1,-1]){
      const phase=(qk-dir*pj+12)%6,T=Array(18);
      counts.normalBeltCandidate++;
      for(let i=0;i<6;i++)T[F[i]]=i;
      for(let j=0;j<6;j++)T[G[j]]=T[H[(dir*j+phase+12)%6]]=6+j;
      const adj=Array.from({length:12},()=>[]);
      for(let d=0;d<18;d+=2){adj[T[d]].push(T[d^1]);adj[T[d^1]].push(T[d])}
      const seen=new Set(),C=[];
      for(let i=0;i<12;i++)if(!seen.has(i)){
       const Q=[i],vs=[];seen.add(i);
       while(Q.length){let x=Q.pop();vs.push(x);for(const y of adj[x])if(!seen.has(y)){seen.add(y);Q.push(y)}}
       C.push(vs.sort((x,y)=>x-y));
      }
      const ex=C.find(v=>v.includes(0));if(ex.length!==3||!ex.includes(3))throw Error("compulsory path lost");
      const rest=C.filter(v=>!v.includes(0));
      const type=rest.map(v=>(v.some(x=>x<6)?"P":"C")+v.length).sort().join(",");
      stats[type]=(stats[type]||0)+1;
      const pass=rest.every(v=>v.some(x=>x<6)?v.length<=4:(v.length===1||v.length===4));
      if(pass)counts.pass++;
      rows.push([mi,rot,f,a,dir,phase,type,pass?1:0]);
    }
   }
  }
 }
 return {counts,stats,rows};
}
return run();
