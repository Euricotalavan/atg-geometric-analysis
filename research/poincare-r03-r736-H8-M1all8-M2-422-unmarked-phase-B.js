
const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],F=[[0,4,15,13],[1,6,10,3],[2,14,20,8],[5,11,23,17],[7,18,22,9],[12,16,21,19]],NF=[[0,25,4,9],[1,7,3,24],[2,10,26,6],[5,8,27,11],[12,29,16,32],[13,31,15,28],[14,33,17,30],[18,35,22,38],[19,37,21,34],[20,39,23,36]],mod=(i,n)=>(i%n+n)%n,HF=[],HS=[],NT=[],prev=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++){HF[F[f][k]]=f;HS[F[f][k]]=k}
for(let q of NF)for(let j=0;j<4;j++)prev[q[j]]=q[(j+3)%4];for(let i=0;i<40;i++)NT[i]=prev[i<24?3*(i/3|0)+(i+1)%3:i^1];
const V=(f,k)=>8*(f/6|0)+C[f%6][mod(k,4)],other=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(g!==f)for(let j=0;j<4;j++)if(V(f,k)===V(g,j+1)&&V(f,k+1)===V(g,j))other[4*f+k]=[g,j];
const opp=([f,k])=>[6*(f/6|0)+other[4*(f%6)+k][0],other[4*(f%6)+k][1]],stat={total:0,proper:0,place:0,normal:0,upper:0,physical:0},placed=[],cache=new Map;
function test(order,off){stat.total++;let q=Array.from({length:40},(_,i)=>i<24?3*order[i/3|0]+mod(i%3-off[i/3|0],3):i),m=[];for(let i=0;i<40;i++)m[q[i]]=q[NT[i]];
 let E=[],used=new Set;for(let i=0;i<24;i++)if(m[i]<24&&m[i]>i){let j=m[i],f=HF[i],g=HF[j],id=Math.min(f,g)*6+Math.max(f,g);if(f===g||used.has(id))return;used.add(id);E.push([i,j,f,g])}if(E.length!==4)throw Error('direct');stat.proper++;
 let key=E.map(([i,j])=>i+':'+j).join('|'),L=cache.get(key);
 if(!L){L=[];let adj=Array.from({length:6},()=>[]);for(let[i,j,f,g]of E){adj[f].push(g);adj[g].push(f)}let comps=[],seen=new Set;
 for(let i=0;i<6;i++)if(!seen.has(i)){let z=[i];seen.add(i);for(let x of z)for(let y of adj[x])if(!seen.has(y)){seen.add(y);z.push(y)}comps.push(z.sort((a,b)=>a-b))}
 let P=Array(6).fill(null),iso=[];
 function group(j,c){if(j===comps.length){L.push(P.map(p=>p.slice()));return}let g=comps[j],f=g[0];
 if(g.length===1){P[f]=[6*c,0];iso.push(c);group(j+1,c+1);iso.pop();for(let old of iso)if(!P.some(p=>p&&p[0]===6*old+1))for(let k=0;k<4;k++){P[f]=[6*old+1,k];group(j+1,c)}P[f]=null;return}
 P[f]=[6*c,0];
 let usedF=new Set([6*c]);
 function faceRec(){if(g.every(x=>P[x])){for(let a of g)for(let b of g)if(a<b&&((P[a][0]%6>>1)!==(P[b][0]%6>>1))!==used.has(a*6+b))return;group(j+1,c+1);return}
 let x=g.find(v=>!P[v]&&adj[v].some(w=>P[w]));
 for(let y=6*c;y<6*c+6;y++)if(!usedF.has(y))for(let k=0;k<4;k++){P[x]=[y,k];if(E.every(([i,j,a,b])=>!P[a]||!P[b]||opp([P[a][0],mod(P[a][1]+HS[i],4)]).join()===[P[b][0],mod(P[b][1]+HS[j],4)].join())){usedF.add(y);faceRec();usedF.delete(y)}P[x]=null}
 }faceRec();P[f]=null;
 }group(0,0);cache.set(key,L);}
 for(let P of L){stat.place++;let record=[order.slice(),off.slice(),P.map(q=>q.slice()),false];placed.push(record);
 let S=HF.map((f,i)=>[P[f][0],mod(P[f][1]+HS[i],4)]),partner=new Map,occupied=new Set,ok=true;
 for(let i=24;i<40;i+=2){let a=m[i],b=m[i+1],[f,k]=opp(S[a]),[g,l]=opp(S[b]);if(f===g||P.some(p=>p[0]===f||p[0]===g)||occupied.has(f*4+k)||occupied.has(g*4+l)){ok=false;break}occupied.add(f*4+k);occupied.add(g*4+l);
 let p=null;for(let s of [-1,1])for(let t=0;t<4;t++){let M=Array.from({length:4},(_,j)=>V(g,t+s*j));if(M[k]===V(g,l+1)&&M[(k+1)%4]===V(g,l))p=M}
 let q=Array.from({length:4},(_,j)=>V(f,p.indexOf(V(g,j)))),R=[g,...p],T=[f,...q];if(!p||partner.has(f)&&partner.get(f).join()!==R.join()||partner.has(g)&&partner.get(g).join()!==T.join()){ok=false;break}partner.set(f,R);partner.set(g,T)}
 if(ok){record[3]=true;stat.normal++}
 }
}
function match(L){if(!L.length)return [[]];let a=L[0],out=[];for(let b of L.slice(1))for(let q of match(L.filter(v=>v!==a&&v!==b)))out.push([a,b,...q]);return out}
let V0=[0,1,2,3,4,5,6,7],perms=L=>L.length===0?[[]]:L.flatMap(x=>perms(L.filter(v=>v!==x)).map(p=>[x,...p]));
for(let mask=0;mask<256;mask++){let H=V0.filter(v=>mask>>v&1),L=V0.filter(v=>!(mask>>v&1));if(H.length!==4)continue;for(let X of perms(H.slice(1)))for(let Y of match(L)){let order=[H[0],...X,...Y],off=Array(8).fill(0),free=[0,1,2,3,5,7];for(let k=0;k<729;k++){let z=k;for(let h of free){off[h]=z%3;z=z/3|0}test(order,off)}}}
placed.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));return{stat,placed};
