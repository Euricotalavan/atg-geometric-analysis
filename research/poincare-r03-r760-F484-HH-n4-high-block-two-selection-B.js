
function decode(k){let n=k.length/2,a=Array.from(k.slice(0,n),c=>c.charCodeAt()-65),r=Array.from(k.slice(n),c=>c.charCodeAt()-65),V=[],F=[],v=Array(n).fill(-1),f=Array(n).fill(-1);
for(let j=0;j<n;j++)if(v[j]<0){let q=[],u=j;do{v[u]=V.length;q.push(u);u=r[u]}while(u!==j);V.push(q)}
for(let j=0;j<n;j++)if(f[j]<0){let q=[],u=j;do{f[u]=F.length;q.push(u);u=r[a[u]]}while(u!==j);F.push(q)}
let H=F.filter(x=>x.length===6),U=F.length-2+(2-V.length+n/2-F.length),g=(2-V.length+n/2-F.length)/2;
let color=Array(V.length).fill(-1);color[0]=0;let stack=[0],bip=true;for(let i=0;i<stack.length;i++){let j=stack[i];for(let d of V[j]){let u=v[a[d]];if(color[u]<0){color[u]=1-color[j];stack.push(u)}else if(color[u]===color[j])bip=false}}return{k,u:U,g,P:bip?[g,g]:[g],j:V.map(q=>q.length),p:color.map(x=>bip?x:0),H:H.map(q=>q.map(d=>v[d]))}}
let maps=[];for(let j of[2,3])for(let q of Q[j].rows)maps.push(decode(q.k));for(let j of[2,3])for(let q of Z.sphere[j].rows)maps.push(decode(q.k));for(let j of[2,3])for(let q of D.sphere[j].rows)if(q.L.filter(l=>l===6).length===2)maps.push(decode(q.k));for(let y of Z.torus)if(y.r<=2)for(let q of y.rows)maps.push(decode(q.k));for(let y of D.torus)if(y.L.filter(l=>l===6).length===2)for(let q of y.rows)maps.push(decode(q.k));maps.sort((a,b)=>a.k.localeCompare(b.k));
let states=[];
function layouts(i,u,L,h){if(!u){if(h!==0&&h!==2)return;
let P=[],J=[],R=[],F=[];for(let q of L){for(let a of q.H)F.push(a.map(x=>x+J.length));for(let j=0;j<q.j.length;j++){J.push(q.j[j]);R.push(P.length+q.p[j])}P=P.concat(q.P)}
if(!h){let n=J.length;F=[Array.from({length:6},(_,i)=>i+n),Array.from({length:6},(_,i)=>i+n)];for(let j=0;j<6;j++){J.push(2);R.push(P.length+j%2)}P=P.concat([0,0])}
let seen=new Set;for(let a=0;a<3;a++)for(let b=0;b<3;b++){let d=J.map((_,i)=>F[0].filter((v,j)=>v===i&&j%3===a).length-F[1].filter((v,j)=>v===i&&j%3===b).length),nodes=J.flatMap((j,i)=>j>2||d[i]?[{j,p:R[i],w0:j+d[i],w1:j-d[i]}]:[]),z={K:L.map(x=>x.k),P,nodes},key=JSON.stringify(z);if(!seen.has(key)){seen.add(key);states.push(z)}}return}
for(let j=i;j<maps.length;j++)if(maps[j].u<=u&&maps[j].H.length+h<=2)layouts(j,u-maps[j].u,L.concat(maps[j]),h+maps[j].H.length)}
layouts(0,2,[],0);states.sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
function U(nodes){let s=nodes.reduce((a,x)=>a+x.j-2,0),n=nodes.length,out=[];
if(s===0)return n<=6?[{g:0,h:0,m:0}]:[];if(s%2||s>4)return[];
for(let g=0;g<=1;g++)for(let h=0;h<=2;h++)for(let m=0,r=s/2+2-2*g;m<=r;m+=2){let N=4*r+2*h-3*m,v=N/2-r+2-2*g;if(v>=n&&(!h||m<r))out.push({g,h,m})}return out}
function classify(X,gs,flip){let P=X.P.concat(gs.map(g=>g.g)),N=P.length,E=[],par=Array.from({length:N},(_,i)=>i);
function root(x){while(x!==par[x])x=par[x];return x}
X.nodes.forEach((z,i)=>{let w=flip?z.w1:z.w0;if(w>2){let a=z.p,b=X.P.length+gs.findIndex(x=>x.mask>>i&1);par[root(a)]=root(b);E.push([a,b,w,i])}});
let roots=[...new Set(E.map(x=>root(x[0])))],C=[];for(let r of roots){let L=E.filter(x=>root(x[0])===r),V=[...new Set(L.flatMap(x=>[x[0],x[1]]))],g=L.length-V.length+1+V.reduce((a,i)=>a+P[i],0);if(g>3)C.push({e:L.length,g,w:L.reduce((a,x)=>a+x[2]-2,0)})}return C}
let hist={},rows=[],total=0;for(let [i,X]of states.entries()){let n=X.nodes.length,opt=Array.from({length:1<<n},(_,m)=>m?U(X.nodes.filter((_,j)=>m>>j&1)):[]);function alloc(left,gs,h,m){if(!left){total++;let a=classify(X,gs,0),b=classify(X,gs,1);if(a.length&&b.length)rows.push({i,gs,a,b});return}
let low=left&-left;for(let s=left;s;s=(s-1)&left)if(s&low)for(let t of opt[s])if(h+t.h<=2&&m+t.m<=8)alloc(left^s,gs.concat({mask:s,...t}),h+t.h,m+t.m)}alloc((1<<n)-1,[],0,0)}
rows.sort((a,b)=>a.i-b.i||JSON.stringify(a.gs).localeCompare(JSON.stringify(b.gs)));
for(let z of rows){let k=JSON.stringify([z.a,z.b]);hist[k]=(hist[k]||0)+1}return{states,total,rows,hist:Object.fromEntries(Object.entries(hist).sort())}
