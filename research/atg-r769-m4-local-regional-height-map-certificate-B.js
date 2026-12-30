return function audit(raw){
function arrs(k){let v=[],p=[],r=[];for(let i=0;i<k.length;i+=3){v.push(k.charCodeAt(i)-65);p.push(k.charCodeAt(i+1)-65);r.push(k.charCodeAt(i+2)-65)}return [v,p,r]}
function canon(v,p,r){let keys=[];for(let root=0;root<v.length;root++)if(v[root]===0){let seq=[root],index=new Map([[root,0]]);for(let i=0;i<seq.length;i++){let d=seq[i];if(!index.has(p[d])){index.set(p[d],seq.length);seq.push(p[d])}if(!index.has(r[d])){index.set(r[d],seq.length);seq.push(r[d])}}
if(seq.length!==v.length)throw Error("disconnected");keys.push(seq.map(d=>String.fromCharCode(65+v[d],65+index.get(p[d]),65+index.get(r[d]))).join(""))}return keys.sort()[0]}
function rotations(a,fn){function go(used,z){if(z.length===a.length){fn(z);return}for(let i=1;i<a.length;i++)if(!used.has(i)){let u=new Set(used);u.add(i);go(u,z.concat(a[i]))}}go(new Set([0]),[a[0]])}
function generate(M,Q,D){
let n=M+Q,empty=Array.from({length:D},(_,i)=>n-D+i),edges=[];for(let u=0;u<n;u++)for(let w=u+1;w<n;w++)if(u<M)edges.push([u,w]);
let maps=new Set();
function makeTree(e){let v=e.flat(),p=v.map((_,i)=>i^1),r=[],at=Array.from({length:n},()=>[]);v.forEach((w,h)=>at[w].push(h));
function go(i){if(i===n){maps.add(canon(v,p,r));return}rotations(at[i],z=>{z.forEach((h,j)=>r[h]=z[(j+1)%z.length]);go(i+1)})}go(0)}
function choose(i,e,parent){if(e.length===n-1){makeTree(e);return}if(edges.length-i<n-1-e.length)return;
for(let j=i;j<edges.length;j++){let [a,b]=edges[j],x=a,y=b;while(parent[x]!==x)x=parent[x];while(parent[y]!==y)y=parent[y];if(x===y)continue;let q=parent.slice();q[x]=y;choose(j+1,e.concat([edges[j]]),q)}}
choose(0,[],Array.from({length:n},(_,i)=>i));
let valid=[],counts=[];
function guard(v,p){let ns=empty.map(i=>[...new Set(v.map((w,h)=>w===i?v[p[h]]:-1).filter(x=>x>=0))].sort((a,b)=>a-b));if(ns.some(a=>a.length<2))return false;
if(ns.length===2){let ps=a=>{let z=[];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)z.push(a[i]+","+a[j]);return z};if(!ps(ns[0]).some(a=>ps(ns[1]).some(b=>a!==b)))return false}
return true}
for(let e=n-1;e<=3*n-6;e++){let grown=new Set(),num=0,attempts=0;
for(let key of maps){let [v,p,r]=arrs(key);if(guard(v,p)){valid.push(key);num++}
let seen=new Set(),f=[];
for(let h=0;h<v.length;h++)if(!seen.has(h)){let ring=[],d=h;do{seen.add(d);ring.push(d);d=r[p[d]]}while(d!==h);f.push(ring)}
if(f.length!==2+e-n||f.some(a=>a.length<3))throw Error("plane map invalid");
if(e===3*n-6)continue;
for(let ring of f){let L=ring.length;for(let i=0;i<L;i++)for(let j=i+2;j<L-1+i;j++){if(j>=L||L-j+i<2)continue;let a=p[ring[i]],b=p[ring[j]],u=v[a],w=v[b];if(u===w||u>=M&&w>=M)continue;attempts++;
let h=v.length,sv=v.concat([u,w]),sp=p.concat([h+1,h]),sr=r.concat([r[a],r[b]]);sr[a]=h;sr[b]=h+1;
grown.add(canon(sv,sp,sr))
}}
}
counts.push({e,maps:maps.size,valid:num,attempts});maps=grown
}
return {counts,valid:valid.sort()}}
function check(type,row,target){
let [M,Q,D]=type,n=M+Q,empty=Array.from({length:D},(_,i)=>n-D+i),[v,p,r]=arrs(row.key),at=Array.from({length:n},()=>[]);
for(let i=0;i<n;i++){let h=v.indexOf(i),d=h;do{at[i].push(d);d=r[d]}while(d!==h)}
if(row.bip){if(M!==3||Q!==3||D!==2)throw Error("unexpected bip skip");let color=Array(n).fill(-1),todo=[0];color[0]=0;for(let s=0;s<todo.length;s++)for(let h of at[todo[s]]){let j=v[p[h]];if(color[j]===-1){color[j]=1-color[todo[s]];todo.push(j)}else if(color[j]===color[todo[s]])throw Error("false bip")}return null}
let ids=[],B=0,U=[];
for(let i=0;i<Q;i++){
 let a=at[M+i],mask=row.chosen[i]||0,cut=a.map((_,j)=>j).filter(j=>mask>>j&1);
 if(mask&&(!empty.includes(M+i)||cut.length<2||mask>=(1<<a.length)))throw Error("bad actual family cuts")
 let groups=[];
 if(!cut.length){let l=B++;for(let h of a)ids[h]=ids[p[h]]=l;groups.push([l,1])}
 else {
 let start=(cut.includes(a.length-1)?0:cut[0]+1),l=B++;groups.push([l,1]);
 for(let j=0;j<a.length;j++){let t=(start+j)%a.length,h=a[t];ids[h]=ids[p[h]]=l;if(j<a.length-1&&cut.includes(t)){l=B++;groups.push([l,1])}}
 }
 if(empty.includes(M+i))U.push(groups)
}
for(let i=0;i<v.length;i++)if(ids[i]===undefined){if(v[i]>=M||v[p[i]]>=M)throw Error("unassigned U");ids[i]=ids[p[i]]=B++}
let words=at.slice(0,M).map((a,i)=>a.map(h=>[ids[h],v[p[h]]<M&&i>v[p[h]]?1:0])).concat(U)
let {order,mask,cost}=row.best;if(order.length!==B||new Set(order).size!==B||order.some(x=>x<0||x>=B)||mask<0||mask>=(1<<B))throw Error("bad orientation/order");
let rank=[];order.forEach((b,i)=>rank[b]=i);let c=0;
for(let z of words){let prev=z[z.length-1];for(let next of z){let [x,a]=prev,[y,b]=next,outHigh=((mask>>x)&1)^a,inHigh=1-(((mask>>y)&1)^b);
if(outHigh&&inHigh)c++;else if(outHigh!==inHigh){
 let increasing=outHigh===1;
 if(increasing?rank[x]>=rank[y]:rank[x]<=rank[y])c++
}
prev=next}}
if(c!==cost||c>target)throw Error("uncertified actual height");return c}
let out=[];
for(let rr of raw){let [M,Q,D]=rr.type,{counts,valid}=generate(M,Q,D),keys=rr.rows.map(x=>x.key);
if(JSON.stringify(counts)!==JSON.stringify(rr.summary)||JSON.stringify(valid)!==JSON.stringify(keys))throw Error("independent map mismatch "+rr.type);
let hist={},skip=0;for(let row of rr.rows){let c=check(rr.type,row,rr.target);if(c===null)skip++;else hist[c]=(hist[c]||0)+1}
if(skip!==rr.skips||Object.keys(hist).some(k=>hist[k]!==rr.hist[k])||Object.keys(rr.hist).some(k=>hist[k]!==rr.hist[k]))throw Error("height histogram mismatch");
out.push({type:rr.type,maps:valid.length,verified:valid.length-skip,skip,hist,exact:true});
}
return out
}