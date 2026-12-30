
function decomp(k){let n=k.length/2,A=Array.from(k.slice(0,n),x=>x.charCodeAt()-65),R=Array.from(k.slice(n),x=>x.charCodeAt()-65),f=Array(n),v=Array(n),V=[],F=[];
for(let i=0;i<n;i++)if(v[i]===undefined){let j=i,l=[];do{v[j]=V.length;l.push(j);j=R[j]}while(j!==i);V.push(l)}
for(let i=0;i<n;i++)if(f[i]===undefined){let j=i,l=[];do{f[j]=F.length;l.push(j);j=R[A[j]]}while(j!==i);F.push(l)}
let p=Array(V.length).fill(-1);p[0]=0;let bip=true;for(let step=0;step<V.length;step++)for(let i=0;i<n;i++){let x=v[i],y=v[A[i]];if(p[x]>=0){if(p[y]===-1)p[y]=1-p[x];else if(p[y]===p[x])bip=false}}
if(p.some(x=>x<0))throw Error("disconnected");let g=(2-V.length+n/2-F.length)/2,h=F.filter(x=>x.length===6).length,u=F.length-2+2*g;
if(g<0||g>1||h>1)throw Error("map");let H=V.map((x,j)=>({j:x.length,w:x.reduce((a,i)=>a+(F[f[i]].length!==6),0),p:bip?p[j]:0})).filter(x=>x.j>2);
return{u,g,h,k,H,P:bip?[g,g]:[g]}}
let base=[];for(let r=3;r<=5;r++)for(let x of Q[r-1].rows)base.push(decomp(x.k));for(let y of Z.sphere)for(let x of y.rows)base.push(decomp(x.k));for(let y of Z.torus)for(let x of y.rows)base.push(decomp(x.k));base.sort((a,b)=>b.u-a.u||b.h-a.h||a.g-b.g||a.k.localeCompare(b.k));let L=[];
function gen(i,u,h,q){if(!u){if(!h){let P=[],hi=[];for(let z of q){for(let a of z.H)hi.push([a.j,a.w,P.length+a.p]);P=P.concat(z.P)}L.push({ks:q.map(z=>[z.u,z.g,z.h,z.k]),hi,P})}return}
for(let j=i;j<base.length;j++){let z=base[j];if(z.u<=u&&z.h<=h)gen(j,u-z.u,h-z.h,q.concat(z))}}
gen(0,3,1,[]);L.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
let Uset=new Map;function add(u,g,h,m,d){let z={u,g,h,m,d};Uset.set(JSON.stringify(z),z)}
for(let z of base)add(z.u,z.g,z.h,0,z.H.map(x=>x.j).sort((a,b)=>b-a));
function split(t,max,q,out){if(t===0){out.push(q);return}for(let a=Math.min(t,max);a>=1;a--)split(t-a,a,q.concat(a),out)}
for(let g=0;g<=1;g++)for(let u=1;u<=3;u++)for(let h=0;h<=1;h++){let r=u+2-2*g,D=[];split(2*u,2*u,[],D);for(let m=2;m<=r-h;m+=2){let n=4*r+2*h-3*m,v=n/2-r+2-2*g;for(let p of D)if(p.length<=v)add(u,g,h,m,p.map(x=>x+2))}}
let U=[...Uset.values()].sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
function multiplicity(d){return U.filter(x=>x.d.join(",")===d.join(","))}
function compute(L,gps){let n=L.P.length+gps.length,genus=L.P.concat(gps.map(x=>x[1])),E=[],parent=Array.from({length:n},(_,i)=>i),have=new Set;
function root(x){while(parent[x]!==x)x=parent[x];return x}
for(let i=0;i<L.hi.length;i++){let [j,w,p]=L.hi[i];if(w<=2)continue;let t=L.P.length+gps.findIndex(x=>x[0]>>i&1);have.add(p);have.add(t);parent[root(p)]=root(t);E.push([p,t,w,i])}
let C=[];for(let r of new Set([...have].map(root))){let v=[...have].filter(x=>root(x)===r).sort((a,b)=>a-b),e=E.filter(x=>root(x[0])===r);C.push({v,e:e.map(x=>x[3]),g:1+e.length-v.length+v.reduce((a,i)=>a+genus[i],0),w:e.reduce((a,x)=>a+x[2]-2,0)})}return C}
let hist={},rows=[],count=[],n=0;
for(let i=0;i<L.length;i++){let A=L[i],H={},num=0,blocks=[];
function assign(j){if(j===A.hi.length){let opt=blocks.map(mask=>multiplicity(A.hi.filter((_,j)=>mask>>j&1).map(x=>x[0]).sort((a,b)=>b-a)));function roles(k,h,m,gps){if(k===blocks.length){if(h!==1)return;num++;n++;let C=compute(A,gps),key=C.map(x=>[x.e.length,x.g,x.w].join("/")).sort().join("+");H[key]=(H[key]||0)+1;hist[key]=(hist[key]||0)+1;let bad=C.filter(x=>x.g>3||(x.g===3&&x.e.length>3));if(bad.length)rows.push({i,groups:gps,bad});return}for(let t of opt[k])if(h+t.h<=1&&m+t.m<=8)roles(k+1,h+t.h,m+t.m,gps.concat([[blocks[k],t.g,t.h,t.m]]))}roles(0,0,0,[]);return}
for(let k=0;k<=blocks.length;k++){if(k===blocks.length){blocks.push(1<<j);assign(j+1);blocks.pop()}else{blocks[k]|=1<<j;assign(j+1);blocks[k]^=1<<j}}}
assign(0);count.push({n:num,hist:Object.fromEntries(Object.entries(H).sort())})}
return{L,U,n,hist:Object.fromEntries(Object.entries(hist).sort()),count,rows}
