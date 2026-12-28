
const m3=x=>(x%3+3)%3;
function mergeDS(n){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i};return {root,merge(a,b){let x=root(a),y=root(b);if(x===y)return false;p[y]=x;return true}}}
function pddata(PD){let n=PD.length,P=mergeDS(2*n+1);for(let [a,b,c,d] of PD){if(c!==a%(2*n)+1||b%(2*n)+1!==d&&d%(2*n)+1!==b)throw Error("PD orientation");P.merge(b,d)}
 let roots=[...new Set(Array.from({length:2*n},(_,i)=>P.root(i+1)))].sort((a,b)=>a-b),arc=Array.from({length:2*n},(_,i)=>roots.indexOf(P.root(i+1)));
 if(roots.length!==n)throw Error("arcs");
 return PD.map(([a,b,c,d])=>[arc[a-1],arc[b-1],arc[c-1]])}
const inv=w=>w.slice().reverse().map(x=>-x);
function free(w){let r=[];for(let x of w){if(r.length&&r[r.length-1]===-x)r.pop();else r.push(x)}return r}
function cyc(w){let r=free(w);while(r.length>1&&r[0]===-r[r.length-1]){r.shift();r.pop()}return r}
function canonical(w){let r=cyc(w),a=[];for(let v of [r,inv(r)])for(let i=0;i<v.length;i++)a.push(v.slice(i).concat(v.slice(0,i)));a.sort((x,y)=>x.join(",").localeCompare(y.join(",")));return a[0]||[]}
function norm(rels){let seen=new Map();for(let w of rels){let r=canonical(w);if(r.length)seen.set(r.join(","),r)}return [...seen.values()].sort((a,b)=>a.length-b.length||a.join(",").localeCompare(b.join(",")))}
function pres(PD,v,fill){
 let n=v.length,C=pddata(PD),d=mergeDS(3),tree=[];
 for(let i=0;i<3*n;i++){let s=Math.floor(i/n),a=i%n,t=m3(2*v[a]-s);if(d.merge(s,t))tree.push(i+1)}
 if(tree.length!==2)throw Error("tree");
 const gens=Array.from({length:3*n},(_,i)=>i+1).filter(i=>!tree.includes(i));
 let eps=PD.map(([a,b,c,d])=>d%(2*n)+1===b?1:-1);
 function lift(word,s){let p=s,out=[];for(let x of word){let i=Math.abs(x)-1,q=m3(2*v[i]-p),edge=(x>0?p:q)*n+i+1;if(!tree.includes(edge))out.push(Math.sign(x)*edge);p=q}if(p!==s)throw Error("not closed");return out}
 let rels=C.flatMap(([a,b,c],j)=>[0,1,2].map(s=>lift([-c-1,eps[j]*(b+1),a+1,-eps[j]*(b+1)],s)));
 // Fill genuine singleton J meridians to keep ramified R drilled, or vice versa.
 for(let i=0;i<n;i++)for(let s=0;s<3;s++){
  if(fill.includes("J")&&s===v[i])rels.push(lift([i+1],s));
  if(fill.includes("R")&&s!==v[i])rels.push(lift([i+1,i+1],s));
 }
 return {tree,gens,rels:norm(rels)}
}
function simplify(gens,rels){
 let logs=[];rels=norm(rels);
 while(true){let opts=[];
  for(let ri=0;ri<rels.length;ri++){
   let r=rels[ri],counts=new Map();for(let x of r)counts.set(Math.abs(x),(counts.get(Math.abs(x))||0)+1);
   for(let [g,c] of counts)if(c===1){
    let j=r.findIndex(x=>Math.abs(x)===g),tail=r.slice(j+1).concat(r.slice(0,j)),rep=r[j]>0?inv(tail):tail;
    let count=rels.reduce((s,w)=>s+w.filter(x=>Math.abs(x)===g).length,0);
    let cost=(rep.length-1)*(count-1)-r.length;
    opts.push({g,ri,rel:r,rep,cost})
   }
  }
  if(!opts.length)break;
  opts.sort((a,b)=>a.cost-b.cost||a.rep.length-b.rep.length||a.g-b.g||a.ri-b.ri);
  let o=opts[0];logs.push(o);gens=gens.filter(g=>g!==o.g);
  rels=norm(rels.filter((_,i)=>i!==o.ri).map(w=>w.flatMap(x=>x===o.g?o.rep:x===-o.g?inv(o.rep):[x])))
 }
 return {gens,rels,logs}
}
for(let row of CASES){let PD=JSON.parse(row.pd),v=row.color;
  for(let fill of ["J","R","JR"]){let a=pres(PD,v,fill),b=simplify(a.gens,a.rels);console.log(JSON.stringify({name:row.name,fill,...a,final:b}))}
}
