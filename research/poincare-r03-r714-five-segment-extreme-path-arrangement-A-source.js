function run(input){
const result=[];let tested=0,planar=0,bad=0;const hist={};
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function between(a,x,b){return a<b?a<x&&x<b:a<x||x<b}
for(let idx=0;idx<input.length;idx++){
 const {o,l,E}=input[idx],c=E.length,N=30+4*c,pos=[];o.forEach((x,i)=>pos[x]=i);
 const orders=Array.from({length:5},(_,a)=>perms(E.map((e,j)=>e.includes(a)?j:-1).filter(j=>j>=0)));
 const alpha=Array(N).fill(-1),sigma=Array(N).fill(-1);
 const pair=(a,b)=>{alpha[a]=b;alpha[b]=a};
 for(let i=0;i<10;i++){let x=o[i],y=o[(i+1)%10];pair(3*x+1,3*y);sigma[3*x]=3*x+1;sigma[3*x+1]=3*x+2;sigma[3*x+2]=3*x;}
 const crossIn=(j,a)=>30+4*j+2*E[j].indexOf(a);
 for(let j=0;j<c;j++){const [a,b]=E[j],d=30+4*j;
 let s=between(pos[2*a],pos[2*b],pos[2*a+1])?[d,d+2,d+1,d+3]:[d,d+3,d+1,d+2];
 s.forEach((x,i)=>sigma[x]=s[(i+1)%4]);}
 const cur=[];
 function evalRow(){
 tested++;
 const arcEdges=[],netEdges=[];
 for(let a=0;a<5;a++){
  let p=3*(2*a)+2,ord=cur[a];
  for(let j of ord){let d=crossIn(j,a);pair(p,d);arcEdges.push([p,d,a]);p=d+1}
  let q=3*(2*a+1)+2;pair(p,q);arcEdges.push([p,q,a]);
 }
 // combinatorial face cycles
 let F=0,fc=Array(N).fill(-1),sz=[];
 for(let d=0;d<N;d++)if(fc[d]<0){let x=d,k=0;do{fc[x]=F;k++;x=sigma[alpha[x]]}while(x!==d);sz.push(k);F++}
 // vertices=10+c edges=(30+4c)/2; disk ribbon genus0 iff F=c+7
 if(F!==2-(10+c)+N/2)return;
 planar++;
 let fext=-1;for(let d=0;d<N;d++){if(d<30&&d%3===2)continue;let z=fc[d];if(sz[z]===10&&o.every(x=>fc[3*x]===z||fc[3*x+1]===z)&&Array.from({length:N},(_,i)=>i).every(i=>fc[i]!==z||i<30&&i%3!==2)){fext=z;break}}
 if(fext<0){bad++;return;}
 let fmask=Array(F).fill(-1),m=0;
 function set(f,w){if(f===fext)return false;if(fmask[f]>=0&&fmask[f]!==w)return false;fmask[f]=w;return true}
 for(let i=0;i<10;i++){let x=o[i],y=o[(i+1)%10];m^=1<<l[x>>1];let f=fc[3*x+1],g=fc[3*y];if(f===fext)f=g;else if(g!==fext){bad++;return;}if(!set(f,m)){bad++;return}}
 let change=true;
 while(change){change=false;for(let [d,e,a] of arcEdges){let f=fc[d],g=fc[e],w=1<<l[a];if(f===fext||g===fext){bad++;return}if(fmask[f]>=0){if(fmask[g]<0){fmask[g]=fmask[f]^w;change=true}else if(fmask[g]!== (fmask[f]^w)){bad++;return}}else if(fmask[g]>=0){fmask[f]=fmask[g]^w;change=true}}}
 if(fmask.some((x,i)=>i!==fext&&x<0)){bad++;return;}
 let h=[],zeroEdges=[];
 const vert=d=>d<30?Math.floor(d/3):10+Math.floor((d-30)/4);
 for(let j=0;j<c;j++){
 let d=30+4*j,bits=Array.from({length:4},(_,k)=>fmask[fc[d+k]]);
 let isExt=bits.includes(0);
 if(isExt)h.push(j);
 }
 for(let [d,e,a] of arcEdges){let f=fc[d],g=fc[e];if(fmask[f]===0||fmask[g]===0)zeroEdges.push({v:[vert(d),vert(e)],a,z:fmask[f]===0?f:g})}
 // path trace starting at genuine extreme endpoints
 let adj=Array.from({length:10+c},()=>[]);
 zeroEdges.forEach((z,j)=>{adj[z.v[0]].push(j);adj[z.v[1]].push(j)});
 let used=new Set(),P=[];
 for(let s=0;s<10;s++)if(adj[s].length&& !used.has(adj[s][0])){
 let v=s,Z=[],A=[],V=[s],cnt=0;
 while(true){let edge=adj[v].find(e=>!used.has(e));if(edge===undefined)break;used.add(edge);let z=zeroEdges[edge];A.push(z.a);Z.push(z.z);v=z.v[0]===v?z.v[1]:z.v[0];V.push(v);if(++cnt>20)throw Error("trace");if(v<10)break}
 if(v>=10)throw Error("open path");
 if(!Z.every(x=>x===Z[0]))throw Error("zero face transition");
 P.push({v:V,a:A,z:Z[0]});
 }
 let loops=[];while(used.size<zeroEdges.length){let first=zeroEdges.findIndex((_,i)=>!used.has(i));let s=zeroEdges[first].v[0],v=s,V=[s],A=[],Z=[];do{let edge=adj[v].find(e=>!used.has(e));if(edge===undefined)throw Error("open loop");used.add(edge);let z=zeroEdges[edge];v=z.v[0]===v?z.v[1]:z.v[0];V.push(v);A.push(z.a);Z.push(z.z);}while(v!==s);if(!Z.every(x=>x===Z[0]))throw Error("loop zero face transition");loops.push({v:V,a:A,z:Z[0]})}
 P.sort((x,y)=>x.v[0]-y.v[0]);
 const k=P.reduce((s,p)=>s+p.v.length-2,0), key=[c,h.length,k,P.map(p=>p.v.length-2).sort().join(""),loops.length].join(":");
 hist[key]=(hist[key]||0)+1;result.push({idx,ord:cur.map(x=>[...x]),h,P,loops});
 }
 function go(a){if(a===5){evalRow();return;}for(let p of orders[a]){cur[a]=p;go(a+1)}}
 go(0);
}
return {tested,planar,bad,hist,result};}
return run(input);