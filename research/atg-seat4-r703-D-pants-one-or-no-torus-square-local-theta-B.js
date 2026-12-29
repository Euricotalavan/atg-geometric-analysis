// Independent exact D alternative small cap phase replay, direct dart successor and true edge occurrences.
function run(){
const mats=[];
for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3-c;d++){
 const X=[a,b,3-a-b],Y=[c,d,3-c-d],Z=X.map((x,i)=>3-x-Y[i]);if(Z.some(x=>x<0))continue;
 const M=[X,Y,Z],adj=Array.from({length:6},()=>[]);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(M[i][j]){adj[i].push(j+3);adj[j+3].push(i)}
 const vis=new Set([0]),Q=[0];while(Q.length)for(const y of adj[Q.pop()])if(!vis.has(y)){vis.add(y);Q.push(y)}
 if(vis.size===6)mats.push(M);
}
const out={one:{cand:0,pass:0,stat:{},flags:"",rows:[]},none:{cand:0,pass:0,stat:{},flags:"",rows:[]}};
const labels=["hex-loop-cross","repeat-neighbor","four-plus-neighbors","bad-square","one-pure","none-pure","none-mixed","normal-cycle-path","pass"];
function test(lane,key,T){
 const a=out[lane];a.cand++;
 const edge=[];for(let d=0;d<18;d+=2)edge.push([T[d],T[d^1]]);
 const n=Math.max(...T)+1,incident=Array.from({length:n},()=>[]);
 for(let [u,v] of edge){incident[u].push(v);incident[v].push(u)}
 const A=incident[0],B=incident[1],h=[...A,...B],R=new Set(h);
 const test0=edge.some(([u,v])=>u<2&&v<2);
 const share=A.filter(x=>B.includes(x));
 let code=8,rows=[];
 if(test0)code=0;
 else if([A,B].some(x=>new Set(x).size!==x.length))code=1;
 else if(R.size>3)code=2;
 else if(edge.some(([u,v])=>u>=2&&v>=2&&(R.has(u)||R.has(v)))||[...R].some(x=>new Set(incident[x]).size!==incident[x].length))code=3;
 else if(lane==="one"&&(share.length!==2||A.filter(x=>!B.includes(x)).length!==1||A.filter(x=>!B.includes(x)).some(x=>incident[x].length!==1)))code=4;
 else if(lane==="none"&&(share.length<1||share.length>2||share.length===1&&R.size!==3||share.length===2&&R.size!==2))code=5;
 else if(lane==="none"&&share.length===1&&[...R].filter(x=>!share.includes(x)).some(x=>incident[x].length!==1))code=6;
 else{
  const seen=new Set([0,1,...R]);
  for(let x=2;x<n;x++)if(!seen.has(x)){
   const C=[],Q=[x];seen.add(x);
   while(Q.length){const u=Q.pop();C.push(u);for(const v of incident[u])if(!seen.has(v)){seen.add(v);Q.push(v)}}
   rows.push([C.every(u=>incident[u].length===2)?"C":"P",C.length])
  }
  if(rows.some(([c,k])=>c==="C"?k!==1&&k!==4:k>4))code=7;
 }
 const p=labels[code];a.stat[p]=(a.stat[p]||0)+1;a.flags+=code;
 if(code===8){a.pass++;a.rows.push([key,A,B,rows,incident])}
}
const Fpat=[0,1,5,6,7,1,0,2,3,4],Gpat=[0,2,3,4];
for(let m=0;m<mats.length;m++){
 const M=mats[m],stars=Array.from({length:6},()=>[]),v=[];
 let e=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let q=0;q<M[i][j];q++){stars[i].push(2*e);stars[j+3].push(2*e+1);v[2*e]=i;v[2*e+1]=j+3;e++}
 for(let rot=0;rot<64;rot++){
  const sig=Array(18);
  for(let i=0;i<6;i++){const a=[...stars[i]];if(rot>>i&1)a.reverse();for(let j=0;j<3;j++)sig[a[j]]=a[(j+1)%3]}
  const done=new Set,ff=[];
  for(let x=0;x<18;x++)if(!done.has(x)){const f=[];let d=x;do{done.add(d);f.push(d);d=sig[d^1]}while(d!==x);ff.push(f)}
  if(ff.map(x=>x.length).sort((a,b)=>a-b).join()!=="4,4,10")continue;
  const F=ff.find(f=>f.length===10), G=ff.filter(f=>f.length===4);
  for(let sw=0;sw<2;sw++)for(let fd of [1,-1])for(let fp=0;fp<10;fp++)for(let gd of [1,-1])for(let gp=0;gp<4;gp++){
   const T=Array(18);
   F.forEach((d,k)=>T[d]=Fpat[((fd*(k-fp)%10)+10)%10]);
   G[sw].forEach((d,k)=>T[d]=Gpat[((gd*(k-gp)%4)+4)%4]);
   G[1-sw].forEach((d,k)=>T[d]=8+k);
   test("one",[m,rot,sw,fd,fp,gd,gp],T);
  }
  for(let fd of [1,-1])for(let fp=0;fp<10;fp++)for(let dir of [1,-1])for(let phase=0;phase<4;phase++){
   const T=Array(18);
   F.forEach((d,k)=>T[d]=Fpat[((fd*(k-fp)%10)+10)%10]);
   G[0].forEach((d,k)=>T[d]=8+k);
   G[1].forEach((d,k)=>T[d]=8+((dir*(k-phase)%4+4)%4));
   test("none",[m,rot,fd,fp,dir,phase],T);
  }
 }
}
return out
}
return run();