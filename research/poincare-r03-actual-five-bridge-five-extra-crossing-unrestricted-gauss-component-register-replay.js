// R668 unrestricted five-extra crossing actual Gauss necessities and component register.
const M=(function(){
// R667 exact five-extra crossing Gauss necessary signature test, all 1024 reversal masks.
const N=10,FULL=(1<<N)-1,support=[];
for(let a=0;a<N;a+=2)for(let b=1;b<N;b+=2)support.push({a,b,adj:[1,N-1].includes((a-b+N)%N)});
const bit=Array.from({length:N},()=>Array(N));let p=0;
for(let i=0;i<N;i++)for(let j=i;j<N;j++)bit[i][j]=bit[j][i]=1n<<BigInt(p++);
const outer=Array(1<<N).fill(0n);
for(let m=0;m<=FULL;m++)for(let i=0;i<N;i++)if(m>>i&1)for(let j=i;j<N;j++)if(m>>j&1)outer[m]|=bit[i][j];
const odd=x=>{let b=0;while(x){x&=x-1;b^=1}return b};
const counts={base:0,checks:0,hits:0,covered:0},survivors=[];
for(let g=0;g<=FULL;g++){
 counts.base++;
 let adj=Array(N).fill(0),omit=0n;
 for(let i=0;i<N;i++)if(g>>i&1){let j=(i+1)%N;adj[i]|=1<<j;adj[j]|=1<<i;omit|=bit[i][j]}
 let req=0n,C=0;
 for(let i=0;i<N;i++){
  if(!adj[i])C|=1<<i;
  for(let j=i;j<N;j++)if(!(i!==j&&(adj[i]>>j&1))&&odd(adj[i]&adj[j]))req|=bit[i][j];
 }
 const sig=m=>outer[m]&~omit;
 const visit=i=>{let u=1<<i,v=1<<((i+1)%N);return [u,(g>>i&1)?u|v:0,v]};
 const opts=support.map(({a,b})=>[...new Set(visit(a).flatMap(u=>visit(b).filter(v=>!(u&v)).map(v=>u^v)))].sort((a,b)=>a-b));
 const single=[];for(let i=0;i<support.length;i++)for(let m of opts[i])single.push([i,m]);
 const meet=new Map();
 for(let i=0;i<single.length;i++)for(let j=i;j<single.length;j++){
  let [s,u]=single[i],[t,v]=single[j],key=sig(u)^sig(v);
  if(!meet.has(key))meet.set(key,[]);meet.get(key).push([s,u,t,v]);
 }
 for(let k=0;k<support.length;k++)if(!support[k].adj)for(let i=0;i<opts[k].length;i++)for(let j=i;j<opts[k].length;j++){
  counts.checks++;let a=opts[k][i],b=opts[k][j],target=req^sig(a)^sig(b);
  for(let z=0;z<single.length;z++){let [h,w]=single[z],cand=meet.get(target^sig(w));if(!cand)continue;
  const needBoth=C&~((a&b)|(a&w)|(b&w))&~(a|b|w),needOne=C&~((a&b)|(a&w)|(b&w))&(a|b|w);
  for(let [s,u,t,v] of cand){
   if(h>s||(h===s&&w>u))continue;
   counts.hits++;
   if((needBoth&~(u&v))||(needOne&~(u|v)))continue;
   counts.covered++;survivors.push([g,k,a,b,h,w,s,u,t,v]);
  }}

 }
}
return {counts,survivors};
})();
const W=(function(records){
const n=10,supports=[];for(let a=0;a<n;a+=2)for(let b=1;b<n;b+=2)supports.push({a,b,adj:[1,n-1].includes((a-b+n)%n)});
const counts={records:records.length,actualWords:0,evenWords:0,fullParityWords:0},dedup=new Map();
for(let [g,k,a,b,h,w,s,u,t,v] of records){let masks=[a,b,w,u,v];    let pairs=[supports[k],supports[k],supports[h],supports[s],supports[t]], slots=Array.from({length:n},()=>[[],[],[]]);
    function slotmask(j,slot){return slot===0?1<<j:slot===2?1<<((j+1)%n):(g>>j&1)?(1<<j)|(1<<((j+1)%n)):0;}
    function perm(a,at,callback){if(at===a.length){callback();return;}for(let i=at;i<a.length;i++){[a[i],a[at]]=[a[at],a[i]];perm(a,at+1,callback);[a[i],a[at]]=[a[at],a[i]];}}
    function wordCheck(){
     let word=[];for(let j=0;j<n;j++){let a=j,b=(j+1)%n;if(g>>j&1)[a,b]=[b,a];word.push(...slots[j][0],a,...slots[j][1],b,...slots[j][2]);}
     counts.actualWords++;
     let ends=Array.from({length:n+5},()=>[]);word.forEach((x,i)=>ends[x].push(i));
     let adj=Array(n+5).fill(0);
     for(let i=0;i<n+5;i++)for(let j=i+1;j<n+5;j++){let [a,b]=ends[i],[c,d]=ends[j];if((a<c&&c<b)!==(a<d&&d<b)){adj[i]|=1<<j;adj[j]|=1<<i;}}
     function odd(m){let z=0;while(m){z^=1;m&=m-1}return z}
     let oddIndices=[];for(let i=0;i<n+5;i++)if(odd(adj[i]))oddIndices.push(i);if(oddIndices.length)return;
     counts.evenWords++;
     for(let i=0;i<n+5;i++)for(let j=i+1;j<n+5;j++)if(!(adj[i]>>j&1)&&odd(adj[i]&adj[j]))return;
     counts.fullParityWords++;
     let ren=new Map();let lab=word.map(v=>{if(!ren.has(v))ren.set(v,ren.size);return ren.get(v)});
     let lens=Array(n).fill(2);for(let y of pairs){lens[y.a]++;lens[y.b]++;}
     let key=lens.join(',')+'|'+lab.join(',');
     if(!dedup.has(key))dedup.set(key,[lens,lab]);

    }
    function orders(j,k){if(j===n){wordCheck();return}if(k===3){orders(j+1,0);return}let a=slots[j][k];perm(a,0,()=>orders(j,k+1))}
    function place(e){if(e===5){orders(0,0);return}let {a,b}=pairs[e];for(let u=0;u<3;u++)for(let v=0;v<3;v++)if(!(slotmask(a,u)&slotmask(b,v))&&(slotmask(a,u)^slotmask(b,v))===masks[e]){
      slots[a][u].push(n+e);slots[b][v].push(n+e);place(e+1);slots[a][u].pop();slots[b][v].pop();
    }}
    place(0);}
function lex(a,b){if(!Array.isArray(a))return a-b;for(let i=0;i<Math.min(a.length,b.length);i++){let d=lex(a[i],b[i]);if(d)return d;}return a.length-b.length;}
let diagrams=Array.from(dedup.values()).sort(lex);counts.unique=diagrams.length;return {counts,diagrams};
})(M.survivors);
// Independent output component/winding profile from the complete literal word list.
function compare(a,b){if(!Array.isArray(a))return a-b;for(let i=0;i<Math.min(a.length,b.length);i++){let d=compare(a[i],b[i]);if(d)return d;}return a.length-b.length;}
function componentProfiles(l,w){let n=w.length/2,o=Array.from({length:n},()=>[]);w.forEach((x,i)=>o[x].push(i));let a=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [p,q]=o[i],[r,s]=o[j];if((p<r&&r<q)!==(p<s&&s<q)){a[i].push(j);a[j].push(i)}}let seen=new Set(),C=[],bits=l.flatMap((n,i)=>Array(n).fill(i&1));for(let i=0;i<n;i++)if(!seen.has(i)){let q=[i];seen.add(i);for(let v of q)for(let x of a[v])if(!seen.has(x)){seen.add(x);q.push(x)}let b=bits.filter((_,j)=>q.includes(w[j]));let k=b.filter((x,j)=>x!==b[(j+1)%b.length]).length/2;C.push([q.length,k])}return C.sort(compare)}
let hist=new Map();for(let [l,w] of W.diagrams){let k=JSON.stringify(componentProfiles(l,w));hist.set(k,(hist.get(k)||0)+1)}
let profiles=[...hist].map(([k,v])=>[JSON.parse(k),v]).sort((a,b)=>compare(a[0],b[0]));
console.log(JSON.stringify({counts:M.counts,wordcounts:W.counts}));console.log(JSON.stringify(M.survivors.sort(compare)));console.log(JSON.stringify(W.diagrams));console.log(JSON.stringify(profiles));
