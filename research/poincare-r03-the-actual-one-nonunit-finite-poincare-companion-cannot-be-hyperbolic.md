# The actual one-nonunit finite Poincaré companion cannot be hyperbolic

## 1. The true half-integral filling has only three numerator candidates

Retain exactly the actual one-nonunit compressible exceptional odd cap, with original the known Poincaré sphere, from the [physical marked cable transfer](poincare-r03-an-actual-compressible-odd-cap-inserts-a-marked-cable-block-and-its-two-nonunit-finite-branch-is-a-regular-poincare-fibre.md). In its genuine companion exterior \(X\), the two retained fillings are the true meridian giving the actual Poincaré sphere and the actual inner slope of magnitude \(p/h\) giving \(L(p,\pm1)\) unoriented, where \(h>1\) is the nonunit arm order. Suppose this very \(X\) is hyperbolic. The [actual one-nonunit companion classification](poincare-r03-a-genuine-one-nonunit-compressible-finite-cap-has-no-toroidal-companion-and-only-two-seifert-winding-marks.md) gives \(h=2\). The [signed physical linking congruence](poincare-r03-the-actual-exceptional-opposite-lid-order-and-charge-obey-a-signed-linking-congruence.md) for the **outer actual** restoring core, used only in absolute form with \(N=h=2\), gives \(p\mid7\) or \(p\mid9\). Thus \(p=3,7,9\). No sign of the inner lens is taken from that outer orientation argument.

Orient the whole companion comparison so the genuine inner slope is \(+p/2\) in the meridian/preferred-longitude coordinates of the actual companion \(J\subset Y\). Hence \(D=d(Y)\) is \(+2\) or \(-2\) in this orientation, and the true lens target is either \(L_p^+=S^3_{+p}(U)\) or its reverse. Use [the IHS L-space form of Ni–Wu, Proposition 3.3, physical p. 12](https://arxiv.org/pdf/2606.27485#page=12):
\[
 d(Y_{p/2}(J),i)=D+d(L(p,2),i)-2V_{j(i)},\qquad
 j(i)=\min\!\left(\left\lfloor i/2\right\rfloor,\left\lfloor(p+1-i)/2\right\rfloor\right),\quad 0\le i<p.
\]
The second floor uses \(H_{\lfloor (i-p)/2\rfloor}=V_{-\lfloor(i-p)/2\rfloor}\), and the minimum selects the larger exponent by monotonicity. The primary normalization compares surgery on the actual local unknot \(Y\#L(p,2)\); the target lens sign is a separate \(\eta=\pm1\). The row labels are affine \(\mathrm{Spin}^c\) labels. Allow **all** affine permutations \(i\mapsto wi+b\bmod p\), \(\gcd(w,p)=1\), whether or not they take the unique spin origin to the correct origin. Thus no choice of origin can cause an actual candidate to be discarded. Use only the actual necessary \(V_j\in\mathbb Z_{\ge0}\) and \(V_j-V_{j+1}\in\{0,1\}\) on the constrained consecutive indices.

The exact arithmetic table below has all surviving rows, where a displayed pair denotes \((w,b)\):
\[
\begin{array}{c|c|c|c|c}
p&D&\eta&(w,b)&(V_0,V_1,\ldots)\ \text{on constrained indices}\\\hline
3&2&-1&(1,1),(2,2)&(1,1)\\
7&2&+1&(2,6),(5,1)&(1,1,0)\\
9&\multicolumn{4}{c}{\text{none}}.
\end{array}
\]
For verification [Ozsváth–Szabó Proposition 4.8, physical p. 25](https://arxiv.org/pdf/math/0110170#page=25) gives \(8p\,d(L_p^+,i)=2((2i-p)^2-p)\), and
\[
 8p\,d(L(p,2),i)=(2i-p-1)^2-2p-2p(-1)^i .
\]
Indeed the remainder lens is \(L(2,1)\) with the two values \(1/4,-1/4\), in that order, and the recurrence subtracts its correction term in the positive-lens convention. These are the same integer-scaled values checked by the standalone exact replay in §3.

## 2. The two correction rows still contradict the actual hyperbolic lens filling

The case \(p=9\) has no correction row. In the \(p=3\) case the actual filling \(+3/2\) has two distinct source indices \(k=-2,1\) in the same genuine row \(k\bmod3\) of the positive rational cone, with respective filtration indices \(-1,0\). Since \(V_0=V_1=1\), both \(v\) and \(h\) exponents at each source are strictly positive, using \(V_{-1}\ge V_1\) and \(H_s=V_{-s}\). Each source tower bottom is therefore killed by both outgoing maps and by \(U\); the two vectors have independent actual source coordinates. The pure tower sum map is onto in this positive cone (solve each row in both directions, with finite support by the growing tail exponents); the full homology-map kernel is the filled \(HF^+\). Thus these two elements give an actual \(U\)-annihilator of dimension at least two in that one row, impossible for a lens row's single tower. In particular the contradiction does not rely on cancelling any differential between the two entries or on an assumed genus bound.

In the \(p=7\) case \(V_0=V_1=1\) and \(V_s=0\) for \(s\ge2\). The true \(+7/2\) filled source has a single tower in every row. Those row kernels surject onto the finite direct sums of the true reduced sources \(A^+_{\lfloor k/2\rfloor}{}^{\rm red}\): lift a reduced tuple and then correct its output by the surjective pure tower map. The single tower is \(U\)-divisible and the target is \(U\)-nilpotent, so all reduced \(A_s^+\) vanish. The usual finite corner \(C\{i<0,j\ge s\}\) therefore has homology of dimension \(V_s\), the kernel of the vertical tower map; the actual top genus corner is nonzero and lies at \(s=g-1\), by [Ni's genus detection, Theorem 3.1 and Proposition 5.2](https://www.its.caltech.edu/~yini/Published/LinkNorm.pdf#page=6) and the [finite-slice argument](poincare-r03-the-actual-order-three-finite-restoring-knot-has-a-signed-alexander-and-top-genus-register.md#1-absolute-source-parity-and-the-actual-finite-corner). This gives \(g=2\) for this actual \(J\). It also has a positive **integer** L-space slope: for \(+3\), choose the middle source indices \(-1,0,1\). Every positive tail starts at an index \(\ge2\) with vanishing \(V\), and every negative tail at an index \(\le-2\) with vanishing \(H\). The pure cone has onto output map and the kernel in each row is one freely chosen central tower, with all other entries determined by the tail identity maps and annihilated eventually. Thus \(+3\) is an L-space filling, without an assumption about a general interval of slopes.

The actual positively oriented source has \(D=2\). [Reinoso Theorem A, physical p. 1](https://arxiv.org/pdf/2306.00836#page=1) now identifies the actual \(J\) as the order-three exceptional fibre in this oriented Poincaré sphere, since it is genus two with a positive L-space filling and its genuine hyperbolic exterior is irreducible. Its exterior would then be Seifert, not hyperbolic. This excludes all true hyperbolic companion cases in the supplied branch. Together with the already established toroidal exclusion and Seifert alternatives, the necessary finite one-nonunit Poincaré marks are precisely \((p,h,c)=(7,2,3),(5,4,5)\), retaining their essential actual Seifert identification; this is not an existence result or an arbitrary original theorem.

## 3. Standalone exact integer replay

The result lists \((D,\eta,w,b,\text{constrained }V\text{ array})\) for each \(p\). All inputs and intermediate integers are small, and no rounded correction terms are used.

~~~js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const got={};
for(const p of [3,7,9]){
  const lens1=i=>2*((2*i-p)**2-p);
  const lens2=i=>(2*i-p-1)**2-2*p-(i%2?-2*p:2*p);
  const out=[];
  for(const D of [2,-2])for(const eps of [1,-1])
  for(let w=1;w<p;w++)if(gcd(w,p)===1)for(let b=0;b<p;b++){
    const V=new Map();
    let ok=true;
    for(let i=0;i<p;i++){
      const j=Math.min(Math.floor(i/2),Math.floor((p+1-i)/2));
      const n=D*8*p+lens2(i)-eps*lens1((w*i+b)%p);
      if(n<0||n%(16*p)!==0||(V.has(j)&&V.get(j)!==n/(16*p))){
        ok=false;break;
      }
      V.set(j,n/(16*p));
    }
    const v=[...V].sort(([i],[j])=>i-j).map(([,x])=>x);
    if(ok&&!v.some((x,i)=>i>0&&(v[i-1]-x<0||v[i-1]-x>1)))
      out.push([D,eps,w,b,v]);
  }
  got[p]=out;
}
const want={
  3:[[2,-1,1,1,[1,1]],[2,-1,2,2,[1,1]]],
  7:[[2,1,2,6,[1,1,0]],[2,1,5,1,[1,1,0]]],
  9:[]
};
if(JSON.stringify(got)!==JSON.stringify(want))throw Error("half-integral correction register");
return got;
~~~
