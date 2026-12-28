const CANON=true;
let n=10, full=(1<<n)-1;
let supports=[];for(let a=0;a<n;a+=2)for(let b=1;b<n;b+=2)supports.push({a,b,adj:((a-b+n)%n===1||(b-a+n)%n===1)});
let bit=Array.from({length:n},()=>Array(n));let p=0;for(let i=0;i<n;i++)for(let j=i;j<n;j++)bit[i][j]=bit[j][i]=1n<<BigInt(p++);let all=(1n<<BigInt(p))-1n;
let rank1=Array(1<<n).fill(0n);for(let m=0;m<=full;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let j=i;j<n;j++)if(m>>j&1)rank1[m]|=bit[i][j];
let counts={base:0,checks:0,hits:0,covered:0,actualWords:0,evenWords:0,fullParityWords:0},dedup=new Map();
for(let g=0;g<=full;g++){
 if(CANON&&Array.from({length:n},(_,s)=>((g<<s)|(g>>(n-s)))&full).some(x=>x<g))continue;

 let adj=Array(n).fill(0),omit=0n;
 for(let j=0;j<n;j++)if(g>>j&1){let k=(j+1)%n;adj[j]|=1<<k;adj[k]|=1<<j;omit|=bit[j][k]}
 let req=0n,C=0,A=0,B=0;
 for(let i=0;i<n;i++){
  if(!adj[i])C|=1<<i;
  else if(adj[i]&(adj[i]-1))A++;else B++;
  for(let j=i;j<n;j++){
  if(i!==j&&(adj[i]>>j&1))continue;
  if(((adj[i]&adj[j]).toString(2).split('1').length-1)%2)req|=bit[i][j];
  }
 }
 let sig=m=>rank1[m]&~omit;
 let opts=supports.map(({a,b})=>{
  function visit(j){let x=1<<j,y=1<<((j+1)%n);return [x,y,(g>>j&1)?x|y:0]}
  return [...new Set(visit(a).flatMap(x=>visit(b).filter(y=>!(x&y)).map(y=>x^y)))].sort((a,b)=>a-b);
 });
 let singleton=[];for(let s=0;s<supports.length;s++)for(let m of opts[s])singleton.push([s,m,sig(m)]);
 let single=new Map();for(let i=0;i<singleton.length;i++)for(let j=i;j<singleton.length;j++){let [s,m,x]=singleton[i],[t,k,y]=singleton[j],v=x^y;if(!single.has(v))single.set(v,[]);single.get(v).push([s,m,t,k]);}
 let pairs=opts.map((arr,s)=>{if(supports[s].adj)return null;let out=[];for(let i=0;i<arr.length;i++)for(let j=i;j<arr.length;j++)out.push({sig:sig(arr[i])^sig(arr[j]),m:[arr[i],arr[j]]});return out});
 counts.base++;
 for(let p=0;p<pairs.length;p++)if(pairs[p])for(let q=p+1;q<pairs.length;q++)if(pairs[q]){
   for(let x of pairs[p])for(let y of pairs[q]){
    counts.checks++;
    let z=single.get(req^x.sig^y.sig);if(!z)continue;
    counts.hits+=z.length;
    let a=x.m[0],b=x.m[1],c=y.m[0],d=y.m[1],first=a|b|c|d,two=(a&b)|(c&d)|((a|b)&(c|d));let reqBoth=C&~first,reqOne=C&first&~two;
    for(let [s,m,t,k] of z){
     if((reqBoth&~(m&k))||(reqOne&~(m|k)))continue;counts.covered++;
     let masks=[a,b,c,d,m,k];
     let record=[g,[supports[p].a,supports[p].b],[supports[q].a,supports[q].b],[supports[s].a,supports[s].b],[supports[t].a,supports[t].b],masks]; 
    let pairs=[supports[p],supports[p],supports[q],supports[q],supports[s],supports[t]], slots=Array.from({length:n},()=>[[],[],[]]);
    function slotmask(j,slot){return slot===0?1<<j:slot===2?1<<((j+1)%n):(g>>j&1)?(1<<j)|(1<<((j+1)%n)):0;}
    function perm(a,at,callback){if(at===a.length){callback();return;}for(let i=at;i<a.length;i++){[a[i],a[at]]=[a[at],a[i]];perm(a,at+1,callback);[a[i],a[at]]=[a[at],a[i]];}}
    function wordCheck(){
     let word=[];for(let j=0;j<n;j++){let a=j,b=(j+1)%n;if(g>>j&1)[a,b]=[b,a];word.push(...slots[j][0],a,...slots[j][1],b,...slots[j][2]);}
     counts.actualWords++;
     let ends=Array.from({length:n+6},()=>[]);word.forEach((x,i)=>ends[x].push(i));
     let adj=Array(n+6).fill(0);
     for(let i=0;i<n+6;i++)for(let j=i+1;j<n+6;j++){let [a,b]=ends[i],[c,d]=ends[j];if((a<c&&c<b)!==(a<d&&d<b)){adj[i]|=1<<j;adj[j]|=1<<i;}}
     function odd(m){let z=0;while(m){z^=1;m&=m-1}return z}
     let oddIndices=[];for(let i=0;i<n+6;i++)if(odd(adj[i]))oddIndices.push(i);if(oddIndices.length)return;
     counts.evenWords++;
     for(let i=0;i<n+6;i++)for(let j=i+1;j<n+6;j++)if(!(adj[i]>>j&1)&&odd(adj[i]&adj[j]))return;
     counts.fullParityWords++;
     let ren=new Map();let lab=word.map(v=>{if(!ren.has(v))ren.set(v,ren.size);return ren.get(v)});
     let lens=Array(n).fill(2);for(let y of pairs){lens[y.a]++;lens[y.b]++;}
     let key=lens.join(',')+'|'+lab.join(',');
     if(!dedup.has(key))dedup.set(key,[lens,lab]);

    }
    function orders(j,k){if(j===n){wordCheck();return}if(k===3){orders(j+1,0);return}let a=slots[j][k];perm(a,0,()=>orders(j,k+1))}
    function place(e){if(e===6){orders(0,0);return}let {a,b}=pairs[e];for(let u=0;u<3;u++)for(let v=0;v<3;v++)if(!(slotmask(a,u)&slotmask(b,v))&&(slotmask(a,u)^slotmask(b,v))===masks[e]){
      slots[a][u].push(n+e);slots[b][v].push(n+e);place(e+1);slots[a][u].pop();slots[b][v].pop();
    }}
    place(0);
    }
   }
 }
}
function lex(a,b){if(!Array.isArray(a))return a-b;for(let i=0;i<Math.min(a.length,b.length);i++){let d=lex(a[i],b[i]);if(d)return d;}return a.length-b.length;}
let diagrams=Array.from(dedup.values()).sort(lex);counts.unique=diagrams.length;const profiles=new Map(); for(let [lens,w] of diagrams){let ends=Array.from({length:16},()=>[]);for(let i=0;i<w.length;i++)ends[w[i]].push(i);let A=Array.from({length:16},()=>[]);for(let i=0;i<16;i++)for(let j=i+1;j<16;j++){let [a,b]=ends[i],[c,d]=ends[j];if((a<c&&c<b)!==(a<d&&d<b)){A[i].push(j);A[j].push(i)}}let seen=new Set(),P=[],bits=lens.flatMap((n,i)=>Array(n).fill(i%2));for(let i=0;i<16;i++)if(!seen.has(i)){let C=[i];seen.add(i);for(let x of C)for(let y of A[x])if(!seen.has(y)){seen.add(y);C.push(y)}let B=bits.filter((_,j)=>C.includes(w[j])),b=B.filter((v,j)=>v!==B[(j+1)%B.length]).length/2;P.push([C.length,b])}P.sort(lex);let k=JSON.stringify(P);profiles.set(k,(profiles.get(k)||0)+1)}console.log(JSON.stringify({counts,diagrams,profiles:[...profiles].map(([k,v])=>[JSON.parse(k),v]).sort((a,b)=>lex(a[0],b[0]))}));
