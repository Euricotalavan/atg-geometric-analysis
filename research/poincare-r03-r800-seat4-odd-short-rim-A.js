let perms=a=>a.length? a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]],labels=[0,1,2,3],P=perms(labels),routes={};
for(let g of labels)for(let m of labels)for(let j of labels){
 let R=[],key=g+':'+m+':'+j;if(j&&j===m){routes[key]=[];continue}
 for(let dir of [-1,1])for(let n=0;n<=7;n++){
   let w=Array.from({length:n},(_,k)=>(g+(dir===1?k+1:-k)+40)%4),cnt=labels.map(i=>w.filter(x=>x===i).length),pre=(g+(dir===1?n:-n)+40)%4,next=(pre+dir+4)%4; // pre behind (dir+), dir- formula pre=g-n+1? fix
   let behind=n?w[n-1]:(dir===1?g:(g+1)%4);let ahead=(behind+dir+4)%4; 
   function add(t,free){
    if((w.length&&w[w.length-1]===m&&!t.length)|| (t.length&&t[t.length-1]===m))return;
    let cs=labels.map(i=>{let ni=cnt[i],r=-dir*ni;if(i===m){if(free){r=-dir*(ni+1);return ni+Math.abs(r-1)}return ni+Math.abs(r-1)+1}return ni+Math.abs(r-1)+2*(t.includes(i)?1:0)});
    if(cs.some((v,i)=>i===m?!(v===0||v===2):!(v===1||v===3)))return;
    if(j&&cs[j]!==1)return;
    let mask=cs.reduce((s,v,i)=>s|(((i===j&&j)?0:(i===m?v===0:v===1))?1<<i:0),0)
    R.push({w,t,m,dir,cs,mask,free})
   }
   if(ahead===m)add([],true);
   if(m!==ahead&&m!==behind)add([],false);
   function rec(t){if(t.length){add(t,false);if(t.length===3)return}for(let i of labels)if(i!==m&&!t.includes(i)&&(!t.length?i!==behind&&i!==ahead:true))rec([...t,i])}rec([])
 }
 routes[key]=R
}
function* comps(n,k){if(k===1){yield [n];return}for(let i=0;i<=n;i++)for(let a of comps(n-i,k-1))yield [i,...a]}
const recs=[];let total=0;function alt(r,i,k){let a=r.indexOf(i),b=r.indexOf(4+i),c=r.indexOf(k),d=r.indexOf(4+k);if(a>b)[a,b]=[b,a];return (c>a&&c<b)!==(d>a&&d<b)}
for(let order of P)for(let ns of comps(4,4)){
 let rim=[],gaps=[],z=0;for(let g of labels){rim.push(g);for(let i=0;i<ns[g];i++){let j=order[z++];rim.push(4+j);gaps[j]=g}}
 let parity=labels.map(i=>labels.map(k=>alt(rim,i,k)));
 for(let S of P){if(S.some((m,j)=>j&&m===j))continue;let c=0,seen=new Set;for(let i=0;i<4;i++)if(!seen.has(i)){let j=i,k=0;while(!seen.has(j)){seen.add(j);j=S[j];k++}if(k===2)c++}if(c)continue;
 let options=labels.map(j=>[...new Set(routes[gaps[j]+':'+S[j]+':'+j].map(x=>x.mask))]);if(options.some(x=>!x.length))continue
 function dfs(a){let j=a.length;if(j===4){total++;recs.push({rim,gaps,S,masks:a});return}for(let m of options[j])if(a.every((v,k)=>Boolean(((v>>j)^(m>>k))&1)===parity[j][k]))dfs([...a,m])}
 dfs([])
 }
}
return {n:total,records:recs,routes,routeSizes:Object.fromEntries(Object.entries(routes).map(([k,v])=>[k,v.length]))}