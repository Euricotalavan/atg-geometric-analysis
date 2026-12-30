
let out=[];const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));function groups(k,min=1){if(k===0)return[[]];let R=[];for(let i=min;i<=k;i++)for(let p of groups(k-i,i))R.push([i,...p]);return R}
function combinations(G,f){function rec(i,a){if(i===G.length){f(a);return}for(let x of G[i])rec(i+1,[...a,x])}rec(0,[])}
function join(M){let face=[],m=[],third=[],krole=[],F=[],D=0;for(let [j,x] of M.entries()){let s=F.length;for(let [i,C] of x.faces.entries()){F.push(C.map(d=>d+D));krole.push([j,x.role[i]]);for(let d of C)face[d+D]=i+s}for(let d=0;d<x.m.length;d++){m.push(x.m[d]+D);third.push(x.fid[d-d%3+(d+2)%3]+s)}D+=x.m.length}return{F,m,face,third,krole}}
function pairs(A){if(!A.length)return[[]];let [a,...R]=A,O=[];for(let b of R)for(let Q of pairs(R.filter(c=>c!==b)))O.push([[a,b],...Q]);return O}
function topo(m,r,V){let f=[],F=[],S=new Set;for(let d=0;d<m.length;d++)if(!S.has(d)){let L=[],x=d;do{L.push(x);S.add(x);f[x]=F.length;x=r[m[x]]}while(x!==d);F.push(L)}let n=1+Math.max(...V),P=arr(n,i=>i);function root(i){while(P[i]!==i)i=P[i];return i}for(let i=0;i<m.length;i++)P[root(V[i])]=root(V[m[i]]);let t=arr(n,i=>root(i)),G=[...new Set(t)],gen=G.map(x=>{let v=t.filter(y=>y===x).length,e=m.filter((_,d)=>t[V[d]]===x).length/2,b=F.filter(A=>t[V[A[0]]]===x).length;return(2-v+e-b)/2});return{F,t:t.map(x=>G.indexOf(x)),gen}}
let Hm=[{alpha:[2,4,0,5,1,3],rot:[1,0,3,4,5,2],v:[0,0,1,1,1,1],cap:[0,3,2,1,5,4],p:[0,0]}, {alpha:[3,4,5,0,1,2],rot:[1,2,0,4,5,3],v:[0,0,0,1,1,1],cap:[0,4,2,3,1,5],p:[0,1]}];
for(let G of groups(5)){let capPass=0,genPass=0,topPass=0;let choices=G.map(k=>maps.find(x=>x.n===2*k&&x.L.every(l=>l===6)).rows),cnt=0,hit=0,rows=[];
combinations(choices,M=>{for(let j=1;j<M.length;j++)if(G[j]===G[j-1]&&M[j].m.join(',')<M[j-1].m.join(','))return;let X=join(M),F=X.F;
for(let c=0;c<5;c++){if(G[X.krole[c][0]]===1||(F[c].filter(d=>X.face[X.m[d]]===c).length/2)===0)continue;
for(let PP of pairs(arr(5,i=>i).filter(i=>i!==c))){let S=Array(G.length).fill(false);S[X.krole[c][0]]=true;for(let h=0;h<G.length;h++)for(let [a,b]of PP)if(S[X.krole[a][0]]||S[X.krole[b][0]])S[X.krole[a][0]]=S[X.krole[b][0]]=true;if(S.includes(false))continue;
for(let [i,N]of Hm.entries()){let U=Array(30).fill(-1),R=N.rot.slice(),V=N.v.slice(),P=N.p.slice(),p=Math.max(...P)+1;
for(let k=0;k<12;k++){let d=6+2*k;R.push(d+1,d);V.push(2+k,2+k);P.push(p+2*Math.floor(k/6)+k%2)}
function phase(k){if(k===3){cnt++;let inv=[];for(let d=0;d<30;d++)inv[U[d]]=d;let m=U.map(d=>inv[X.m[d]]),T=topo(m,R,V),L=T.F.map(F=>F.length).sort((a,b)=>a-b);if(L.join(',')!=='1,1,1,1,1,1,1,1,4,4,4,4,6')return;capPass++;if(T.gen.some(g=>g<0||g>1||g%1))return;genPass++;if(T.t[0]!==T.t[1]&&i===1)return;topPass++;let C=T.t[ i===0?1:0];if(i===0&&T.gen[C]!==1)return;
let A=Array.from({length:14},()=>Array(5).fill(0));for(let d=0;d<30;d++){A[V[d]][X.third[U[d]]]++;A[V[d]][X.third[X.m[U[d]]]]++}
hit++;rows.push({M:M.map(x=>x.m),c,PP,i,U:U.slice(),T:T.t,gen:T.gen,P,A,K:X.krole});return}
if(k===0){let f=F[c];for(let z=0;z<6;z++)for(let b of [1,-1]){for(let d=0;d<6;d++)U[N.cap[d]]=f[(z+b*d+6)%6];phase(1)}}
else{let[a,b]=PP[k-1],h=6+12*(k-1);for(let z=0;z<6;z++)for(let r of [1,-1]){for(let d=0;d<6;d++){U[h+2*d]=F[a][d];U[h+2*d+1]=F[b][(z+r*d+6)%6]}phase(k+1)}}}
phase(0)
}}}});out.push({G,cnt,capPass,genPass,topPass,hit,rows})}return out
