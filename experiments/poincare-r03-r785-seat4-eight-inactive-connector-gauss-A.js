function solve(n,limit=Infinity,progress=false){
let E=[],lab=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i+j)%2&&!(i===0&&j===n-1)){lab[i][j]=lab[j][i]=E.length;E.push([i,j])}
let m=E.length,inc=Array.from({length:n},(_,i)=>E.flatMap((e,j)=>e.includes(i)?[j]:[]));let base=new Uint32Array(m);
function inter(e,f,i,pos){let a=E[e].map(x=>x===i?100*x+pos[e]:100*x),b=E[f].map(x=>x===i?100*x+pos[f]:100*x);return (a[0]<b[0]&&b[0]<a[1])!==(a[0]<b[1]&&b[1]<a[1])}
for(let e=0;e<m;e++)for(let f=e+1;f<m;f++)if(!E[e].some(i=>E[f].includes(i))&&inter(e,f,-1,{})){base[e]|=1<<f;base[f]|=1<<e}
let opts=inc.map((es,i)=>{let out=[];function rec(p,l){if(!l.length){if(i>0&&i<n-1&&p.indexOf(lab[i][i+1])>p.indexOf(lab[i][i-1]))return;let pos={};p.forEach((e,j)=>pos[e]=j);let masks=es.map(e=>es.reduce((a,f)=>f!==e&&inter(e,f,i,pos)?a|1<<f:a,0));out.push({p,masks});return}for(let j=0;j<l.length;j++)rec([...p,l[j]],l.filter((x,k)=>k!==j))}rec([],es);return out});
let parity=x=>{x=x>>>0;x^=x>>>16;x^=x>>>8;x^=x>>>4;return(0x6996>>>(x&15))&1};
// precompute complete adjacency for each e under pair of endpoint options
let tab=E.map(([i,j],e)=>{let a=inc[i].indexOf(e),b=inc[j].indexOf(e),T=new Uint32Array(opts[i].length*opts[j].length);for(let p=0;p<opts[i].length;p++)for(let q=0;q<opts[j].length;q++)T[p*opts[j].length+q]=base[e]|opts[i][p].masks[a]|opts[j][q].masks[b];return T});
let gm=new Map;function group(mask){if(!gm.has(mask))gm.set(mask,{mask,vars:Array.from({length:n},(_,i)=>i).filter(i=>mask>>i&1),agree:[],pairs:[]});return gm.get(mask)}
for(let e=0;e<m;e++){let [i,j]=E[e];group(1<<i|1<<j).agree.push(e);for(let f=e+1;f<m;f++){if(base[e]>>f&1)continue;let mask=E[e].concat(E[f]).reduce((z,k)=>z|1<<k,0);group(mask).pairs.push([e,f])}}
let groups=[...gm.values()],byvar=Array.from({length:n},(_,i)=>groups.filter(g=>g.mask>>i&1)),assign=Array(n).fill(-1);
function adj(e){let [i,j]=E[e];return tab[e][assign[i]*opts[j].length+assign[j]]}
function check(g){for(let e of g.agree)if(parity(adj(e)))return false;for(let [e,f] of g.pairs){let a=adj(e);if(!(a>>f&1)&&parity(a&adj(f)))return false}return true}
let states=Array(n+1).fill(0),nodes=0,count=0,stop=false,t0=Date.now(),selOut=[];
function rec(mask,domains){let k=0;for(let j=0;j<n;j++)if(mask>>j&1)k++;states[k]++;nodes++;if(progress&&nodes%100000===0)notify({nodes,states,ms:Date.now()-t0,count});if(nodes>limit){stop=true;return}if(k===n){count++;if(count<=1000)selOut.push(assign.flatMap((d,i)=>opts[i][d].p));return}let best=-1,bsize=Infinity,bscore=-1;for(let i=0;i<n;i++)if(!(mask>>i&1)){let score=byvar[i].filter(g=>(g.mask&~(mask|(1<<i)))===0).length*4+byvar[i].filter(g=>{let q=g.mask&~(mask|(1<<i));return(q&(q-1))===0;}).length;if(domains[i].length<bsize||domains[i].length===bsize&&score>bscore){best=i;bsize=domains[i].length;bscore=score}}
let i=best,newmask=mask|1<<i,full=[],partial=[];for(let g of byvar[i]){let rem=g.mask&~newmask;if(!rem)full.push(g);else if((rem&(rem-1))===0)partial.push([31-Math.clz32(rem),g])}
for(let op of domains[i]){assign[i]=op;let ok=true;for(let g of full)if(!check(g)){ok=false;break}if(ok){let dd=domains.slice();for(let [j,g] of partial){let cand=[];for(let v of dd[j]){assign[j]=v;if(check(g))cand.push(v)}assign[j]=-1;if(!cand.length){ok=false;break}dd[j]=cand}if(ok)rec(newmask,dd)}assign[i]=-1;if(stop)return}}
rec(0,opts.map(o=>o.map((_,i)=>i)));return{n,ms:Date.now()-t0,states,nodes,count,stop,selOut,E,groups:groups.length,opts:opts.map(x=>x.length)}
}
function planar(word,n){
let L=word.length,D=2*L,loc=Array.from({length:n},()=>[]);word.forEach((v,i)=>loc[v].push(i));let opp=new Int16Array(D),vertex=new Int8Array(D);for(let i=0;i<L;i++){opp[2*i+1]=2*((i+1)%L);opp[2*((i+1)%L)]=2*i+1;vertex[2*i]=vertex[2*i+1]=word[i]}
let adj=Array.from({length:n},()=>new Int8Array(n));for(let i=0;i<L;i++){let a=word[i],b=word[(i+1)%L];adj[a][b]++;if(a!==b)adj[b][a]++}
let order=[],set=new Set;for(let i=0;i<n;i++){let best=-1,bs=-1;for(let v=0;v<n;v++)if(!set.has(v)){let score=adj[v][v]*10;for(let u of set)score+=10*adj[u][v];for(let u=0;u<n;u++)if(u!==v&&!set.has(u)&&adj[v][u])score+=adj[v][u]/10; if(score>bs){best=v;bs=score}}order.push(best);set.add(best)}
let data=[],S=new Set;for(let i of order){S.add(i);let darts=[];for(let d=0;d<D;d++)if(S.has(vertex[d])&&S.has(vertex[opp[d]]))darts.push(d);let ds=new Set(darts),par=Array.from({length:n},(_,i)=>i);function find(v){while(par[v]!==v){par[v]=par[par[v]];v=par[v]}return v}for(let d of darts){let a=find(vertex[d]),b=find(vertex[opp[d]]);par[a]=b}let c=new Set([...S].map(find)).size,iso=[...S].filter(v=>!loc[v].some(i=>ds.has(2*i)||ds.has(2*i+1))).length;
let rotations=Array.from({length:n},(_,v)=>{if(!S.has(v))return null;let [a,b]=loc[v],r=[2*a,2*b,2*a+1,2*b+1];return r.filter(d=>ds.has(d))});data.push({darts,iso,expected:darts.length/2-S.size+2*c,rotations})}
let states=Array(n+1).fill(0),checks=Array(n).fill(0),out=[],bits=new Int8Array(n),rot=new Int16Array(D),seen=new Int32Array(D),tag=0;function rec(k,mask){states[k]++;if(k===n){out.push(mask);return}for(let b=0;b<2;b++){bits[order[k]]=b;let dat=data[k];checks[k]++;for(let v=0;v<n;v++){let r=dat.rotations[v];if(!r?.length)continue;for(let t=0;t<r.length;t++)rot[r[t]]=r[(t+(bits[v]?r.length-1:1))%r.length]}tag++;let f=dat.iso;for(let d of dat.darts)if(seen[d]!==tag){f++;let x=d;while(seen[x]!==tag){seen[x]=tag;x=rot[opp[x]]}}if(f===dat.expected)rec(k+1,b===0?mask:mask|(1<<order[k]))}}
let t=Date.now();rec(0,0);out.sort((a,b)=>a-b);return {order,states,checks,out,ms:Date.now()-t}}

let res=solve(10),words=res.selOut.sort((a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0});return {E:res.E,count:res.count,words,rotations:words.map(w=>planar(w,24).out)};