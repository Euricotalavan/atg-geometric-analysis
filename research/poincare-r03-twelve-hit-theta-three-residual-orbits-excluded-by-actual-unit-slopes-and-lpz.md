# Three residual theta orbits have actual norm-one auxiliary homology-sphere slopes, uniquely SU(2)-cyclic

In the twelve-hit theta–theta chart with no actual original norm-one restoring meridian, use the [four genuine residual marked prefix orbits](poincare-r03-twelve-hit-theta-reduces-to-four-actual-marked-third-filling-orbits.md). The first three are excluded. Each true one-cusp partial restoration has an **actual auxiliary norm-one slope** whose filling has trivial fundamental group. The same genuine torus cannot have any other simply connected filling, by the general marked LPZ slope uniqueness, with the irreducibility and boundary hypotheses verified below. This leaves the fourth orbit only. The argument does not classify the auxiliary closed manifolds as standard \(S^3\).

## 1. Actual norm-one auxiliary caps

In all three rows the actual first slope is \(xy^2\) at \(U\). The other signed bases are \(V:(u,v^{-1}), W:(q,p^{-1}), W':(r,s)\). The [genuine theta attaching presentation](poincare-r03-genus-two-twelve-hit-separating-filling-pairs-have-two-actual-four-cusp-charts.md), §2, gives
\[
 [x,y]=[u,v]=1,\quad xv(xy)(uv)yu=uy(uv)(xy)vx,
 \quad q=uy(uv)(xy)v,\ p=xu^{-1}y^{-1}u^{-1},\ r=uy(uv)y,\ s=ux^{-1}v^{-1}x^{-1}.
\]
The choices for the fourth, **auxiliary** (not original) restoration are:
\[
\begin{array}{c|c|c|c}
\text{orbit}&\text{second}&\text{third}&\text{fourth auxiliary}\\\hline
1&V:(-3,2)&W:(1,1)&W':(1,0)\\
2&W:(-3,1)&W':(-3,2)&V:(-1,1)\\
3&W:(-2,1)&V:(-1,3)&W':(-1,1)
\end{array}
\]
Each auxiliary slope is primitive and has norm \(m^2+n^2+mn=1\) in its actual signed basis. In the full restoration each \(U,V\) primitive meridian reduces its torus group to a cyclic group. Put \(x=X^{-2},y=X\). For actual \(V:(m,n)\) put \(u=Y^{-n},v=Y^{-m}\); \(X,Y\) generate the resulting closed group because these are the genuine quotients of the two torus groups before imposing the other relations.

* **Orbit 1.** Here \(u=Y^{-2},v=Y^3\). The actual \(W'\) relation \(r=1\) is \(Y^{-2}XYX=1\), so \(XYX=Y^2\). The actual \(W\) relation \(qp^{-1}=1\) is
  \(Y^{-2}XYX^{-1}YX Y^{-2}X^2=1\).
  Substitute \(Y^{-2}XY=X^{-1}\) to obtain \(X^{-2}YX Y^{-2}X^2=1\). This gives \(YX=Y^2\), hence \(X=Y\), and \(XYX=Y^2\) then gives \(X=Y=1\).
* **Orbit 2.** Here \(u=Y^{-1},v=Y\), so \(q=1\), \(p=X^{-2}YX^{-1}Y\), \(r=Y^{-1}X^2\) and \(s=r^2\). Thus the true two relations \(q^{-3}p^{-1}=1\) and \(r^{-3}s^2=1\) give \(p=1\) and \(r=1\). The latter says \(Y=X^2\); in \(p^{-1}=Y^{-1}XY^{-1}X^2\) this gives \(X^{-1}=1\). Both generators are trivial.
* **Orbit 3.** Here \(u=Y^{-3},v=Y\). The actual \(W'\) relator \(r^{-1}s\) is conjugate by \(X\) to \(Y^2XY^{-1}X\), giving \(XY^{-1}X=Y^{-2}\), or \(Y^2=X^{-1}YX^{-1}\). The actual \(W\) relator \(q^{-2}p^{-1}\) freely reduces to
  \(Y^{-1}X Y^2 X^{-1}Y^2 X Y^{-1}X^2\).
  Its initial \(X Y^2 X^{-1}\) becomes \(YX^{-2}\); the remaining \(X Y^{-1}X\) becomes \(Y^{-2}\), leaving \(X^{-1}\). Thus \(X=1\) and the other relation gives \(Y=1\).

These calculations only use actual imposed relators; the retained \(b\)-relator cannot change the conclusion. The three resulting actual closed auxiliary manifolds therefore have trivial fundamental group and are integral homology spheres by orientable Poincaré duality.

## 2. Exact LPZ hypotheses, including genuine boundary incompressibility

Let \(Z_j\) be the actual one-torus partial restoration in the corresponding row (only the first three actual fillings made). Its group is noncyclic. The following explicit maps to \(A_5\), on \(\{0,1,2,3,4\}\) with right-to-left composition, verify this prior to the auxiliary cap:
\[
\begin{array}{c|cccc|cc}
 &x&y&u&v&q&p\\\hline
1&1&(12)(34)&(03142)&(03142)&(032)&(032)\\
2&(234)&(234)&1&(02413)&(012)&1\\
3&(234)&(234)&1&(012)&(03)(12)&1
\end{array}
\]
Substituting verifies the two torus commutators and the true \(b\) relation in all cases. Row 1 has \(V:(-3,2)\) satisfied by \(u=v\) of order five and \(W:(1,1)\) by \(q=p\). Row 2 satisfies \(W:(-3,1)\) by the shown \(q,p\); its true \(r=(03142)\), \(s=(02413)=r^{-1}\) give \(r^{-3}s^2=1\). Row 3 satisfies \(W:(-2,1)\) and \(V:(-1,3)\) by the displayed involution \(q\), \(p=u=1\), and \(v\) of order three. In all rows \(xy^2=1\). The first row's \(y,u\), the second's \(x,v\), and the third's \(x,v\) do not commute. Hence each actual \(\pi_1(Z_j)\) has a nonabelian image.

We do not assume \(Z_j\) is hyperbolic, or even irreducible. Use the genuine prime sphere decomposition of a compact orientable three-manifold ([Hatcher, Proposition 1.4 and Theorem 1.5](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=8)). Exactly one prime piece \(Z_j^0\) has the actual remaining torus boundary; all others are closed summands obtained from splitting spheres off this boundary. The same connected sum persists after the auxiliary cap, so van Kampen and triviality of the entire auxiliary group force every closed summand group to be trivial, and also \(\pi_1(Z_j^0(\mu_j))=1\) for the same actual auxiliary meridian. For every slope, the marked filled group of \(Z_j\) is likewise that of the torus prime piece, since the other factors already have trivial groups. The boundary-bearing orientable prime piece is irreducible (the sole nonirreducible orientable prime is closed \(S^2\times S^1\)). Its group is still noncyclic, so its torus is incompressible: compression of the sole torus in an irreducible manifold would give a sphere bounding the interior ball and exhibit a solid torus. This argument neither discards a possibly unrecognized simply connected summand as a manifold nor invokes the Poincaré theorem; it only removes its trivial group factor.

Apply the [actual LPZ uniqueness theorem](poincare-r03-su2-cyclic-homology-sphere-knot-exterior-has-unique-su2-cyclic-homology-sphere-slope.md) to this genuine one-torus piece and its actual auxiliary norm-one cap. The attached core realizes the genuine knot exterior via its product collar. Its ambient auxiliary filling is an integral homology sphere with only the trivial \(\mathrm{SU}(2)\) representation because its group is trivial. The theorem therefore makes the auxiliary slope the only slope that can have trivial group, also for the original partial \(Z_j\) by the preceding free-product comparison. Since in these three orbits the genuinely specified original fourth slope was nonunit, it is different. Each of the three orbits is excluded in the asserted nonunit chart.

The following small replay checks the actual peripheral products and the noncommutativity witnesses in §2. The exact auxiliary triviality substitutions are given directly in §1.

```javascript

const e=[0,1,2,3,4],m=(p,q)=>q.map(j=>p[j]),iv=x=>x.map((_,j)=>x.indexOf(j)),prod=(...a)=>a.reduce(m,e);
const pw=(a,k)=>k<0?pw(iv(a),-k):Array.from({length:k},()=>a).reduce(m,e);
const eq=(a,b)=>a.every((x,j)=>x===b[j]);
const data=[
 [[0,1,2,3,4],[0,2,1,4,3],[3,4,0,1,2],[3,4,0,1,2],{V:[-3,2],W:[1,1]}],
 [[0,1,3,4,2],[0,1,3,4,2],[0,1,2,3,4],[2,3,4,0,1],{W:[-3,1],Wp:[-3,2]}],
 [[0,1,3,4,2],[0,1,3,4,2],[0,1,2,3,4],[1,2,0,3,4],{W:[-2,1],V:[-1,3]}]];
for(const [x,y,u,v,J] of data){
 if(!eq(m(x,y),m(y,x))||!eq(m(u,v),m(v,u))||
 !eq(prod(x,v,x,y,u,v,y,u),prod(u,y,u,v,x,y,v,x)))throw "real theta relation";
 if(![x,y].some(k=>[u,v].some(l=>!eq(m(k,l),m(l,k)))))throw "not noncyclic";
 const q=prod(u,y,u,v,x,y,v),p=prod(x,iv(u),iv(y),iv(u)),r=prod(u,y,u,v,y),s=prod(u,iv(x),iv(v),iv(x));
 const G={U:[x,y],V:[u,iv(v)],W:[q,iv(p)],Wp:[r,s]};
 for(const [k,[a,b]] of Object.entries({U:[1,2],...J}))
  if(!eq(prod(pw(G[k][0],a),pw(G[k][1],b)),e))throw "missing actual meridian";
}
console.log("All three actual partial groups have noncyclic images.");

```
