
let Q=Function("maps","nativeSource","cfg",stateSource)(maps,nativeSource,cfg),{R,V,ports,open,states,high:highSlots}=Q,keys=[...states].sort(),HS=new Set(highSlots);
function match(A){if(!A.length)return[[]];let last=A.at(-1),O=[];for(let a of A.slice(0,-1))for(let B of match(A.filter(b=>b!==a&&b!==last)))O.push([...B,[a,last]]);return O}
let M=match(open),port=new Int8Array(38).fill(-1);ports.forEach((A,i)=>A.forEach(d=>port[d]=i));
let out={states:states.size,match:0,capPrefix:0,pass:0,assign:0},h=new Int8Array(38),fid=new Int8Array(38),len=new Int8Array(38),type=new Int8Array(38),ext=new Int8Array(38),L=new Int8Array(38),zeroOk=new Int8Array(4),paths=[],pass=[];
for(let key of keys){for(let i=0;i<38;i++)h[i]=key.charCodeAt(i)-66;
 for(let p of M){out.match++;for(let [a,b]of p)h[a]=b,h[b]=a;fid.fill(-1);let f=0,high=0,bad=false;
 for(let d=0;d<38;d++)if(fid[d]<0){let j=d,k=0,ty=0,e=0;do{fid[j]=f;k++;if(HS.has(j))ty=1;if(port[j]>=0)e++;j=R[h[j]];if(k>6){bad=true;break}}while(j!==d);if(bad||!ty&&k>4){bad=true;break}if(!e&&(ty?k!==1&&k!==4&&k!==6:k!==1&&k!==4)){bad=true;break}len[f]=k;type[f]=ty;ext[f]=e;high+=ty;f++}
 if(bad||high!==3)continue;let fixedHigh=0,possible=true;for(let i=0;i<f;i++){if(type[i]&&len[i]>4)fixedHigh++;let max=type[i]?6:4;if(len[i]+Math.max(0,ext[i]-2)>max){possible=false;break}}
 if(!possible||fixedHigh>1)continue;out.capPrefix++;L.set(len);
 let pairsF=p.map(([a,b],i)=>{zeroOk[i]=port[a]!==port[b]?1:0;return[fid[a],fid[b]]});let success=0;
 function rec(i,zero){if(i===4){let hc4=0,hc6=0,mono=0;for(let j=0;j<f;j++){let ell=L[j];if(type[j]){if(ell===4)hc4++;else if(ell===6)hc6++;else if(ell===1)mono++;else return}else if(ell===1)mono++;else if(ell!==4)return}if(hc6===1&&(hc4===2||hc4===0)&&mono<=8){success++;out.assign++}return}
 let [a,b]=pairsF[i],A=type[a]?6:4,B=type[b]?6:4,max=a===b?Math.floor((A-L[a])/2):Math.min(A-L[a],B-L[b]),min=!zero&&zeroOk[i]?0:1;for(let k=min;k<=max;k++){L[a]+=k;L[b]+=k;rec(i+1,zero||k===0);L[a]-=k;L[b]-=k}}
 rec(0,false);if(success){out.pass++;pass.push([key,p,success])}
 }}
return{init:Q.stats,C:Q.C,ports,statesSha:hash(keys.join('\n')),out,pass}
