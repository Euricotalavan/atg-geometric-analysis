# Each surviving native order-three boundary kernel has exactly the binary relative quotient

In the actual native \(P(3,2)\) let \(G=\pi_1(P)\) and \(K=\pi_1(\partial P)\) with its genuine injected marking. For any of the surviving eight native binary epimorphism classes \(\rho:G\to 2I\) of old restoring-core order \(6\) or \(10\), the genuine relative quotient is exactly
\[
                        G/\langle\!\langle\ker(\rho|_K)\rangle\!\rangle_G\;\cong\; 2I
\]
through \(\rho\). Thus any representation to any group annihilating the **whole** marked boundary kernel already factors through this very binary quotient. This designates a limitation on whole-boundary-kernel comparison, not a limitation on testing the actual two cap meridians. A true cap can have a substantially larger original group even when it annihilates those two relations in its binary representation.

## 1. The actual group and the full horizontal image

Use the [actual exceptional book marking and genuine horizontal double cover](poincare-r03-the-actual-exceptional-pants-book-intrinsically-fixes-its-old-interface-and-a-three-cuff-pants-system.md#1-the-actual-square-bindings-and-the-peripheral-tree):
\[
 G=\langle u,t,z\mid u^2 t^{-2}=z^3\rangle,\qquad
 F_0=\langle u,t\rangle,\qquad
 H_0=\ker(F_0\to C_2,\ u,t\mapsto1).
\]
Here \(H_0\le K\) is the actual horizontal surface group. Write \(x=ut^{-1}, t=s_0,z=xy\) in the same real native triple. Then \(H_0=\langle x,t^2,t^{-1}xt\rangle\) by actual orientation-cover Schreier rewriting with the two representatives \(1,t^{-1}\). In particular \(t\) genuinely normalizes the full \(H_0\) in \(G\) and \(t^2\in H_0\). The actual peripheral comparison gives \(B=zt\in K\), and \(z^3=u^2t^{-2}\in H_0\).

For every native binary row of core order 6 or 10, the full image \(\rho(H_0)\) is \(2I\). The replay below checks precisely the three genuine generators above, covering all eight classes of the [true native parent roster](poincare-r03-the-actual-native-order-three-parent-has-an-exact-odd-binary-epimorphism-roster.md). It does not substitute a cyclic slope subgroup or a single sector for the actual horizontal boundary.

## 2. The genuine whole-boundary quotient

Let \(\mathcal Q=G/\langle\!\langle\ker(\rho|_K)\rangle\!\rangle\). The image of the actual \(K\) inside \(\mathcal Q\) is an embedded copy of \(2I\): it is a quotient of \(K/\ker(\rho|_K)=2I\), and the induced map \(\mathcal Q\to2I\) on this image is still onto. Identify that copy with the target. Write \(T_0=\rho(t)\) and \(Z_0=\rho(z)\) as elements of this copy, and denote the images of the actual \(t,z\) in \(\mathcal Q\) by \(\bar t,\bar z\). Normalization of the genuine \(H_0\) implies \(\bar t\) acts on its entire image by the same conjugation as \(T_0\): this is checked on each \(h\in H_0\) via the equal images of \(tht^{-1}\in H_0\). Thus \(d=\bar t T_0^{-1}\) centralizes the entire embedded copy. Since \(t^2\in H_0\), one has \(\bar t^2=T_0^2\) and hence \(d^2=1\). Since the actual \(zt=B\) is in \(K\), one has
\[
                  \bar z\,\bar t=Z_0T_0,\qquad \bar z=Z_0d^{-1}.
\]
Now \(\bar z^3=Z_0^3\) by the actual \(z^3\in K\), so \(d^3=1\). The two coprime exponents give \(d=1\); both \(\bar t,\bar z\) are in the binary copy. The remaining generator \(\bar u=\bar x\bar t\) lies in the same copy, proving \(\mathcal Q=2I\). This only concerns the quotient by the **whole** kernel, which is not asserted to follow from two genuine meridian relations. In fact the explicit large images from the same blocks use individual cap relations, not this stronger kernel requirement.

~~~js
const ks=a=>a.join("");
const md=n=>(n%5+5)%5;
const spin={
 G:[], I:[1,0,0,1],
 mul:([a,b,c,d],[e,f,g,h])=>[md(a*e+b*g),md(a*f+b*h),md(c*e+d*g),md(c*f+d*h)],
 inv:([a,b,c,d])=>[d,md(-b),md(-c),a],
};
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)
 if(md(a*d-b*c)===1)spin.G.push([a,b,c,d]);


const G=spin.G,I=spin.I, N=[4,0,0,4];
const idx=new Map(G.map((g,i)=>[ks(g),i])),at=g=>idx.get(ks(g)),id=at(I),nin=at(N);
const table=G.map(g=>G.map(h=>at(spin.mul(g,h)))),inv=G.map(g=>at(spin.inv(g)));
const invs=G.map((g,i)=>i).filter(i=>table[i][i]===nin);
const ord=i=>{let h=id;for(let k=1;k<=120;k++){h=table[h][i];if(h===id)return k;}};
const gens=(x,y,s)=>{const q=[id],w=new Set(q);for(let j=0;j<q.length;j++)for(const z of [x,y,s]){const a=table[q[j]][z];if(!w.has(a)){w.add(a);q.push(a)}}return q.length===120;};

const rep=new Map();
for(const t of invs)for(let x=0;x<120;x++) {
 if(table[table[t][x]][inv[t]]!==inv[x])continue;
 for(let y=0;y<120;y++){
  if(table[table[t][y]][inv[t]]!==inv[y])continue;
  const b=table[table[table[table[y][x]][y]][x]][y];
  for(let s=0;s<120;s++){
   if(table[table[s][x]][inv[s]]!==b)continue;
   if(table[table[t][s]][inv[t]]!==table[s][x]||!gens(x,y,s))continue;
   const cs=(g,x)=>table[table[g][x]][inv[g]];
   const canon=G.map((_,g)=>[x,y,s].map(h=>ks(G[cs(g,h)])).join("/")).sort()[0];
   if(!rep.has(canon))rep.set(canon,{x,y,s,t,k:ord(x)});
  }
 }
}
const gt=(...v)=>v.reduce((x,y)=>table[x][y],id);
const cs=(g,x)=>gt(g,x,inv[g]);
const subgroup=gs=>{const q=[id],w=new Set(q);for(let j=0;j<q.length;j++)for(const g of gs){const u=gt(q[j],g);if(!w.has(u)){w.add(u);q.push(u)}}return w;};
const rd=["x","xyyxy","xyXY"];
function rPath(g,w,x,y){const cols=[];
 for(const j of w){const typ=j.toLowerCase()==="x"?0:1, h=typ===0?x:y;
 if(j===j.toLowerCase()){cols.push([2*g+typ,1]);g=gt(g,h);}
 else {g=gt(g,inv[h]);cols.push([2*g+typ,-1]);}
 }return [g,cols];
}
function matrix(x,y){
 const tree=Array.from({length:120},()=>[]), par=Array.from({length:120},(_,j)=>j), non=[];
 const root=j=>par[j]===j?j:par[j]=root(par[j]);
 for(let g=0;g<120;g++)for(let k=0;k<3;k++){
  const [h,cols]=rPath(g,rd[k],x,y),e={g,h,cols};
  if(root(g)===root(h))non.push(e);
  else {par[root(g)]=root(h);tree[g].push([h,cols]);tree[h].push([g,cols.map(([j,v])=>[j,-v])]);}
 }
 function seek(g,h,seen=new Set()){if(g===h)return [];seen.add(g);
  for(const [i,cols] of tree[g])if(!seen.has(i)){const z=seek(i,h,seen);if(z)return [...cols,...z];}
 }
 return non.map(({g,h,cols})=>{const v=Array(240).fill(0);for(const [i,d] of [...cols,...seek(h,g)])v[i]+=d;return v;});
}
function rank(mat,p){const F=new Map(), mod=x=>(x%p+p)%p;for(const v0 of mat){
 const v=v0.map(mod);for(let j=0;j<v.length;j++){
  if(v[j]===0)continue;
  if(F.has(j)){const r=F.get(j),s=v[j];for(let i=j;i<v.length;i++)v[i]=mod(v[i]-s*r[i]);}
  else {const h=Array.from({length:p-1},(_,i)=>i+1).find(h=>mod(v[j]*h)===1);
   for(let i=j;i<v.length;i++)v[i]=mod(v[i]*h);F.set(j,v);break;}
 }
}return F.size;}



const reached=[];
for(const [canon,{x,s,k}] of rep)if(k===6||k===10){
 const q=subgroup([x,gt(s,s),cs(inv[s],x)]);
 if(q.size!==120)throw Error("horizontal mark");
 reached.push([k,canon,q.size]);
}
if(reached.length!==8||reached.filter(([k])=>k===6).length!==4)throw Error("roster");
console.log(reached.sort((a,b)=>a[0]-b[0]||a[1].localeCompare(b[1])));

~~~
