function run(mode,r,eq){
let L=2*r+1,R=L+1+(mode===2?2:0),sg=Array.from({length:R},(_,i)=>i<=L?i%2:i===L+1?1:0),pairs=Array.from({length:L},(_,i)=>[i,i+1]);
if(mode===1)pairs.push([0,L],[0,L]);else pairs.push([0,L+1],[0,L+1],[L+2,L],[L+2,L]);
let U=pairs.length;if(eq)pairs.push([0,L]);let K=pairs.length,lists=Array.from({length:R},(_,i)=>pairs.flatMap((p,j)=>p.includes(i)&&j<U?[j]:[])),opts=lists.map((q,i)=>{
 let f=q.length===2?[q,q.slice().reverse()]:q.flatMap((a,j)=>q.filter((_,h)=>h!==j).map(b=>[a,b,q.find(c=>c!==a&&c!==b)]));
 if(i===0||(mode===2&&i===L)){let a=i===0?L:L+2;f=f.filter(w=>w.indexOf(a)<w.indexOf(a+1))}
 return f.map(w=>eq&&(i===0||i===L)?[w[0],w[1],U,w[2]]:w)
});
let E=2*K+R,V=K+2*R,D=2*E,needF=E-V+2,order=Array(R),planar=0,outer=0,par=0,total=0,wordn=0,rows=[],maxRows=1e5;
let rootEdge=new Int8Array(E),seg=new Int8Array(E),rimIn=new Int16Array(R),tipIn=new Int16Array(R),slots=Array.from({length:K},()=>new Int16Array(4)),next=new Int16Array(D),face=new Int8Array(D),fs=Array.from({length:D},()=>new Int16Array(D)),flen=new Int8Array(D),rot=new Int8Array(K),reqE=new Int16Array(E),startFace=new Int8Array(2);
function testword(){
 wordn++;let ep=0,req=0,full=[0,0];reqE.fill(0);let both=Array(2).fill(0);
 for(let i=0;i<R;i++){
  let w=order[i],e0=ep,old=K+i,sign=sg[i];
  for(let j=0;j<=w.length;j++){
   let e=ep++,a=2*e,b=a+1;rootEdge[e]=i;seg[e]=j;
   if(j===0){next[a]=a;rimIn[i]=b;let bit=1<<both[sign]++;reqE[e]=bit;full[sign]|=bit}
   else slots[w[j-1]][2+sign]=a;
   if(j===w.length){next[b]=b;tipIn[i]=a}
   else slots[w[j]][sign]=b;
  }
  let first=w[0],second=w[1],other=x=>pairs[x][0]===i?pairs[x][1]:pairs[x][0];
  if(other(first)===other(second)){
   let bit=1<<both[sign]++;reqE[e0+1]=bit;full[sign]|=bit
  }
  if(i===0||i===L){let bit=1<<both[sign]++;reqE[e0+2]=bit;if(eq)reqE[e0+3]=bit}
 }
 for(let mask=0;mask<(1<<K);mask++){
  total++;for(let x=0;x<K;x++){let a=slots[x],d=mask>>x&1;for(let j=0;j<4;j++)next[a[j]]=a[(j+(d?3:1))&3]}
  face.fill(-1);let nf=0,ok=true;
  for(let d=0;d<D;d++)if(face[d]<0){if(nf>=needF){ok=false;break}let x=d,len=0;do{face[x]=nf;fs[nf][len++]=x;x=next[x^1]}while(x!==d);flen[nf++]=len}
  if(!ok||nf!==needF)continue;planar++;
  let of=face[rimIn[0]];if(!rimIn.every(x=>face[x]===of))continue;outer++;
  // Split original exterior face at all genuine rim leaves (arrive dart then leave dart).
  let out=fs[of],len=flen[of],idx=0;while(out[idx]!==rimIn[0])idx++;
  let nfaces=nf-1+R,ids=new Int8Array(D),cur=0,rim=[];
  for(let d=0;d<D;d++)if(face[d]!==of)ids[d]=R+face[d]-(face[d]>of?1:0);
  for(let j=1;j<=len;j++){
   let d=out[(idx+j)%len];ids[d]=cur;let rr=rimIn.indexOf(d);if(rr>=0){rim.push(rr);cur++}
  }
  if(cur!==R)throw Error("rim count");
  let masks=[new Int32Array(nfaces),new Int32Array(nfaces)],seen=[new Uint8Array(nfaces),new Uint8Array(nfaces)];
  for(let s=0;s<2;s++){
    let start=ids[tipIn[s===0?0:L]],Q=[start];seen[s][start]=1;
    for(let q=0;q<Q.length;q++){let v=Q[q];for(let e=0;e<E;e++)if(sg[rootEdge[e]]===s){let a=ids[2*e],b=ids[2*e+1];if(a===b)continue;let w=a===v?b:b===v?a:-1;if(w<0||seen[s][w])continue;seen[s][w]=1;masks[s][w]=masks[s][v]^reqE[e];Q.push(w)}}
    if(Q.length!==nfaces)throw Error("not connected tree");
  }
  let dest=[];for(let j=0;j<nfaces;j++)if(masks[0][j]===full[0]&&masks[1][j]===full[1])dest.push(j);
  if(!dest.length)continue;par++;if(rows.length<maxRows)rows.push({w:order.map(x=>x.slice()),mask,rim:rim.slice(),dest:dest.map(v=>Array.from(ids).flatMap((x,d)=>x===v?[d]:[]).join(",")).sort()});
 }
}
function rec(i){if(i===R){testword();return}for(let w of opts[i]){order[i]=w;rec(i+1)}}
rec(0);return{mode,r,eq,R,U,K,wordn,total,planar,outer,par,rows}
}