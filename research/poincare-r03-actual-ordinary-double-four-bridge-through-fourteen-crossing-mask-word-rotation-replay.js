// R673 ordinary double connected four-bridge shadow mask stage, k supplied.
const n=8,k=K,FULL=(1<<n)-1,support=[];for(let a=0;a<n;a+=2)for(let b=1;b<n;b+=2)support.push([a,b]);
const pop=x=>{let z=0;while(x){x&=x-1;z++;}return z},odd=x=>pop(x)&1;
function lex(a,b){if(!Array.isArray(a))return a-b;for(let i=0;i<Math.min(a.length,b.length);i++){let d=lex(a[i],b[i]);if(d)return d;}return a.length-b.length}
function rank(rows){let A=rows.slice(),r=0;for(let j=0;j<k;j++){let q=r;while(q<A.length&&!(A[q]>>j&1))q++;if(q===A.length)continue;[A[r],A[q]]=[A[q],A[r]];for(let z=r+1;z<A.length;z++)if(A[z]>>j&1)A[z]^=A[r];r++}return r}
const bit=Array.from({length:n},()=>Array(n));let p=0;for(let i=0;i<n;i++)for(let j=i;j<n;j++)bit[i][j]=bit[j][i]=p++;
const ol=new Uint32Array(1<<n),oh=new Uint32Array(1<<n);for(let m=0;m<=FULL;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let j=i;j<n;j++)if(m>>j&1){let b=bit[i][j];if(b<32)ol[m]|=1<<b;else oh[m]|=1<<(b-32);}
const key=(l,h)=>h*4294967296+(l>>>0);
const gauge=g=>{let v=g;for(let t=1;t<n;t++){v=(v>>1)|((v&1)<<(n-1));if(v<g)return false;}return true};
let count=[0,0,0,0,0,0],rows=[],HG=[];
for(let g=0;g<=FULL;g++){if(!gauge(g))continue;count[0]++;
let adj=Array(n).fill(0),omitL=0,omitH=0;for(let i=0;i<n;i++)if(g>>i&1){let j=(i+1)%n;adj[i]|=1<<j;adj[j]|=1<<i;let b=bit[i][j];if(b<32)omitL|=1<<b;else omitH|=1<<(b-32);}
let reqL=0,reqH=0;for(let i=0;i<n;i++)for(let j=i;j<n;j++)if(!(i!==j&&(adj[i]>>j&1))&&odd(adj[i]&adj[j])){let b=bit[i][j];if(b<32)reqL|=1<<b;else reqH|=1<<(b-32);}
let D=[],seen=0;for(let i=0;i<n;i++)if(!(seen>>i&1)){let m=1<<i,old=0;while(m!==old){old=m;for(let j=0;j<n;j++)if(m>>j&1)m|=adj[j];}seen|=m;D.push(m)}
let ll=D.map(x=>pop(x)-1),cost=ll.map(l=>l===0?1:l<=4?l:l-1),imin=ll.map(l=>l===1?3:l===0?2:l<=4?l+1:l);
let local=[0,0,0,0,0];if(D.length===1?(g===FULL?k<n-3:k<n-2):(cost.reduce((a,b)=>a+b,0)>k||imin.reduce((a,b)=>a+b,0)>2*k)){HG.push([g,...local]);continue;}count[1]++;local[0]++;
const cf=m=>D.reduce((s,x,i)=>s|((!!(m&x))<<i),0),cs=m=>D.reduce((s,x,i)=>s|((!!((m&x)&((m&x)-1)))<<i),0),DD=(1<<D.length)-1;
const visit=i=>{let u=1<<i,v=1<<((i+1)%n);return [u,(g>>i&1)?u|v:0,v]};
const opts=support.map(([a,b])=>[...new Set(visit(a).flatMap(u=>visit(b).filter(v=>!(u&v)).map(v=>u^v)))]);
const m=[...new Set(opts.flat())].sort((a,b)=>a-b),B=m.length;
const L=m.map(x=>ol[x]&~omitL),H=m.map(x=>oh[x]&~omitH),C=m.map(cf),T=m.map(cs),M=new Map;
for(let i=0;i<B;i++)for(let j=i;j<B;j++){let l=L[i]^L[j],h=H[i]^H[j],c=C[i]|C[j],t=T[i]|T[j]|(C[i]&C[j]);for(let q=j;q<B;q++){let v=l^L[q],w=h^H[q],sig=key(v,w),row=M.get(sig),a=c|C[q],b=t|T[q]|(c&C[q]),idx=(i*B+j)*B+q;if(!row){row=[];M.set(sig,row)}row.push(idx,a,b);}}
let r=[];
function query(seq,l,h,c,d){count[2]++;local[1]++;let z=M.get(key(reqL^l,reqH^h));if(!z)return;for(let q=0;q<z.length;q+=3){let idx=z[q],c0=idx%B,b0=Math.floor(idx/B)%B,a0=Math.floor(idx/B/B);if(seq[seq.length-1]>a0)continue;count[3]++;local[2]++;let u=z[q+1],v=z[q+2];if(((d|v|(c&u))&DD)!==DD)continue;count[4]++;local[3]++;
let all=seq.map(i=>m[i]).concat([m[a0],m[b0],m[c0]]),bad=false;if(D.length>1)for(let q=0;q<D.length;q++){let c=D[q],rr=[];for(let x=0;x<n;x++)if(c>>x&1){let bits=0;for(let y=0;y<k;y++)if(all[y]>>x&1)bits|=1<<y;rr.push(bits)}let rnk=rank(rr),touch=all.filter(x=>x&c).length;if(rnk===touch||touch<imin[q]||rnk<cost[q]){bad=true;break}}if(bad)continue;count[5]++;local[4]++;r.push(all);
}}
function rec(seq,start,l,h,c,d){if(seq.length===k-3){query(seq,l,h,c,d);return}for(let i=start;i<B;i++)rec(seq.concat(i),i,l^L[i],h^H[i],c|C[i],d|T[i]|(c&C[i]))}
rec([],0,0,0,0,0);r.sort(lex);if(r.length)rows.push([g,r]);HG.push([g,...local]);}
console.log(JSON.stringify({k,count,hist:HG,retained:rows.map(([g,r])=>[g,r.length])}));console.log(JSON.stringify(rows));
{
// Every genuine support/slot assignment and full permutation, using even-degree position parity pruning.
let R=rows;const n=8,k=K,N=n+k;
const supports=[];for(let a=0;a<n;a+=2)for(let b=1;b<n;b+=2)supports.push([a,b]);
let cnt=[0,0,0,0,0,0],W=new Map,gh=[];
function odd(x){let z=0;while(x){x&=x-1;z^=1}return z}
function perm(a,at,cb){if(at===a.length){cb();return}for(let i=at;i<a.length;i++){[a[i],a[at]]=[a[at],a[i]];perm(a,at+1,cb);[a[i],a[at]]=[a[at],a[i]];}}
for(let [g,rows] of R){let local=[0,0,0,0,0,0],phys=new Set;let V=Array.from({length:n},(_,j)=>[1<<j,(g>>j&1)?(1<<j)|(1<<((j+1)%n)):0,1<<((j+1)%n)]);
const O=Array.from({length:1024},()=>[]),Z=Array.from({length:25},()=>Array.from({length:1024},()=>[]));
for(let [s,[a,b]] of supports.entries())for(let u=0;u<3;u++)for(let v=0;v<3;v++)if(!(V[a][u]&V[b][v])){let m=V[a][u]^V[b][v],q=[s,u,v];O[m].push(q);Z[s][m].push(q);}
for(let mm of rows){let options=mm.map(m=>O[m]),Q=[];
 function add(r){if(r===k){let canon=Q.slice().sort((a,b)=>lex(a,b)),key=String.fromCharCode(...canon.map(([s,u,v])=>(9*s+3*u+v)));if(phys.has(key))return;phys.add(key);local[1]++;let slots=Array.from({length:n},()=>[[],[],[]]);for(let [j,x] of canon.entries()){let [s,u,v]=x,[a,b]=supports[s];slots[a][u].push(n+j);slots[b][v].push(n+j)}
 let start=Array.from({length:n},()=>[]),dpos=Array.from({length:n},()=>[]),cur=0;for(let j=0;j<n;j++){let a=j,b=(j+1)%n;if(g>>j&1)[a,b]=[b,a];start[j][0]=cur;cur+=slots[j][0].length;dpos[a].push(cur++);start[j][1]=cur;cur+=slots[j][1].length;dpos[b].push(cur++);start[j][2]=cur;cur+=slots[j][2].length;}if(dpos.some(([a,b])=>!((a^b)&1)))return;const pp=Array(k).fill(-1);function check(){local[2]++;let w=[],lens=[];for(let j=0;j<n;j++){let a=j,b=(j+1)%n;if(g>>j&1)[a,b]=[b,a];let t=slots[j];w.push(...t[0],a,...t[1],b,...t[2]);lens.push(t[0].length+t[1].length+t[2].length+2)}
 let pos=Array.from({length:N},()=>[]);w.forEach((x,i)=>pos[x].push(i));let adj=Array(N).fill(0);for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let [p,q]=pos[i],[r,s]=pos[j];if((p<r&&r<q)!==(p<s&&s<q)){adj[i]|=1<<j;adj[j]|=1<<i}}
 if(adj.some(odd))throw Error("even position guard");local[3]++;let S=1,prev=0;while(S!==prev){prev=S;for(let j=0;j<N;j++)if(S>>j&1)S|=adj[j];}if(S!==(1<<N)-1)return;local[4]++;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(!(adj[i]>>j&1)&&odd(adj[i]&adj[j]))return;local[5]++;
 let ren=new Map,lab=w.map(x=>{if(!ren.has(x))ren.set(x,ren.size);return ren.get(x)}),key=lens.join(",")+"|"+lab.join(",");if(!W.has(key))W.set(key,[lens,lab]);
 
 }
 function ord(j,k0){if(j===n){check();return}if(k0===3){ord(j+1,0);return}let a=slots[j][k0];function P(z){if(z===a.length){ord(j,k0+1);return;}let v=(start[j][k0]+z)&1;for(let i=z;i<a.length;i++){let x=a[i]-n,old=pp[x];if(old===v)continue;[a[i],a[z]]=[a[z],a[i]];if(old===-1)pp[x]=v;P(z+1);pp[x]=old;[a[i],a[z]]=[a[z],a[i]];}}P(0)}ord(0,0);return;}
 for(let o of options[r]){Q.push(o);add(r+1);Q.pop()}
 }
 local[0]++;add(0);
}
for(let j=0;j<cnt.length;j++)cnt[j]+=local[j];gh.push([g,...local]);
}
const WS={cnt,unique:W.size,gh};var WORDS=[...W.values()].sort(lex);console.log(JSON.stringify(WS));console.log(JSON.stringify(WORDS));
}
{
// All actual ordinary rotations, actual marked endpoint monogons/interior bigons.
let U=new Map;for(let [l,w] of WORDS){let key=w.join(",");if(!U.has(key))U.set(key,[w,[]]);U.get(key)[1].push(l)}
let out=[],cnt=[0,0,0,0,0],surv=[];
for(let [w,LL] of U.values()){let n=w.length/2,m=w.length,D=2*m,pos=Array.from({length:n},()=>[]);w.forEach((x,i)=>pos[x].push(i));let flip=Array.from({length:D},(_,i)=>i%2===0?2*((i/2+1)%m)+1:2*((Math.floor(i/2)+m-1)%m)),rho=new Uint8Array(D),F=new Uint8Array(D),seen=new Uint8Array(D),good=[],ff=[];
for(let g=0;g<1<<n;g++){for(let i=0;i<n;i++){let [p,q]=pos[i],a=2*p,b=2*q,c=a+1,d=b+1;if(g>>i&1){rho[a]=d;rho[d]=c;rho[c]=b;rho[b]=a}else{rho[a]=b;rho[b]=c;rho[c]=d;rho[d]=a}}for(let d=0;d<D;d++)F[d]=rho[flip[d]];seen.fill(0);let faces=0,one=[],two=[];for(let i=0;i<D;i++)if(!seen[i]){let x=i,len=0;do{seen[x]=1;len++;x=F[x]}while(x!==i);faces++;if(len===1)one.push(i);if(len===2)two.push([i,F[i]])}if(faces===n+2){good.push(g);ff.push([g,one,two])}}
cnt[0]++;cnt[1]+=good.length;
for(let l of LL){let arc=l.flatMap((n,i)=>Array(n).fill(i));let yes=[],no=[];for(let [g,one,two] of ff){let P=one.filter(i=>arc[i>>1]!==arc[flip[i]>>1]&&w[i>>1]===w[flip[i]>>1]),Q=two.filter(([i,j])=>j!==flip[i]&&w[i>>1]!==w[j>>1]&&arc[i>>1]===arc[flip[i]>>1]&&arc[j>>1]===arc[flip[j]>>1]&&(arc[i>>1]%2)!==(arc[j>>1]%2));if(P.length||Q.length)yes.push([g,P,Q]);else no.push(g)}
cnt[2]+=ff.length;cnt[3]+=yes.length;cnt[4]+=no.length;if(no.length)surv.push([l,w,no]);
out.push([l,w,yes,no]);
}}
console.log(JSON.stringify({cnt,words:out.length,surv:surv.length,distinctSurvOrdinary:new Set(surv.map(x=>x[1].join(","))).size}));
console.log(JSON.stringify(out.sort((a,b)=>lex(a.slice(0,2),b.slice(0,2)))));
}
