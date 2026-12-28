// R674 independent exact bounded-memory c18 all 4+4 mask replay.
// Upper triangular bit signatures, stable four-pass radix sort of parallel typed words.
const n=10,k=8,FULL=(1<<n)-1,SUP=[],NON=[];for(let a=0;a<n;a+=2)for(let b=1;b<n;b+=2){SUP.push([a,b]);if((a-b+n)%n!==1&&(a-b+n)%n!==n-1)NON.push([a,b]);}
const pop=x=>{let z=0;while(x){x&=x-1;z++}return z},par=x=>pop(x)&1;
const bit=Array.from({length:n},()=>Array(n));let bit0=0;for(let i=0;i<n;i++)for(let j=i;j<n;j++)bit[i][j]=bit[j][i]=bit0++;
const ol=new Uint32Array(1<<n),oh=new Uint32Array(1<<n);for(let m=0;m<=FULL;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let j=i;j<n;j++)if(m>>j&1){let b=bit[i][j];if(b<32)ol[m]|=1<<b;else oh[m]|=1<<(b-32);}
function rank(A){let q=A.slice(),r=0;for(let j=0;j<k;j++){let i=r;while(i<q.length&&!(q[i]>>j&1))i++;if(i===q.length)continue;[q[r],q[i]]=[q[i],q[r]];for(let t=r+1;t<q.length;t++)if(q[t]>>j&1)q[t]^=q[r];r++}return r}
function comp(adj){let C=[],seen=0;for(let i=0;i<n;i++)if(!(seen>>i&1)){let m=1<<i,old=0;while(m!==old){old=m;for(let j=0;j<n;j++)if(m>>j&1)m|=adj[j]}seen|=m;C.push(m)}return C}
function lex(a,b){for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return a.length-b.length}
const gauge=g=>{let v=g;for(let t=1;t<n;t++){v=(v>>1)|((v&1)<<(n-1));if(v<g)return false;}return true};
function oneGauge(g){let adj=Array(n).fill(0),omL=0,omH=0;for(let i=0;i<n;i++)if(g>>i&1){let j=(i+1)%n;adj[i]|=1<<j;adj[j]|=1<<i;let b=bit[i][j];if(b<32)omL|=1<<b;else omH|=1<<(b-32)}
let wantL=0,wantH=0;for(let i=0;i<n;i++)for(let j=i;j<n;j++)if(!((adj[i]>>j)&1)&&par(adj[i]&adj[j])){let b=bit[i][j];if(b<32)wantL|=1<<b;else wantH|=1<<(b-32)}
let C=comp(adj),ll=C.map(x=>pop(x)-1),cost=ll.map(l=>l===0?1:l<=4?l:l-1),imin=ll.map(l=>l===1?3:l===0?2:l<=4?l+1:l);
if(C.length===1?(g===FULL?k<n-3:k<n-2):(cost.reduce((a,b)=>a+b,0)>k||imin.reduce((a,b)=>a+b,0)>2*k))return {g,skip:true};
const cf=m=>C.reduce((s,c,i)=>s|((!!(m&c))<<i),0),cs=m=>C.reduce((s,c,i)=>s|((!!((m&c)&((m&c)-1)))<<i),0),CC=(1<<C.length)-1;
const V=Array.from({length:n},(_,j)=>[1<<j,(g>>j&1)?(1<<j)|(1<<((j+1)%n)):0,1<<((j+1)%n)]);
const opts=([a,b])=>[...new Set(V[a].flatMap(u=>V[b].filter(v=>!(u&v)).map(v=>u^v)))];
const M=[...new Set(SUP.flatMap(opts))].sort((a,b)=>a-b),B=M.length;
const NS=new Uint32Array(1<<n);for(let [i,s] of NON.entries())for(let m of opts(s))NS[m]|=1<<i;
const L=M.map(m=>(ol[m]&~omL)>>>0),H=M.map(m=>(oh[m]&~omH)>>>0),CS=M.map(cf),CT=M.map(cs),SS=M.map(m=>NS[m]);
const N=B*(B+1)*(B+2)*(B+3)/24;
let lo=new Uint32Array(N),hi=new Uint32Array(N),id=new Uint32Array(N),tl=new Uint32Array(N),th=new Uint32Array(N),ti=new Uint32Array(N),at=0;
for(let i=0;i<B;i++)for(let j=i;j<B;j++){let l=L[i]^L[j],h=H[i]^H[j],q=i*B+j;for(let z=j;z<B;z++){let l0=l^L[z],h0=h^H[z],q0=(q*B+z)*B;for(let t=z;t<B;t++){lo[at]=l0^L[t];hi[at]=h0^H[t];id[at++]=q0+t}}}
if(at!==N)throw Error("bad quadruple count");
const count=new Uint32Array(65536);
for(let step=0;step<4;step++){const vals=step<2?lo:hi,sh=(step&1)*16;count.fill(0);for(let z=0;z<N;z++)count[(vals[z]>>>sh)&65535]++;
 let acc=0;for(let z=0;z<count.length;z++){let c=count[z];count[z]=acc;acc+=c}
 for(let z=0;z<N;z++){let q=count[(vals[z]>>>sh)&65535]++;tl[q]=lo[z];th[q]=hi[z];ti[q]=id[z]}
 [lo,tl]=[tl,lo];[hi,th]=[th,hi];[id,ti]=[ti,id];
}
tl=null;th=null;ti=null;
let start=new Int32Array(1<<23),end=new Int32Array(1<<23);start.fill(-1);end.fill(-1);
for(let i=0;i<N;){let h=hi[i],j=i+1;while(j<N&&hi[j]===h)j++;start[h]=i;end[h]=j;i=j;}
const un=x=>{let a=x%B,b=Math.floor(x/B)%B,c=Math.floor(x/B/B)%B,d=Math.floor(x/B/B/B);return [d,c,b,a]};
function bound(a,b,target,upper){while(a<b){let m=a+((b-a)>>1);if(lo[m]<target||(upper&&lo[m]===target))a=m+1;else b=m}return a;}
let cnt=[N,0,0,0,0],ret=[];
for(let i=0;i<N;){let l=lo[i],h=hi[i],j=i+1;while(j<N&&lo[j]===l&&hi[j]===h)j++;
 let h0=(h^wantH)>>>0,l0=(l^wantL)>>>0,a=start[h0],b=end[h0];if(a>=0){let q=bound(a,b,l0,false),t=bound(q,b,l0,true);
 for(let z=i;z<j;z++){let p=un(id[z]);for(let y=q;y<t;y++){let r=un(id[y]);if(p[3]>r[0])continue;cnt[1]++;let all=p.concat(r),c=0,d=0,s=0,u=0;
 for(let j of all){d|=CT[j]|(c&CS[j]);c|=CS[j];u|=s&SS[j];s|=SS[j];}
 if((d&CC)!==CC)continue;cnt[2]++;
 if(C.length>1){let bad=false;for(let [x,c] of C.entries()){let rr=[];for(let v=0;v<n;v++)if(c>>v&1){let b=0;for(let j=0;j<k;j++)if(M[all[j]]>>v&1)b|=1<<j;rr.push(b);}
 let rnk=rank(rr),touch=all.filter(j=>M[j]&c).length;if(rnk===touch||touch<imin[x]||rnk<cost[x]){bad=true;break}}
 if(bad)continue;}
 cnt[3]++;if(!u)continue;cnt[4]++;ret.push(all.map(j=>M[j]));
 }}
 }i=j;
}
ret.sort(lex);return {g,B,count:cnt,rows:ret};
}
for(let g=0;g<=FULL;g++)if(gauge(g)&&(!SELECT.length||SELECT.includes(g)))console.log(JSON.stringify(oneGauge(g)));