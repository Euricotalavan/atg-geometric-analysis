const C=[[4,6,2,0],[1,3,7,5],[1,5,4,0],[2,6,7,3],[2,3,1,0],[4,5,7,6]],mod=(i,n)=>(i%n+n)%n;
const W=Array.from({length:8},(_,v)=>((v^(v>>1)^(v>>2))&1)?[v^1,v^4,v^2]:[v^1,v^2,v^4]);
const vtx=(f,k)=>8*(f/6|0)+C[f%6][mod(k,4)],opp0=[];
for(let f=0;f<6;f++)for(let k=0;k<4;k++)for(let g=0;g<6;g++)if(f!==g)for(let j=0;j<4;j++)if(C[f][k]===C[g][(j+1)%4]&&C[f][(k+1)%4]===C[g][j])opp0[4*f+k]=[g,j];
const opp=(f,k)=>{let a=opp0[4*(f%6)+mod(k,4)];return [6*(f/6|0)+a[0],a[1]]},nei=(f,v,d)=>{let k=C[f%6].indexOf(v%8);if(k<0)throw"vertex";return d>0?opp(f,k)[0]:opp(f,mod(k-1,4))[0]};
const HF=[],HS=[],rho=[],occ=[],F=[],H=[],roles=[];let eo=0,vo=0;for(let z of L){let who=[];z.V.forEach((q,j)=>q.forEach(x=>who[x]=j));let col=Array(z.V.length).fill(-1),Q=[0];col[0]=0;for(let u of Q)for(let x of z.V[u]){let v=who[z.A[x]];if(col[v]<0){col[v]=col[u]^1;Q.push(v)}}
for(let q of z.F)F.push(q.map(x=>x+eo));for(let i=0;i<z.V.length;i++)if(z.V[i].length===4){let h=roles.length;roles.push(2*vo+col[i]);let q=z.V[i].map(x=>x+eo);H.push(q);for(let j=0;j<4;j++)occ[q[j]]=4*h+j}for(let i=0;i<z.R.length;i++)rho[i+eo]=z.R[i]+eo;eo+=z.A.length;vo++}
F.forEach((q,f)=>q.forEach((x,k)=>{HF[x]=f;HS[x]=k}));const side=(s,i)=>{let p=s.P[HF[i]];return p<0?null:[p>>2,mod(p%4+HS[i],4)]};let cache=new Map;function geom(s,full=false){let e=new Map,ray=new Map,A=Array.from({length:8*s.n},()=>[]),bands=[];
function add(f,u,g,v){let a=f*8*s.n+u,b=g*8*s.n+v;if(a===b||ray.has(a)&&ray.get(a)!==b||ray.has(b)&&ray.get(b)!==a)return false;let key=u<v?u+","+v:v+","+u,id=a<b?a+","+b:b+","+a;if(e.has(key))return e.get(key)===id;e.set(key,id);ray.set(a,b);ray.set(b,a);A[u].push(v);A[v].push(u);if(A[u].length>3||A[v].length>3)return false;bands.push([f,u,g,v]);return true}
for(let i=0;i<rho.length;i++){let a=side(s,i),b=side(s,rho[i]);if(a&&b&&!add(a[0],vtx(a[0],a[1]+1),b[0],vtx(...b)))return 1}
for(let f=0;f<s.N.length;f++)if(s.N[f]>=0){let g=s.N[f]/4|0,k=s.N[f]%4;if(g>f)for(let j=0;j<4;j++)if(!add(f,vtx(f,j),g,vtx(g,k-j)))return 1}
let seen=new Set;for(let i=0;i<A.length;i++)if(!seen.has(i)){let q=[i],loops=false,sat=true;seen.add(i);for(let j=0;j<q.length;j++){let u=q[j],L=A[u].filter(v=>u===v).length;if(L){if(L!==2||A[u].length>3)return 1;loops=true}if(A[u].length!==3)sat=false;for(let v of A[u])if(!seen.has(v)){seen.add(v);q.push(v)}}if(loops?q.length>2||sat&&q.length!==2:q.length>8||sat&&q.length!==8)return 1;
if(!loops&&q.length>3){let E=q.map(u=>A[u].map(v=>q.indexOf(v))),key=JSON.stringify(E);if(!cache.has(key)){let P=Array(q.length).fill(-1);function fit(i,U){if(i===q.length)return true;for(let v=0;v<8;v++)if(!(U>>v&1)&&(i||v===0)&&E[i].every(j=>j>=i||[1,2,4].includes(v^P[j]))){P[i]=v;if(fit(i+1,U|1<<v))return true}return false}cache.set(key,fit(0,0))}if(!cache.get(key))return 1}}

let ph=new Map,rot=new Map,cu=8*s.n,kkey=(a,v,f)=>((a*cu+v)*6*s.n+f),dec=x=>[Math.floor(x/(cu*6*s.n)),Math.floor(x/(6*s.n))%cu,x%(6*s.n)];
for(let[f,u,g,v]of bands)for(let d of [-1,1]){let a=nei(f,u,d),b=nei(g,v,-d),x=kkey(a,u,f),y=kkey(b,v,g);if(x===y||ph.has(x)&&ph.get(x)!==y||ph.has(y)&&ph.get(y)!==x)return 2;ph.set(x,y);ph.set(y,x)}
for(let a=0;a<6*s.n;a++){let q=[];for(let k=0;k<4;k++){let u=vtx(a,k);for(let d of [-1,1]){let f=nei(a,u,d),x=kkey(a,u,f);if(ph.has(x))q.push(x)}}for(let i=0;i<q.length;i++)rot.set(q[i],q[(i+1)%q.length])}
let DS=Array.from({length:6*s.n},(_,i)=>i),root=i=>DS[i]===i?i:DS[i]=root(DS[i]),act=new Set,UP=new Set(ph.keys()),nb=0;
for(let[x,y]of ph){let a=dec(x)[0],b=dec(y)[0];act.add(a);act.add(b);DS[root(a)]=root(b)}
while(UP.size){nb++;let a=UP.values().next().value,x=a;do{if(!UP.delete(x))return 2;x=rot.get(ph.get(x));if(x===undefined)return 2}while(x!==a)}
let def=2*new Set([...act].map(root)).size-act.size+ph.size/2-nb;if(def!==0)return 2;
// actual partial upper cap corner graph from assigned h1 ray pairs
let Q=Array.from({length:24*s.n},()=>[]),keyCorner=(a,v)=>4*a+C[a%6].indexOf(v%8);
for(let[f,u,g,v]of bands)for(let d of [-1,1]){let x=keyCorner(nei(f,u,d),u),y=keyCorner(nei(g,v,-d),v);Q[x].push(y);Q[y].push(x);if(Q[x].length>2||Q[y].length>2)return 1}
let S=new Set;for(let i=0;i<Q.length;i++)if(!S.has(i)){let q=[i],closed=true;S.add(i);for(let j=0;j<q.length;j++){let u=q[j];if(Q[u].length!==2)closed=false;for(let v of Q[u])if(!S.has(v)){S.add(v);q.push(v)}}if(q.length>4||closed&&![1,4].includes(q.length))return 1}
return 0}

// Independent group placement by precomputed whole-cube oriented automorphisms.
function trans(f,k){let M=Array(6).fill(-1),Q=[0];M[0]=4*f+k;for(let a of Q)for(let j=0;j<4;j++){let [b,l]=opp(a,j),p=M[a],u=p>>2,v=p%4,[w,t]=opp(u,mod(v+j,4)),z=4*w+mod(t-l,4);if(M[b]<0){M[b]=z;Q.push(b)}else if(M[b]!==z)throw"cube orientation"}if(new Set(M.map(p=>p>>2)).size!==6)throw"cube gauge";return M}
const T=Array.from({length:24},(_,i)=>trans(i>>2,i%4));
function place(reg){let m=reg.m,P=Array(F.length).fill(-1),I=[],states=[],counts={nodes:0,fit:0,badGeom:0,badPhys:0,full:0},groups=reg.P.groups;
function check(){for(let f=0;f<F.length;f++)if(P[f]>=0)for(let k=0;k<4;k++){let a=occ[F[f][mod(k-P[f]%4,4)]],[g,l]=opp(P[f]>>2,k),j=I[g];if(j===undefined||j<0)continue;let b=occ[F[j][mod(l-P[j]%4,4)]];if((a!==undefined||b!==undefined)&&(a===undefined||b===undefined||m[a]!==b))return false}return true}
function go(i,n){counts.nodes++;if(i===groups.length){let z={P:P.slice(),N:Array(6*n).fill(-1),n},g=geom(z);if(g){counts[g===1?"badGeom":"badPhys"]++;return}counts.fit++;if(n*6===F.length)counts.full++;states.push(z);return}
let Q=groups[i];for(let c=0;c<=n;c++)for(let t=0;t<(c===n?1:24);t++){let vals=Q.map(u=>{let p=reg.P.P[u],q=T[t][p>>2];return 24*c+4*(q>>2)+mod(q%4+p%4,4)});if(vals.some(v=>I[v>>2]>=0))continue;Q.forEach((u,j)=>{P[u]=vals[j];I[vals[j]>>2]=u});if(check())go(i+1,Math.max(n,c+1));Q.forEach((u,j)=>{I[vals[j]>>2]=-1;P[u]=-1})}
}
go(0,0);return{counts,states}}
return rows.map(reg=>place(reg));