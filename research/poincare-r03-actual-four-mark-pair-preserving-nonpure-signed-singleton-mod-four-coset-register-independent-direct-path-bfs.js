// Independent actual four-mark Artin access finite-state search.
// Use signed accumulated paths in mod-four, not the other packed multiplication.
const S=[2,2,0,0],pp=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function code(x){let i=pp.findIndex(p=>p.every((v,j)=>v===x[j]));if(i<0)throw Error("perm");return i*64+x[3]+4*x[4]+16*x[5]}
function decode(c){let p=pp[Math.floor(c/64)];return [...p,c%4,Math.floor(c/4)%4,Math.floor(c/16)%4]}
function followed(a,b){let c=[];for(let i=0;i<3;i++)c[i]=b[a[i]];for(let i=0;i<3;i++)c[i+3]=(a[i+3]+b[a[i]+3])%4;return c}
function inv(a){let b=[];for(let i=0;i<3;i++){b[a[i]]=i;b[a[i]+3]=(4-a[i+3])%4}return b}
const I=[0,1,2,0,0,0],A=[1,0,2,0,3,0],Y=[0,2,1,0,0,1],M0=[inv(A),A,Y,inv(Y)];
let group=[I],gset=new Set([code(I)]);
for(let j=0;j<group.length;j++)for(let a of [A,inv(A),Y,inv(Y)]){let x=followed(group[j],a),k=code(x);if(!gset.has(k)){group.push(x);gset.add(k)}}
function canonical(l,x){let y=x.slice(),best=code(y);for(let j=1;j<8;j++){y=followed(y,M0[l]);best=Math.min(best,code(y))}if(code(followed(y,M0[l]))!==code(x))throw Error("meridian order");return best}
let reps=[];for(let l=0;l<4;l++)reps.push([...new Set(group.map(a=>canonical(l,a)))].sort((a,b)=>a-b));
const perms=[];for(let p of [0,1,2,3])for(let q of [0,1,2,3])if(p!==q)for(let r of [0,1,2,3])if(r!==p&&r!==q)perms.push([p,q,r,6-p-q-r]);
const labelCode=new Map(perms.map((p,i)=>[p.join(),i])),Q=reps[0].length,K=Q**4;
const encode=(labels,rs)=>labelCode.get(labels.join())*K+rs.reduce((n,x,i)=>n+reps[labels[i]].indexOf(x)*Q**i,0);
const P=(l,r)=>followed(followed(decode(r),M0[l]),inv(decode(r)));
let init={l:[0,1,2,3],r:[0,0,0,0]},queue=[init],seen=new Set([encode(init.l,init.r)]),terminal=[],preserving=0,compatible=0,counts=[0,0,0,0],pairs=perms.map(()=>[0,0]);
function append(l,r){let k=encode(l,r);if(!seen.has(k)){seen.add(k);queue.push({l,r})}}
for(let j=0;j<queue.length;j++){
 let {l,r}=queue[j],m=r.map((x,i)=>P(l[i],x));
 if(Math.floor(l[0]/2)===Math.floor(l[1]/2)&&Math.floor(l[2]/2)===Math.floor(l[3]/2)){preserving++;if(m.every((x,i)=>x.slice(0,3).every((s,k)=>s===M0[i][k]))){
   compatible++;let v=r.map((z,i)=>{let x=decode(z);if(x[S[i]]!==S[l[i]])throw Error("fixed singleton transport");return x[S[i]+3]});
   let p=((l[1]%2?1:-1)*(v[0]-v[1])+4)%4,q=((l[3]%2?1:-1)*(v[2]-v[3])+4)%4;counts[(p+q)%4]++;if(p!==q||p%2)throw Error("pair");pairs[labelCode.get(l.join())][p/2]++;
   terminal.push([encode(l,r),...l,...v,p,q]);
 }}
 for(let i=0;i<3;i++){let k=i+1,n=l.slice();[n[i],n[k]]=[n[k],n[i]];
  // Direct signed conjugator update, canonicalize only after the full multiplication.
  let a=r.slice();a[i]=canonical(l[k],followed(m[i],decode(r[k])));a[k]=r[i];append(n,a);
  let b=r.slice();b[i]=r[k];b[k]=canonical(l[i],followed(inv(m[k]),decode(r[i])));append(n,b);
 }
}
console.log(JSON.stringify({group:group.length,cosets:reps.map(x=>x.length),size:perms.length*K,n:queue.length,preserving,compatible,counts,pairs:pairs.map((v,i)=>[perms[i].join(''),...v]).filter(x=>x[1]+x[2]),terminal:terminal.sort((a,b)=>a[0]-b[0])}));
function delta64(ids){
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",data=[];let prev=0;
 for(let id of ids){let x=id-prev;prev=id;while(x>=128){data.push((x&127)|128);x>>>=7}data.push(x)}
 let out="";for(let i=0;i<data.length;i+=3){let a=data[i],b=data[i+1]||0,c=data[i+2]||0;out+=alphabet[a>>2]+alphabet[((a&3)<<4)|(b>>4)]+(i+1<data.length?alphabet[((b&15)<<2)|(c>>6)]:"=")+(i+2<data.length?alphabet[c&63]:"=");}
 return out;
}
console.log(delta64([...seen].sort((a,b)=>a-b)));