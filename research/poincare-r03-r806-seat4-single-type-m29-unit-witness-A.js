
const m=29,ar=[22,23,15,16,12,13,14,24,17,9,10,11,25,18,6,7,8,26,19,3,4,5,27,20,0,1,2,28,21],br=[23,15,16,17,13,14,24,12,18,10,11,25,9,19,7,8,26,6,20,4,5,27,3,21,1,2,28,0,22];
const p=Array(m),n=Array(m);for(let i=0;i<m;i++){p[ar[i]]=i;n[br[i]]=i}
if(new Set(ar).size!==m||new Set(br).size!==m)throw Error("ranks");
let C=Array.from({length:m*m},(_,i)=>+(br[i%m]<=ar[Math.floor(i/m)])),U=Array(2*m),L=Array(2*m);for(let j=0;j<m;j++){let a=2*ar[j]+1,b=2*br[j],c=2*ar[(j+1)%m]+1;U[a]=b;U[b]=a;L[b]=c;L[c]=b}
for(let M of [U,L])for(let i=0;i<2*m;i++)if(i<M[i])for(let j=i+1;j<M[i];j++)if(M[j]<i||M[j]>M[i])throw Error("nest");
let sp=2*br[m-1],ep=2*ar[0]+1;if(sp>=ep||L[sp]!==ep)throw Error("special");for(let i=0;i<sp;i++)if(i<L[i]&&L[i]>ep)throw Error("not outermost");
for(let i=0;i<2*m;i++)if(i!==sp&&i!==ep){let u=(U[i]-i+2*m)%(2*m),l=(L[i]-i+2*m)%(2*m);if(i%2?u>=l:l>=u)throw Error("reversal")}
let K=0,S=0;for(let j=1;j<m-1;j++){S+=(-1)**ar[j];K+=(-1)**br[j]*S}
const d=DIRECT.find(x=>x.key.m===31199),c=LOWER.canonical.map(JSON.parse).find(x=>x.row.rim.join()===d.key.rim.join()&&x.row.masks.reduce((s,v,j)=>s+(v<<(4*j)),0)===31199);

function build(w,rot,start,end,rim){
 let edges=[],at=new Map,occ={};function add(u,v,s,k){let i=edges.length;edges.push({u,v,s,k});at.set(u,[...(at.get(u)||[]),2*i]);at.set(v,[...(at.get(v)||[]),2*i+1]);return i}
 for(let s=0;s<w.length;s++){let a=[start[s],...w[s],end[s]];for(let k=0;k<a.length-1;k++){let u=a[k],v=a[k+1],e=add(u,v,s,k);if(u.includes(":")){(occ[u]??={})[s]={...occ[u][s],o:2*e}}if(v.includes(":")){(occ[v]??={})[s]={...occ[v][s],i:2*e+1}}}}
 let re=[];for(let i=0;i<rim.length;i++)re.push(add(rim[i],rim[(i+1)%rim.length],-1,i));
 for(let [v,o] of Object.entries(occ)){let [a,b]=Object.keys(o).map(Number).sort((a,b)=>a-b);if(Object.keys(o).length!==2||!o[a].i&&!o[a].o)throw Error("cross");let z=[o[a].i,o[b].i,o[a].o,o[b].o];if(rot[v])z.reverse();at.set(v,z)}
 for(let i=0;i<rim.length;i++){let v=rim[i],rin=2*re[(i+rim.length-1)%rim.length]+1,rout=2*re[i],int=at.get(v).filter(d=>edges[d>>1].s!==-1);at.set(v,[rin,...int,rout])}
 let next=[],face=[],fs=[];for(let r of at.values())for(let i=0;i<r.length;i++)next[r[i]]=r[(i+1)%r.length];for(let d=0;d<2*edges.length;d++)if(face[d]===undefined){let a=[],q=d;do{face[q]=fs.length;a.push(q);q=next[q^1]}while(q!==d);fs.push(a)}
 let outer=face[2*re[0]+1],ok=fs[outer].every(d=>edges[d>>1].s===-1),g=2-at.size+edges.length-fs.length;
 if(g||!ok)throw Error("not disk");
 let tok=d=>{let e=edges[d>>1];return e.s+":"+e.k+":"+(d&1)},canon=a=>a.map((_,i)=>a.slice(i).concat(a.slice(0,i)).join(",")).sort()[0],names=fs.map(a=>canon(a.map(tok))),stats=[at.size,edges.length,fs.length,fs[outer].length];
 return {edges,at,face,fs,outer,names,stats}
}
function lower(L){let w=L.W,rot=Object.fromEntries(L.R),st=w.map((_,i)=>"R"+i),en=st.map((_,i)=>i<4?"T"+i:L.D[i-4]<0?"N":"T"+L.D[i-4]),a=build(w,rot,st,en,L.row.rim.map(i=>"R"+i));
 let unmatchedPos=[0,1,2,3].find(i=>!L.D.includes(i)),unmatchedNeg=L.D.indexOf(-1);
 function test(side){let pass=a.edges.filter((e,i)=>e.s>=0&&(e.s>=4)===!!side&&a.face[2*i]!==a.face[2*i+1]);let ids=a.edges.map((e,i)=>i).filter(i=>pass.includes(a.edges[i])),source=a.face[a.at.get(side?"N":"T"+unmatchedPos)[0]],nodes=a.fs.length-1,adj=a.fs.map(()=>[]);
 for(let i of ids){let A=a.face[2*i],B=a.face[2*i+1];if(A===a.outer||B===a.outer)throw Error("outer edge");adj[A].push([B,i]);adj[B].push([A,i])}
 let Q=[source],P=new Map([[source,[]]]);while(Q.length){let f=Q.shift();for(let [v,i] of adj[f])if(!P.has(v)){P.set(v,[...P.get(f),i]);Q.push(v)}}if(P.size!==nodes||ids.length!==nodes-1)throw Error("tree");let out=[];
 for(let [f,p] of P){let mask=new Set(p.map(i=>{let e=a.edges[i];return e.s+"_"+e.k}));let okay=true;
 for(let i=side?4:0;i<(side?8:4);i++){let state=0; // 0=x,1=y,2=z
 for(let k=0;k<=w[i].length;k++){
 if(mask.has(i+"_"+k)&&state!==1)state=2-state; if(k===w[i].length)break;
 let eq=w[i][k].endsWith(":E");if(eq!==(state===0))okay=false;if(state!==0)state=3-state;
 }let typ=side?(i===4+unmatchedNeg?1:0):(i===unmatchedPos?1:0);if(state!==typ)okay=false;}
 if(okay)out.push({face:a.names[f],mask:[...mask].sort()});
 }
 return out.sort((a,b)=>a.face.localeCompare(b.face))
 }
 let p=test(1),n=test(0),joint=p.filter(x=>n.some(y=>y.face===x.face)).map(x=>({face:x.face,plus:x.mask,minus:n.find(y=>y.face===x.face).mask}));
 return {stats:a.stats,p,n,joint}
}

let pre=2*m,w=Array.from({length:pre+6},()=>[]),R={},st=[],en=[],key=(a,b)=>a<b?a+":"+b:b+":"+a,remap=e=>key(...e.split(":").map(x=>+x-6+pre)),pp=d.good.find(q=>q.a===0).path.map(x=>x.split(":").map(Number)),np=d.good.find(q=>q.b===0).path.map(x=>x.split(":").map(Number));for(let [k,v] of d.R)R[remap(k)]=v;
for(let i=0;i<m;i++){let a=2*i,b=a+1;w[a]=n.filter(j=>!C[i*m+j]).map(j=>key(a,2*j+1)).concat(pp.map(e=>key(a,pre+e[0]-6)),n.filter(j=>C[i*m+j]).map(j=>key(a,2*j+1)));w[b]=p.filter(j=>C[j*m+i]).map(j=>key(b,2*j)).concat(np.map(e=>key(b,pre+e[0]-6)),p.filter(j=>!C[j*m+i]).map(j=>key(b,2*j)));for(let j=0;j<m;j++)R[key(a,2*j+1)]=a<2*j+1?1:0;for(let j of [1,3,5])R[key(a,pre+j)]=1;for(let j of [0,2,4])R[key(b,pre+j)]=0;st[a]="H"+a;en[a]="H"+(a+1);st[b]="H"+b;en[b]="H"+(b+1)}
for(let i=0;i<6;i++){let v=pre+i,pa=i%2?pp:np,order=i%2?p.map(j=>2*j):n.map(j=>2*j+1);w[v]=d.w[i].map(remap);w[v].splice(pa.find(e=>e[0]===i+6)[1],0,...order.map(j=>key(j,v)));let k=Math.floor(i/2);st[v]="D"+k+(i%2?"b":"a");en[v]="D"+k+(i%2?"c":"b")}
let rim=["H0","H"+pre,"D0a","D1a","D0c","D1c","D2a","D2c"],ext=build(w,R,st,en,rim).stats,inn=lower(c);

function det(M){let A=M.map(r=>r.map(BigInt)),n=A.length,d=1n,sg=1n;for(let i=0;i<n-1;i++){let k=i;while(k<n&&A[k][i]===0n)k++;if(k===n)return 0n;if(i!==k){[A[k],A[i]]=[A[i],A[k]];sg=-sg}
 let p=A[i][i];for(let j=i+1;j<n;j++)for(let z=i+1;z<n;z++)A[j][z]=(A[j][z]*p-A[j][i]*A[i][z])/d;for(let j=i+1;j<n;j++)A[j][i]=0n;d=p;}
 return sg*A[n-1][n-1]}

function matrix(m,row,R){let p=row.p,C=row.C,om=m-1,cols=[...Array.from({length:m+3},(_,i)=>i)].filter(i=>i!==om),map=i=>i<0?-1:i===0?0:m+i-1;
function read(seq,e,s){let g=Array(m+3).fill(0),z=0;for(let i of [...seq,e,...seq.slice().reverse(),s]){if(i<0){if(z!==0)z=3-z}else if(z<2){g[i]+=z===0?1:-1;z=1-z}}if(z!==0)throw Error("trace");return cols.map(i=>g[i])}
function high(j){return [...p.filter(i=>C[i*m+j]),...R.np0.map(x=>m+(x[0]-6)/2),...p.filter(i=>!C[i*m+j])]}
let rows=[read(high(m-1).concat(R.inner[0].map(map)),map(R.D[0]),m-1)];
for(let j=1;j<=3;j++){let k=5+2*j,o=R.w[k-6].map(e=>m+(e.split(":").map(Number).find(i=>i%2===0)-6)/2);o.splice(R.pp0.find(v=>v[0]===k)[1],0,...p);rows.push(read(o.concat(R.inner[j].map(map)),map(R.D[j]),map(j)))}
for(let j=1;j<m-1;j++)rows.push(read(high(j),j+1,j));return rows}

let inner=c.W.slice(4).map((q,j)=>{let t=[];for(let k=0;k<=q.length;k++){if(c.rare.includes((j+4)+"_"+k))t.push(-1);if(k<q.length)t.push(+q[k].split(":")[0])}return t}),M=matrix(m,{p,C},{key:31199,w:d.w,pp0:pp,np0:np,D:c.D,inner}),dd=det(M);
return {m,ar,br,K,ext,inn,det:String(dd),actualLower:c}
