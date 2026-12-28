// Independent exact free puncture substitutions, then explicit signed graph traversal.
function reduce(w){let a=[];for(const x of w){if(a.length&&a[a.length-1]+x===0)a.length--;else a.push(x)}return a}
const rev=w=>w.map(x=>-x).reverse(),cat=(...w)=>reduce(w.flat()),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),check=x=>{if(!x)throw Error("check")};
const unit=[[1],[2],[3],[4]],word=[1,2,2,2,1,-2,-2,-2,-1,-2,-2,-2];
let f=unit.map(x=>x.slice()),g=unit.map(()=>[]),label=[0,1,2,3];
function apply(w){return cat(...w.map(x=>x>0?f[x-1]:rev(f[-x-1])))}
for(const b of word){let i=Math.abs(b)-1,j=i+1;{
 const fs=unit.map(x=>x.slice()),rs=unit.map(()=>[]),l=[0,1,2,3];[l[i],l[j]]=[l[j],l[i]];
 if(b>0){fs[i]=[i+1,j+1,-i-1];fs[j]=[i+1];rs[i]=[i+1]}
 else{fs[i]=[j+1];fs[j]=[-j-1,i+1,j+1];rs[j]=[-j-1]}
 const nf=fs.map(apply),ng=rs.map((a,k)=>cat(apply(a),g[l[k]])),nl=l.map(k=>label[k]);
 f=nf;g=ng;label=nl;
 for(let q=0;q<4;q++)check(eq(f[q],cat(g[q],[label[q]+1],rev(g[q]))));
}}
function traverse(w){const lift=[[-1],[1],[2],[-2]],p=[],v=[];for(let s=0;s<3;s++){let t=s,z=[];for(let e of w){let q=lift[Math.abs(e)-1][0]*Math.sign(e),i=Math.abs(q),a=i===1?0:1,b=a+1;
 if(q>0){if(t===b)z.push(i);t=t===a?b:t===b?a:t;}
 else{t=t===a?b:t===b?a:t;if(t===b)z.push(-i);}
 }p.push(t);v.push(reduce(z));}return {p,v}}
const P=[traverse(cat(rev(g[1]),g[0])),traverse(cat(rev(g[3]),g[2]))],sing=[P[0].v[2],P[1].v[0]],abelian=sing.map(w=>[1,2].map(x=>w.filter(y=>y===x).length-w.filter(y=>y===-x).length));check(eq(label,[0,1,2,3]));check(eq(abelian,[[0,2],[-2,0]]));
console.log(JSON.stringify({word,lab:label,access:g.map(traverse),punctures:f.map(traverse),bridge:P,singleton:sing,abelian}));