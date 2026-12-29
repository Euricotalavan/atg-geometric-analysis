
const F=part[0]===2?
[[0,25,4,28],[1,27,3,24],[2,29,5,26],[6,31,10,34],[7,33,9,30],[8,35,11,32],[12,37,16,40],[13,39,15,36],[14,41,17,38],[18,43,22,46],[19,45,21,42],[20,47,23,44]]:
[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]];
const n=F.length,C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],W=[[1,2,4],[0,5,3],[3,6,0],[2,1,7],[5,0,6],[4,7,1],[7,4,2],[6,3,5]],mod=(x,y)=>(x%y+y)%y,face=[],pos=[],prev=[],next=[],rho=[],tau=[],owner=[];
for(let i=0;i<n;i++)for(let k=0;k<4;k++){let x=F[i][k];face[x]=i;pos[x]=k;next[x]=F[i][(k+1)%4];prev[x]=F[i][(k+3)%4];}
for(let i=0;i<4*n;i++){rho[i]=i<24?3*(i/3|0)+(i+1)%3:i^1;owner[i]=i<24?i/3|0:8+(i-24)/2|0}
for(let i=0;i<4*n;i++)tau[i]=prev[rho[i]];
// Explicit literal neighbor table, derived from reversed oriented edge endpoints.
const neighbor=[];for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(g!==f)for(let j=0;j<4;j++)if(C[f][k]===C[g][(j+1)%4]&&C[f][(k+1)%4]===C[g][j])neighbor[4*f+k]=[g,j];
const corner=(f,k)=>8*(f/6|0)+C[f%6][mod(k,4)],opp=q=>{let[f,k]=q,[g,t]=neighbor[4*(f%6)+k];return[6*(f/6|0)+g,t]};
const stat={total:0,proper:0,place:0,h0low:0,upper:0,caps:0,physical:0},raw=[];
function DSU(V,E){let p=new Map(V.map(x=>[x,x]));function root(x){while(p.get(x)!==x)x=p.get(x);return x}for(let[a,b]of E)p.set(root(a),root(b));let G=new Map;for(let x of V){let r=root(x);if(!G.has(r))G.set(r,[]);G.get(r).push(x)}return [...G.values()]}
function test(hn,off){stat.total++;let m=Array(24),pair=[],used=new Set;
 for(let v=0;v<8;v++)for(let i=0;i<3;i++){let w=W[v][i];if(w<v)continue;let j=W[w].indexOf(v),x=3*hn[v]+mod(i-off[v],3),y=3*hn[w]+mod(j-off[w],3),a=face[x],b=face[y],id=Math.min(a,b)*n+Math.max(a,b);if(a===b||used.has(id))return;used.add(id);pair.push([x,y,a,b]);m[x]=y;m[y]=x}
 stat.proper++;
 let groups=DSU(Array.from({length:n},(_,i)=>i),pair.map(([x,y,a,b])=>[a,b])),P=Array(n).fill(null);
 groups.sort((a,b)=>a[0]-b[0]);
 for(let c=0;c<groups.length;c++){let g=groups[c];if(g.length>6)return;P[g[0]]=[6*c,0];
 let used=new Set([6*c]);
 while(g.some(i=>P[i]===null)){let i=g.find(i=>P[i]===null&&pair.some(([x,y,a,b])=>a===i&&P[b]||b===i&&P[a])),valid=[];
 for(let f=6*c;f<6*c+6;f++)if(!used.has(f))for(let k=0;k<4;k++){P[i]=[f,k];if(pair.every(([x,y,a,b])=>!P[a]||!P[b]||opp([P[a][0],mod(P[a][1]+pos[x],4)]).join()===[P[b][0],mod(P[b][1]+pos[y],4)].join()))valid.push([f,k]);P[i]=null}
 if(valid.length!==1)return;P[i]=valid[0];used.add(P[i][0]);}
 }
 stat.place++;let S=face.map((f,i)=>[P[f][0],mod(P[f][1]+pos[i],4)]),rr={hn:hn.slice(),off:off.slice(),m,P:P.map(q=>q.slice()),h0low:false,upper:false,caps:false,physical:false};raw.push(rr);
 let D=new Map(S.map((q,i)=>[q.join(),i])),low=Array.from({length:(S.length-24)/2},(_,i)=>8+i),L=[],cnt=new Map(low.map(v=>[v,0]));
 for(let i=24;i<S.length;i++){let j=D.get(opp(S[i]).join());if(j===undefined)cnt.set(owner[i],cnt.get(owner[i])+1);else{if(j<24)return;L.push([owner[i],owner[j]])}}
 for(let g of DSU(low,L)){let open=g.reduce((s,v)=>s+cnt.get(v),0);if(g.length>4||g.length===4&&open||open===0&&![1,4].includes(g.length))return}
 rr.h0low=true;stat.h0low++;
 const mate=new Map,h1=new Map,key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
 function put(M,a,b){if(a===b||M.has(a)&&M.get(a)!==b||M.has(b)&&M.get(b)!==a)return false;M.set(a,b);M.set(b,a);return true}
 for(let i=0;i<S.length;i++){let[f,k]=S[i],[g,l]=S[rho[i]],u=corner(f,k+1),v=corner(g,l),a=f+':'+u,b=g+':'+v,kk=key(u,v),id=key(a,b);if(!put(mate,a,b)||h1.has(kk)&&h1.get(kk)!==id)return;h1.set(kk,id)}
 let E=[...h1.keys()].map(k=>k.split('|').map(Number)),V=[...new Set(E.flat())],ad=new Map(V.map(v=>[v,[]]));for(let[a,b]of E){ad.get(a).push(b);if(a!==b)ad.get(b).push(a)}
 for(let g of DSU(V,E)){let loop=g.some(v=>ad.get(v).includes(v)),d=g.map(v=>ad.get(v).length+Number(ad.get(v).includes(v)));if(g.length>(loop?2:8)||d.some(x=>x>3)||d.every(x=>x===3)&&g.length!==(loop?2:8))return;if(!loop){let P=new Map;function match(i){if(i===g.length)return true;for(let v=0;v<8;v++){if(i===0&&v!==0||[...P.values()].includes(v)||ad.get(g[i]).some(u=>P.has(u)&&![1,2,4].includes(P.get(u)^v)))continue;P.set(g[i],v);if(match(i+1))return true;P.delete(g[i])}return false}if(!match(0))return}}
 rr.upper=true;stat.upper++;
 let cap=[],seen=new Set;for(let i=0;i<24;i++)if(!seen.has(i)){let z=i,v=[],e=[];do{seen.add(z);v.push(corner(...S[z]));let a=S[m[z]],b=S[rho[m[z]]];e.push(key(a[0]+':'+corner(a[0],a[1]+1),b[0]+':'+corner(...b)));z=rho[m[z]]}while(z!==i);if(v.length!==4)return;if(new Set(v).size!==4){if(new Set(v).size!==2)return;let t=e.filter((_,j)=>v[j]!==v[(j+1)%4]);if(t.length!==2||t[0]!==t[1])return}cap.push([v,e])}
 for(let i=0;i<cap.length;i++)for(let j=0;j<i;j++){let[v,e]=cap[i],[w,f]=cap[j],z=[...new Set(v.filter(x=>w.includes(x)))];if(z.length&&(new Set(v).size!==4||new Set(w).size!==4||z.length!==2||!e.some(x=>f.includes(x))))return}
 rr.caps=true;stat.caps++;
 function pos2(q,end,other){let f=q[0],v=corner(f,q[1]+end),a=(f%6)>>1,b=(opp(q)[0]%6)>>1;if(other)b=3-a-b;let g=6*(f/6|0)+2*b+((v>>b)&1),j=C[g%6].indexOf(v%8),k=Number(opp([g,j])[0]===f);if(!k&&opp([g,mod(j-1,4)])[0]!==f)throw Error('position');return 8*g+2*j+k}
 let lift=new Map;for(let i=0;i<S.length;i++)for(let s of [0,1])if(!put(lift,pos2(S[i],1,s),pos2(S[rho[i]],0,s)))return;
 let disk=new Map;for(let v of lift.keys()){let f=v>>3;if(!disk.has(f))disk.set(f,[]);disk.get(f).push(v)}
 let comp=DSU([...disk.keys()],[...lift].map(([a,b])=>[a>>3,b>>3])),rot=new Map;for(let q of disk.values()){q.sort((a,b)=>a-b);q.forEach((a,i)=>rot.set(a,q[(i+1)%q.length]))}
 let U=new Set(lift.keys()),b=0;while(U.size){let x=U.values().next().value,y=x;b++;do{U.delete(y);y=lift.get(rot.get(y))}while(y!==x)}rr.phys=[disk.size,lift.size/2,comp.length,b];
 if(2*comp.length-disk.size+lift.size/2-b!==0)return;rr.physical=true;stat.physical++;throw Error('unexpected pass');
}
const V=[0,1,2,3,4,5,6,7];function matchings(L){if(!L.length)return [[]];let a=L[0],out=[];for(let b of L.slice(1))for(let q of matchings(L.filter(x=>x!==a&&x!==b)))out.push([a,b,...q]);return out}
function phase(order,free){let hn=Array(8),off=Array(8).fill(0);for(let h=0;h<8;h++)hn[order[h]]=h;for(let i=0;i<3**free.length;i++){let x=i;for(let h of free){off[order[h]]=x%3;x=x/3|0}test(hn,off)}}
if(part[0]===2){for(let order of matchings(V))phase(order,[1,3,5,7])}else{for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=a+1;c<8;c++)if(c!==b)for(let d=a+1;d<8;d++)if(d!==b&&d!==c){let x=[a,b,c,d],L=V.filter(v=>!x.includes(v));for(let y of matchings(L))phase(x.concat(y),[0,1,2,3,5,7])}}
raw.sort((a,b)=>JSON.stringify([a.hn,a.off]).localeCompare(JSON.stringify([b.hn,b.off])));return{F,rho,tau,stat,raw};
