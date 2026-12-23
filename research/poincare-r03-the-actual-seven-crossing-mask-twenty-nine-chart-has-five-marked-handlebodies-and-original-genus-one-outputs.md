# The actual seven-crossing mask-twenty-nine chart has five marked handlebodies and original genus-one outputs

Use only the genuine genus-two filling null trace with visit word \(01203245165364\) and rotation mask \(29\), or its simultaneous mirror, from [the exact seven-crossing roster](poincare-r03-seven-crossing-genus-two-null-traces-pack-four-actual-essential-systems-and-force-length-above-four-systoles.md). The five true boundary-marked handlebodies killing its trace have five identity doubles, sixteen ordered pairs which actually destabilize to \(S^3\), and four ordered pairs which actually destabilize to \(\mathbb{R}P^3\). In particular a supplied integral homology sphere in this physical chart is stabilized. No claim supplies this chart or applies to another roster entry.

## 1. Old physical marking and five true targets

In the actual temporal trace graph the six edges \(0,1,3,5,6,8\) are a spanning tree. The forward edges \(2,4,7,9,10,11,12,13\) give the respective rooted letters \(a,b,c,d,e,f,g,h\); capital letters mean inverses. Dart \(2i\) begins forward edge \(i\); dart \(2i+1\) begins the inverse of edge \(i-1\) mod \(14\). At the two visits \(i<j\) to vertex \(v\), the cyclic list is \((2i,2j,2i+1,2j+1)\) for bit zero and \((2i,2j+1,2i+1,2j)\) for bit one. Edge-reversal followed by rotation gives the actual disk-face orbits. The exact check in §3 reads them as \(\mathsf{Ce},\mathsf{HDga},\mathsf{hfdc},\mathsf{ABEG},\mathsf{Fb}\). The actual trace is \(\mathsf{abcdefgh}\). Consequently \(c=e,b=f,d=\mathsf{FHE},a=\mathsf{GFHEh}\), and the marked elimination gives exactly the relations and five models of [the mask-29 rank-two classification](poincare-r03-the-seven-crossing-mask-twenty-nine-relator-pair-has-five-exact-rank-two-models.md), §1. The four surviving classes \([e],[f],[g],[h]\) are an actual integral basis: the four eliminated face relations constitute integral elimination, and the one remaining surface face word has exponent sum zero. This uses the actual five disk faces, since the true trace fills.

For clarity, the entries of the five actual targets in that basis order are
\[
 (p,q,P,pQ),\qquad(p,q,q,Q),\qquad(p,P,q,1),\qquad(1,p,P,q),\qquad(p,QQ,qP,q),
\]
in rows \(A,B,C,D,E\). The algebra theorem produces all actual onto maps killing the trace up to basis in their target; Jaco's and Biringer–Johnson–Minsky's statements cited there give the physical existence and uniqueness of those marked handlebodies.

## 2. Genuine original one-hit pairs

Each listed edge set is an embedded circuit in the original trace graph. The word is read starting on its least edge forward, and then using the actual eliminated letters in §1. For shared strips in increasing order the recorded bit puts first rim before second in the oriented cyclic order at the **forward dart** if zero, and reverses that order if one. Reverse that local lane order at the inverse dart, as required by the same original untwisted strip. A dash means no shared strip. There is precisely one genuine alternating chord pair, at the named old vertex.
\[
\begin{array}{c|l|l|l|l|c|c}
 &\text{first edges}&\text{word}&\text{second edges}&\text{word}&
 \text{bits}&\text{vertex}\\\hline
 AB&(2,3,4)&GFHEhf&(0,3,4,5,8,12)&gF&00&2\\
 AC&(2,3,4)&GFHEhf&(0,3,4,5,6,7)&EF&00&2\\
 AD&(2,3,4)&GFHEhf&(0,1,2)&GFHEh&0&2\\
 AE&(2,3,4)&GFHEhf&(1,2,3,8,9,10)&GFHEhhf&00&2\\
 BC&(7,8,9)&eFHE&(1,5,6,8,9)&ehf&00&1\\
 BD&(7,8,9)&eFHE&(0,1,2)&GFHEh&-&1\\
 BE&(7,8,9)&eFHE&(1,2,3,8,9,10)&GFHEhhf&00&1\\
 CD&(0,3,4,5,6,7)&EF&(0,1,2)&GFHEh&0&2\\
 CE&(0,3,4,5,6,7)&EF&(0,2,4,8,9,10)&FHfGFHEh&00&5\\
 DE&(0,1,2)&GFHEh&(1,2,3,8,9,10)&GFHEhhf&00&0
\end{array}
\]
Round these circuits in place with chords in the true crossing disks and lanes in the actual strips. Join nonalternating chord endpoints disjointly and alternating endpoints with one transverse intersection. The lanes give no intersections in strip interiors. Thus the two actual original rims meet once and are both essential nonseparating circles, by their algebraic intersection. The words die on their stated sides, as checked in §3, so Dehn's lemma supplies actual meridian disks in the original handlebodies.

The genuine opposite disk neighborhoods are balls with footprints meeting in a single square. Their union is a ball and the old level within it is a once-holed torus; replacing that torus by an equatorial disk attaches only ball caps to the original cut solid tori. Thus all distinct pairs reduce the original level to genus one. The first-homology presentation of each original pair is the stack of the two abelianization maps, by Mayer–Vietoris. Its determinant magnitude is two in \(AC,BD\), one in the other eight distinct unordered cases. After the actual destabilization, first homology of order one gives the usual solid-torus exchange \(S^3\); order two gives the standard genus-one lens \(L(2,1)=\mathbb{R}P^3\), since the other primitive slope coordinate is odd. Equal marked types are actual identity doubles and have first-homology rank two. This accounts for all twenty-five ordered original gluings.

## 3. Replay of literal old darts, lanes and words

~~~js
const w=[..."01203245165364"].map(Number), N=14, D=28, mask=29;
const sw=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inv=x=>[...x].reverse().map(sw).join("");
function red(x){let s=[];for(const c of x){if(s.at(-1)===sw(c))s.pop();else s.push(c);}
  return s.join("");
}
const raw=["","","a","","b","","","c","","d","e","f","g","h"];
const sub=["","","GFHEh","","f","","","e","","FHE","e","f","g","h"];
const targets=[["p","q","P","pQ"],["p","q","q","Q"],["p","P","q",""],["","p","P","q"],["p","QQ","qP","q"]];
const emit=(r,j,sgn)=>sgn?r[j]:inv(r[j]);
const edge=d=>d%2?((d-1)/2+13)%N:d/2;
const rev=d=>(d+(d%2?D-3:3))%D;
const rot=[],out=[];
for(let x=0;x<7;x++){
 const p=w.indexOf(x),q=w.lastIndexOf(x);
 const r=mask>>x&1?[2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
 rot.push(r);r.forEach((d,j)=>out[d]=r[(j+1)%4]);
}
const seen=new Set(), faces=[];
for(let d=0;d<D;d++)if(!seen.has(d)){
 let s=d,r=[];do{seen.add(s);r.push(emit(raw,edge(s),s%2===0));s=out[rev(s)];}while(s!==d);
 faces.push(red(r.join("")));
}
if(faces.join("|")!=="Ce|HDga|hfdc|ABEG|Fb")throw Error("actual cap faces");
const E=i=>[w[i],w[(i+1)%N]];
function read(Q){
  let v=E(Q[0])[0],initial=v,i=Q[0],z="",edges=new Set(),verts=new Set();
  for(let j=0;j<Q.length;j++){
    if(edges.has(i)||verts.has(v))throw Error("not a simple circuit");
    edges.add(i);verts.add(v);
    const e=E(i),k=e.indexOf(v);
    if(k<0)throw Error("incorrect traversal");
    z+=emit(sub,i,k===0);v=e[1-k];
    const R=Q.filter(t=>t!==i&&E(t).includes(v));
    if(R.length!==1)throw Error("actual degree is not two");
    i=R[0];
  }
  if(v!==initial||edges.size!==Q.length||i!==Q[0])throw Error("circuit not closed");
  return red(z);
}
const killed=(w,T)=>!red([...w].map(c=>emit(T,"efgh".indexOf(c.toLowerCase()),c===c.toLowerCase())).join(""));
const ab=z=>[...z].reduce(([x,y],c)=>[x+(c==="p"?1:c==="P"?-1:0),y+(c==="q"?1:c==="Q"?-1:0)],[0,0]);
const det=M=>M.length===0?1:M[0].reduce((v,c,i)=>v+(i%2?-1:1)*c*
  det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0);

const rows=[[[2,3,4],"GFHEhf",[0,3,4,5,8,12],"gF",2,1,"00"],[[2,3,4],"GFHEhf",[0,3,4,5,6,7],"EF",2,2,"00"],[[2,3,4],"GFHEhf",[0,1,2],"GFHEh",2,1,"0"],[[2,3,4],"GFHEhf",[1,2,3,8,9,10],"GFHEhhf",2,1,"00"],[[7,8,9],"eFHE",[1,5,6,8,9],"ehf",1,1,"00"],[[7,8,9],"eFHE",[0,1,2],"GFHEh",1,2,""],[[7,8,9],"eFHE",[1,2,3,8,9,10],"GFHEhhf",1,1,"00"],[[0,3,4,5,6,7],"EF",[0,1,2],"GFHEh",2,1,"0"],[[0,3,4,5,6,7],"EF",[0,2,4,8,9,10],"FHfGFHEh",5,1,"00"],[[0,1,2],"GFHEh",[1,2,3,8,9,10],"GFHEhhf",0,1,"00"]];
let k=0;
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
 const [a,x,b,y,v,h,marks]=rows[k++];
 if(read(a)!==x||read(b)!==y||!killed(x,targets[i])||!killed(y,targets[j]))throw Error("actual circuit word");
 const shared=a.filter(e=>b.includes(e));if(shared.length!==marks.length)throw Error("physical lanes");
 const m=[...marks].reduce((n,s,i)=>n+(+s<<i),0);
 const alt=[];for(const [z,r]of rot.entries()){let F="";
 for(const d of r){const e=edge(d),u=a.includes(e),v=b.includes(e);
 if(u&&v)F+=((m>>shared.indexOf(e)&1)^ (d%2))?"ba":"ab";else if(u)F+="a";else if(v)F+="b";}
 if(F==="abab"||F==="baba")alt.push(z);

 }
 if(alt.length!==1||alt[0]!==v)throw Error("one true hit");
 const M=targets[i].map((s,r)=>[...ab(s),...ab(targets[j][r])]);
 if(Math.abs(det(M))!==h)throw Error("homology");
}
console.log("five actual cap words and all ten original one-hit pairs verified");
~~~
