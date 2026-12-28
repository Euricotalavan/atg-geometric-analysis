
const P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]], pi=a=>P.findIndex(p=>p.every((v,i)=>v===a[i]));
const pack=(p,v)=>64*p+v[0]+4*v[1]+16*v[2],unpack=a=>({p:P[a>>6],v:[a&3,a>>2&3,a>>4&3]});
const mul=(a,b)=>{let x=unpack(a),y=unpack(b);return pack(pi(x.p.map(i=>y.p[i])),x.v.map((v,s)=>(v+y.v[x.p[s]])&3))};
function inv(a){let x=unpack(a),p=[],v=[];for(let s=0;s<3;s++){p[x.p[s]]=s;v[x.p[s]]=(-x.v[s])&3}return pack(pi(p),v)}
const A=pack(pi([1,0,2]),[0,3,0]),Y=pack(pi([0,2,1]),[0,0,1]),G=[0],has=new Uint8Array(384);has[0]=1;for(let i=0;i<G.length;i++)for(const h of [A,Y,inv(A),inv(Y)]){let x=mul(G[i],h);if(!has[x]){has[x]=1;G.push(x)}}
G.sort((a,b)=>a-b);
const M0=[inv(A),A,Y,inv(Y)],cosets=[],repr=[],M=[],singleton=[];const S=[2,2,0,0];
for(let l=0;l<4;l++){
 const H=[0];for(let x=M0[l];x!==0;x=mul(x,M0[l]))H.push(x);
 let c=new Int16Array(384).fill(-1),r=[];
 for(let x of G)if(c[x]<0){let j=r.length;r.push(x);for(let h of H)c[mul(x,h)]=j;}
 repr.push(r);cosets.push(c);M.push(r.map(x=>mul(mul(x,M0[l]),inv(x))));singleton.push(r.map(x=>{let z=unpack(x),s=z.p.indexOf(S[l]);return [s,z.v[s]]}));
}

const Q=repr[0].length,K=Q*Q*Q*Q,match=[0,1,2,3];const labels=P; // actual permutations of 4
const PP=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(b!==a)for(let c=0;c<4;c++)if(a!==c&&b!==c)PP.push([a,b,c,6-a-b-c]);
const Lswap=PP.map(l=>[0,1,2].map(i=>{let q=l.slice();[q[i],q[i+1]]=[q[i+1],q[i]];return PP.findIndex(x=>x.every((a,j)=>a===q[j]))}));
const left=M0.map((_,l)=>G.map(g=>repr[l].map(r=>cosets[l][mul(g,r)])));
const Gi=new Int16Array(384).fill(-1);for(let i=0;i<G.length;i++)Gi[G[i]]=i;
const enc=(l,r)=>l*K+r[0]+Q*(r[1]+Q*(r[2]+Q*r[3]));
function dec(w){let l=Math.floor(w/K),x=w%K,r=[];for(let i=0;i<4;i++){r.push(x%Q);x=Math.floor(x/Q)}return [l,r]}
const size=24*K,seen=new Uint8Array(size),queue=new Int32Array(size);let n=1;queue[0]=enc(0,[0,0,0,0]);seen[queue[0]]=1;
let preserving=0,compatible=0,counts=[0,0,0,0],pairs=PP.map(()=>[0,0]),terminal=[];
for(let j=0;j<n;j++){
 let [l,r]=dec(queue[j]);let lab=PP[l];
 if(Math.floor(lab[0]/2)===Math.floor(lab[1]/2)&&Math.floor(lab[2]/2)===Math.floor(lab[3]/2)){
 preserving++;if(r.every((a,i)=>unpack(M[lab[i]][a]).p.every((s,j)=>s===unpack(M0[i]).p[j]))){
 compatible++;let v=r.map((a,i)=>singleton[lab[i]][a]);if(!v.every(([s],i)=>s===S[i]))throw Error("source singleton");
 let p=((lab[1]%2?1:-1)*(v[0][1]-v[1][1]))&3,q=((lab[3]%2?1:-1)*(v[2][1]-v[3][1]))&3;
 counts[(p+q)&3]++;if(p!==q||p%2)throw Error("pair");pairs[l][p/2]++;terminal.push([queue[j],...lab,...v.map(x=>x[1]),p,q]); 
 }}
 for(let i=0;i<3;i++){let h=i+1,x=lab[i],y=lab[h],a=r[i],b=r[h],ra=M[x][a],rb=M[y][b],l2=Lswap[l][i];
  let v=r.slice();v[i]=left[y][Gi[ra]][b];v[h]=a;let z=enc(l2,v);if(!seen[z]){seen[z]=1;queue[n++]=z}
  v=r.slice();v[i]=b;v[h]=left[x][Gi[inv(rb)]][a];z=enc(l2,v);if(!seen[z]){seen[z]=1;queue[n++]=z}
 }
}
console.log(JSON.stringify({group:G.length,cosets:repr.map(x=>x.length),size,n,preserving,compatible,counts,pairs:pairs.map((v,i)=>[PP[i].join(''),...v]).filter(x=>x[1]+x[2]),terminal:terminal.sort((a,b)=>a[0]-b[0])}));function delta64(ids){
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",data=[];let prev=0;
 for(let id of ids){let x=id-prev;prev=id;while(x>=128){data.push((x&127)|128);x>>>=7}data.push(x)}
 let out="";for(let i=0;i<data.length;i+=3){let a=data[i],b=data[i+1]||0,c=data[i+2]||0;out+=alphabet[a>>2]+alphabet[((a&3)<<4)|(b>>4)]+(i+1<data.length?alphabet[((b&15)<<2)|(c>>6)]:"=")+(i+2<data.length?alphabet[c&63]:"=");}
 return out;
}
console.log(delta64(Array.from(queue.subarray(0,n)).sort((a,b)=>a-b)));