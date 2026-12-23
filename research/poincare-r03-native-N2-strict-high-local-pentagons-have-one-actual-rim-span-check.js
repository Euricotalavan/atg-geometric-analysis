
const inv=w=>[...w].reverse().map(x=>-x);
const red=(...parts)=>{let n=[];for(let x of parts.flat()){if(n.at(-1)===-x)n.pop();else n.push(x);}return n};
function stems(p,level){
 const xy=[];
 for(let y=0;y<10;y++){const xx=level+p*y;if(xx%5===0)xy[y%2]=[xx/5,y]}
 return xy.map(([x,y])=>{
  let w=[]; for(let k=0;k<y;k++){const num=2*p*k*(10*y+1)+10*(y-k)+2*level*(10*k+1);const den=10*(10*y+1);w.push((k%2+1)*(Math.floor(num/den)%2===0?1:-1))}return red(w)
 })
}
function stall(gens){
 let n=1,a=[],par=[0];function add(x,y,z){a.push([x,y,z],[y,x,-z]);}
 for(const g of gens){let u=0;for(let i=0;i<g.length;i++){let v=i===g.length-1?0:n++; par[v]=v; add(u,v,g[i]);u=v;}}
 function find(x){return par[x]===x?x:(par[x]=find(par[x]));}
 let changed=true;
 while(changed){changed=false;const mp={};for(const [u,v,a0] of a){let k=find(u)+";"+a0,z=find(v); if(mp[k]===undefined)mp[k]=z;else if(find(mp[k])!==z){par[z]=find(mp[k]);changed=true}}}
 let seen=new Set(),b=[];
 for(const [u,v,w] of a){const k=[find(u),find(v),w];if(!seen.has(k.join(","))){seen.add(k.join(","));b.push(k)}}
 return [find(0),b];
}
function can(gens,A,signs){
 const edges=[],eps=[];
 let n=1,end=0;
 const [start,g]=stall(gens);
 for(let i=0;i<signs.length;i++){
  for(const a of signs[i]>0?A:inv(A))edges.push([end,n++,a]),end=n-1;
  const next=n++; 
  const first={}; function N(u,last){const k=u+";"+last;if(first[k]===undefined)first[k]=n++;return first[k];}
  if(signs[i]===signs[(i+1)%signs.length])eps.push([end,next]);
  const letters=[-2,-1,1,2];
  for(const [u,v,a] of g){
    if(u===start)edges.push([end,N(v,a),a]);
    for(const b of letters)if(b!==-a)edges.push([N(u,b),N(v,a),a]);
  }
  for(const b of letters)eps.push([N(start,b),next]);
  end=next;
 }
 const E=Array.from({length:n},(_,i)=>new Set([i]));
 const rev=Array.from({length:n},(_,i)=>new Set([i]));
 const inc=Array.from({length:n},()=>[]),out=Array.from({length:n},()=>[]);
 for(const [i,j,a] of edges){inc[j].push([i,a]);out[i].push([j,a]);}
 const todo=Array.from({length:n},(_,i)=>[i,i]);
 function add(i,j){if(!E[i].has(j)){E[i].add(j);rev[j].add(i);todo.push([i,j])}}
 for(const [i,j] of eps)add(i,j);
 for(let k=0;k<todo.length;k++){
  const [i,j]=todo[k];
  if(i===0&&j===end)return true;
  for(let s of rev[i])add(s,j);
  for(let s of E[j])add(i,s);
  for(const [s,a] of inc[i])for(const [t,b] of out[j])if(a===-b)add(s,t);
 }
 return E[0].has(end);
}
function rot(s,n){return s.slice(n)+s.slice(0,n)}
let expected=[];
for(let i=0;i<5;i++){let a=rot("+-+-+",i);expected.push(a,a.replace(/./g,c=>c==="+"?"-":"+"))}
expected.sort();
for(let p of [2,3,7,8]){
 let P=stems(p,0),Q=stems(p,1),K=Q.map((q,j)=>red(q,[j+1],inv(q)));
 let results=[];
 for(let bits=0;bits<32;bits++){
  let signs=Array.from({length:5},(_,i)=>bits>>i&1?1:-1);
  if(can(K,[1],signs))results.push(signs.map(x=>x>0?"+":"-").join(""));
 }
 if(results.slice().sort().join()!==expected.join())throw Error("unexpected signs at "+p);
 const result=JSON.stringify([p,results]);
 if(typeof nodeRepl!=="undefined")nodeRepl.write(result);
 else if(typeof console!=="undefined")console.log(result);else text(result);
}
