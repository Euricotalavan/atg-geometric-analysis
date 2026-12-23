# Five actual marked ribbon representatives at sixteen intersections of opposite separating meridians

Let a genus-two Heegaard surface supply two actual opposite separating meridian rims \(a,b\) that fill and meet minimally in exactly sixteen points. Cap the two halves of either separating disk in the real four-core drill construction; all four signed port bases below are on these actual tori. Up to the explicit ribbon re-markings below, there are five representatives. This classifies the indicated physical diagrams, not unmarked exterior homeomorphism types or arbitrary original restorations.

## 1. True strip profiles and phase orbits

The [even-strip theorem](poincare-r03-genus-two-separating-filling-pairs-have-even-strips-and-an-exact-phase-test.md) gives eight actual proper arcs in each half of the \(a\)-cut. There are two or three distinct parallel classes and all multiplicities are even. Up to rotating the consecutive first bank blocks, the only profiles are \(L=(2,6)\), \(J=(4,4)\), and \(T=(2,2,4)\). Use endpoints \(0,\ldots,15\) in the own order of each once-holed torus. If a first bank is the interval of indices \([s,s+w-1]\), its opposite bank is \([8+s,8+s+w-1]\); the genuine strips pair \(s+j\) with \(8+s+w-1-j\). The gluing phase across the actual old \(a\) is \(i\mapsto\rho-i\), with \(\rho\) even for a connected \(b\).

For profiles \(A,B\) write \(P_A,P_B\) for these literal pairings. With the common \(U\)-labels the two true transitions are \(P_A(i)\) and \(\rho-P_B(\rho-i)\) modulo sixteen. The connectedness and re-marking computation gives:
\[
\begin{array}{c|c|c}
(A,B)&\text{connected even phases}&\text{representatives}\\\hline
L,L&0,2,4,6,8,10,12,14&0,\ 4\\
L,J&\varnothing&-\\
L,T&0,4,8,12&0\\
J,J&0,2,4,6,8,10,12,14&0\\
J,T&\varnothing&-\\
T,T&2,4,10,12&2
\end{array}
\]
Here \(U,V\) can first be exchanged, so only unordered profile pairs are listed. For \(L,J,T\) respectively, the rotations \(i\mapsto i+c\) preserving the individual half pairing have offsets \(\{0,8\},\{0,4,8,12\},\{0,8\}\). The order-reversing maps \(i\mapsto c-i\) preserving those pairings have offsets \(\{1,9\},\{3,7,11,15\},\{3,11\}\). Rotate both halves by independently allowed offsets \(c,d\) to send \(\rho\) to \(\rho+c+d\); reflect both to send \(\rho\) to \(c+d-\rho\). These are actual maps of the paired strip edges and each complementary disk, extending by the disk parametrizations and the real product collars over the retained compressionbodies. The displayed representatives are the orbits under these comparisons once the canonical profiles are used. This need not assert that no other physical equivalences, for example after also exchanging the two cut types, are possible.

The computations in the two ordinary torus halves use only the literal alternating endpoint cycle. Each connected representative really separates: color alternating boundary intervals of either half, propagate the color across each complementary disk using the actual face walks below (the walks preserve interval parity), and match the colors under the gluing, reversing one half's names as necessary. The two color sets give opposite sides along the one connected curve. This produces the physical splitting into opposite punctured tori rather than just an abstract connected arc graph.

## 2. Marked attaching word and actual port bases

For an \(L\) or \(J\) half, orient its first strip as \(x\) and final strip as \(y\) on the capped \(U\) torus, using its first bank directed to its opposite bank, and \(u,v\) in the \(V\) half. For a \(T\) half the middle strip is \(xy\), respectively \(uv\), by the same physical triangular disk with three nonparallel representative sides as in the [twelve-hit chart](poincare-r03-genus-two-twelve-hit-separating-filling-pairs-have-two-actual-four-cusp-charts.md), §2. Additional parallelism disks do not change that relation. The two old torus commutators are \([x,y]=[u,v]=1\). The actual visited \(b\)-rim, oriented from label zero across \(U\), gives the following additional relation in their free product:
\[
\begin{array}{c|l}
LL,\ 0&x(vy)^3u=u(yv)^3x\\
LL,\ 4&xv^{-1}y^{-1}uy^{-1}v^{-1}yv=vyv^{-1}y^{-1}uy^{-1}v^{-1}x\\
JJ,\ 0&(xv)^2(yu)^2=(uy)^2(vx)^2\\
LT,\ 0&xvy(uv)yvyu=uyvy(uv)yvx\\
TT,\ 2&xu^{-1}(xy)vyvy(uv)=(uv)yvyv(xy)u^{-1}x .
\end{array}
\]
Indeed for each even/odd consecutive visit choose the appropriate real \(U,V\) bank; a return from the second bank reverses the signed class. These are the complete actual first and inverse-second halves of the real attaching word, so the small opposite compressionbody contributes precisely this additional two-handle relation.

For simultaneous actual peripheral marks, let \(I_j\) be the genuine old \(a\)-interval from \(j\) to \(j+1\) in common labels. In either half each complementary face walks by \(j\mapsto P(j+1)\) in its own labels. Across \(I_j\), glue the physical \(U\) face at \(j\) to the physical \(V\) face at \(\rho-j-1\). Even intervals lie on \(W\), odd on \(W'\). In the dual face graphs, the degree-two vertices are exactly the intervening actual parallelism disks. The maximal paths between the other vertices give the following genuine parallel strip classes, written as their sets of interval indices:
\[
\begin{array}{c|l|l}
 &W&W'\\\hline
LL,\ 0&\{0,8\};\{2,4,6,10,12,14\}&\{1,3,5,9,11,13\};\{7,15\}\\
LL,\ 4&\{0,2,6,8,10,14\};\{4,12\}&\{1,3,5,9,11,13\};\{7,15\}\\
JJ,\ 0&\{0,2,8,10\};\{4,6,12,14\}&\{1,3,9,11\};\{5,7,13,15\}\\
LT,\ 0&\{0,8\};\{2,6,10,14\};\{4,12\}&\{1,3,5,9,11,13\};\{7,15\}\\
TT,\ 2&\{0,8\};\{2,10\};\{4,6,12,14\}&\{1,9\};\{3,5,11,13\};\{7,15\}.
\end{array}
\]
Consequently one may use the actual oriented closures of the following two intervals on each capped \(W\) or \(W'\) torus, denoting an orientation reversal by minus:
\[
\begin{array}{c|cc}
 &(q,p)&(r,s)\\\hline
LL,\ 0&(-I_0,I_2)&(I_1,-I_7)\\
LL,\ 4&(I_0,I_4)&(I_1,I_7)\\
JJ,\ 0&(-I_0,I_4)&(I_1,I_5)\\
LT,\ 0&(I_0,I_2)&(I_1,I_7)\\
TT,\ 2&(I_0,I_2)&(I_1,I_3).
\end{array}
\]
They use two distinct essential strip types on the indicated once-holed torus and hence give its full capped geometric basis. For an actual group word in the same \(b\)-cap base stem, use \(I_j=p_jp_{j+1}^{-1}\), where \(p_j\) is the prefix of the true cyclic \(b\)-walk to endpoint \(j\) starting at 0, with both ends closed by the real \(a\)-cap stems. An inverse suffix is equal only by the actual \(b\)-relation. This is the [existing physical cap-basing construction](poincare-r03-genus-two-eight-hit-exterior-has-one-marked-four-cusp-presentation.md), §2. It supplies simultaneous words for all four markings with no unrelated peripheral conjugators.

The \(LL,0\) row is exactly the previously closed [phase-zero equal-two-strip all-winding family](poincare-r03-actual-equal-two-strip-all-winding-branch-recognizes-every-simply-connected-original-filling.md) at \(m=3\). This quotation places only that known representative in the catalogue; no closing claim about the other four is implicit.

Small exact endpoint replay (phase components, actual visited attaching word, and suppressed true-face strip classes):

```javascript

const r=(x)=>(x+160)%16,P=A=>{const q=[];let s=0;for(const w of A){for(let i=0;i<w;i++){const a=s+i,b=8+s+w-1-i;q[a]=b;q[b]=a;}s+=w;}return q;};
const A=[[2,6],[4,4],[2,2,4]], F=A.map(P), dirs=F.map(p=>[1,-1].map(e=>p.map((_,i)=>i).filter(s=>p.every((v,j)=>p[r(s+e*j)]===r(s+e*v)))));
function walk(a,b,rho){const q=F[a],p=F[b],S=new Set(),W=[];let i=0;while(!S.has(i)){S.add(i);W.push(i);i=q[i];S.add(i);W.push(i);i=r(rho-p[r(rho-i)]);}return W;}
function faces(P){const S=new Set(),F=[];for(let j=0;j<16;j++)if(!S.has(j)){let x=j,V=[];while(!S.has(x)){S.add(x);V.push(x);x=P[r(x+1)];}F.push(V);}return F;}
const all=[];for(let a=0;a<3;a++)for(let b=a;b<3;b++){
const p=Array.from({length:8},(_,i)=>2*i).filter(rho=>walk(a,b,rho).length===16),seen=new Set(),orb=[];
for(let rho of p)if(!seen.has(rho)){const Q=[rho];seen.add(rho);for(let x of Q)for(let e=0;e<2;e++)for(let f of dirs[a][e])for(let g of dirs[b][e]){
let h=r(f+g+(e?-x:x));if(!p.includes(h))throw "phase";
if(!seen.has(h)){seen.add(h);Q.push(h);}}orb.push(Q);}
all.push([a,b,p,orb]);}
const rep=[[0,0,0],[0,0,4],[1,1,0],[0,2,0],[2,2,2]];
const out=rep.map(([a,b,h])=>{
const D=[faces(F[a]),faces(F[b])],W=walk(a,b,h),lookup=(d,i)=>D[d].findIndex(x=>x.includes(i));
const E=[[],[]];for(let i=0;i<16;i++)E[i%2].push([2*lookup(0,i),2*lookup(1,r(h-i-1))+1,i]);
const classes=E.map(q=>{const h={};for(let [i,j,k] of q){(h[i]??=[]).push([j,k]);(h[j]??=[]).push([i,k]);}
const C=[],V=new Set();for(let j of Object.keys(h).map(Number).filter(i=>h[i].length!==2))for(let [t,r] of h[j])if(!V.has(r)){const a=[r];V.add(r);while(h[t].length===2){const [u,k]=h[t].find(a=>!V.has(a[1]));t=u;a.push(k);V.add(k);}C.push(a.sort((a,b)=>a-b));}return C.sort((a,b)=>a[0]-b[0]);});
const words=W.map((j,i)=>{let p=i%2,S=A[p?b:a],v=p?r(h-j):j,m=v%8,k=0;for(;m>=S[k];k++)m-=S[k];return (p?(S.length===2?["u","v"]:["u","uv","v"]):(S.length===2?["x","y"]:["x","xy","y"]))[k]+(v>=8?"^-1":"");});
return {a,b,h,W,words,classes};});
console.log(JSON.stringify({all,out}));

```
