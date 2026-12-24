# Sixteen actual order-five alternating opposite marks have finite projective witnesses

Keep the actual quotient \(G_0=(C_5*B)/\langle\!\langle x b x^2 d\rangle\!\rangle\) of the [order-five four-sector residue](poincare-r03-a-noncyclic-opposite-cap-leaves-only-the-actual-order-five-primitive-lens-bank.md). Supply an epimorphism of the **actual opposite bank** \(B\to A_5\). Its ordered images of the genuine sectors \(b,d\) are a generating pair, with 19 simultaneous \(S_5\) conjugacy classes. For 16 of those 19 rows there is a nontrivial finite projective witness for the same directed sector word, not a change of the supplied opposite marking. The three other rows are identified exactly below and are not eliminated by this test.

## 1. A finite field matrix construction using the prescribed pair

Let \(U^2-U-1=0\) and let \(X=\operatorname{diag}(\xi,\xi^{-1})\) with \(\xi+\xi^{-1}=U\) over an algebraic closure of a finite field of characteristic \(\ell\ne5\). The relation gives \(\xi^5=-1\), and \(U=\pm2\) is impossible in these characteristics; thus \(X\) has exact projective order five. For the specified opposite pair choose binary matrices \(B,D\) in an actual projective \(A_5\) copy, with traces \(\alpha=\operatorname{tr}B,\ \delta=\operatorname{tr}D,\ e=\operatorname{tr}(BD)\). For \(\eta=\pm1\), set \(s=\alpha+\eta\delta/U\), and construct \(B'\) of determinant one with traces \(\operatorname{tr}B'=\alpha\), \(\operatorname{tr}(XB')=s\), namely
\[
 h=\frac{s-\xi^{-1}\alpha}{\xi-\xi^{-1}},\qquad
 B'=\begin{pmatrix}h&1\\ h(\alpha-h)-1&\alpha-h\end{pmatrix}.
\]
Set \(T=XB'X^2\), \(D'=\eta T^{-1}\). Cayley–Hamilton gives \(X^3=U X-U I\) and \(\operatorname{tr}T=U(s-\alpha)=\eta\delta\), as well as
\[
                 \operatorname{tr}(B'T)=U(s^2-1)-\alpha s .
\]
The trace of \(B'D'\) equals \(e\) precisely when \(\operatorname{tr}(B'T)=\eta(\alpha\delta-e)\). After \(1/U=U-1\) is substituted, the condition is
\[
             \Phi=(U-1)(\alpha^2+\delta^2)
                   +\eta(2-U)\alpha\delta+\eta e-U=0.
\]
The word then fuses with its true signs since \(XB'X^2D'=\eta I\).

Here equal ordered trace triples do give simultaneous conjugacy of the two lifts over the algebraic closure, including characteristics two and three. The prescribed pair is irreducible because its projective image is \(A_5\), which cannot lie in the solvable group preserving a line. If \(B\) has distinct eigenvalues, diagonalize both first matrices with the same order of eigenvalues. The two traces of the second matrix and its product with the first fix its diagonal entries. Its off-diagonal entries have a fixed nonzero product by determinant one and irreducibility, so a diagonal conjugator matches them. In the repeated-eigenvalue case write \(B\) in a nonscalar upper Jordan form with eigenvalue \(\rho\) and off-diagonal entry one. Its triple fixes \(D_{21}=e-\rho\delta\ne0\), and \(B'\) cannot be scalar because that would give \(e-\rho\delta=0\). Place \(B'\) in the same Jordan form; a unipotent matrix in the centralizer adjusts the upper left entry of the other second matrix arbitrarily by multiples of the fixed nonzero lower left entry. Its trace and determinant now fix the other entries. A scalar change of either conjugator makes its determinant one over the algebraic closure. This proof has no division by two or three. The conjugate prescribed representation on \(B\) and the same \(X\) therefore give the claimed homomorphism, with all matrix entries in a finite extension of the finite prime field. Its image is nontrivial already on \(x\).

## 2. Exact 19-row computation and reductions

Use permutations of \(\{0,1,2,3,4\}\), written by their image lists, with rightmost-first composition. The chosen \(A_5\) generators \(A_0=10324\) and \(C_0=21430\) have orders two and three, and their product has order five; they generate \(A_5\) by the spherical \((2,3,5)\) triangle presentation. Over \(\mathbb Z[L]/(L^4-L^3+L^2-L+1)\) set \(u=L+L^{-1}\) and use
\[
       A=\begin{pmatrix}0&-1\\1&0\end{pmatrix},
       \qquad C=\begin{pmatrix}0&L\\-L^{-1}&1\end{pmatrix}.
\]
They satisfy \(A^2=C^3=(AC)^5=-I\) and \(\operatorname{tr}(AC)=u\). For either scalar \(u^2-u-1=0\) in characteristic \(\ell\ne5\), choose \(L+L^{-1}=u\). In particular \(AC\) has exact projective order five, so the genuine triangle homomorphism \(A_5\to\mathrm{PSL}_2(\overline{\mathbb F}_\ell)\) is injective by simplicity. The word enumeration below provides lifts of each specified pair in this same abstract marked \(A_5\), even if a different access word would alter a central sign.

For each lexicographic simultaneous-conjugacy representative the columns below are the exact norms of \(\Phi\) in the order \((U=u,\eta=+1),(u,-1),(1-u,+1),(1-u,-1)\). All trace expressions lie in \(\mathbb Z[u]\), where \(N(a+c u)=a^2+ac-c^2\). A prime \(\ell\ne5\) dividing a nonunit norm makes \(\Phi=0\) for a root of the reduced quadratic; this follows by the norm as a product at those roots, or the determinant of multiplication by the element. A zero norm here is the zero element and permits any reduction with \(\ell\ne5\). Thus the displayed numeric certificates plus the matrices of §1 construct the finite images directly; they are not just real-trace or order heuristics.

```text
b      d        norms              witness
01342  12034     11  -1   1  -1    yes
01342  12340     -1  -9 -11   1    yes
01342  12403      0  16  -5   1    yes
01342  23014     -1   1  -1   1    no
01342  23140     -1  -1 -11  -1    yes
01342  23401      1   5  -4   0    yes
02143  12340      1   1   1  11    yes
02143  13204      1  -1   1  -1    no
02143  13420      9  -1  -1  -1    yes
12340  01342     -1  -9 -11   1    yes
12340  01423     -5   1   0  16    yes
12340  02143      1   1   1  11    yes
12340  02431    -11  -1  -1  -1    yes
12340  03412     -1  -1  -1   9    yes
12340  04132     -4   0   1   5    yes
12340  12403     -1   1  -1   1    no
12340  13042     -1   1  -1  11    yes
12340  14023      9  -1   9  -1    yes
12340  20413      5   1   0  36    yes
```

The three retained ordered rows have order data \((\operatorname{ord}b,\operatorname{ord}d,\operatorname{ord}(bd))\) equal to \((3,2,5)\), \((2,3,5)\), and \((5,5,2)\), respectively. The test merely leaves these prescribed marks unexcluded; it does not claim there are no representations of the original manifold in those rows. The old lens sector order and opposite epimorphism remain the actual ones throughout.

Exact V8-compatible replay:

```js
function perms(a) {
  return a.length ? a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])) : [[]];
}
const S=perms([0,1,2,3,4]), word=p=>p.join('');
const G=S.filter(a=>a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>y<x).length,0)%2===0);
const ix=new Map(G.map((p,i)=>[word(p),i]));
const P=(a,b)=>b.map(i=>a[i]), inv=p=>p.map((_,i)=>p.indexOf(i));
const mult=G.map(a=>G.map(b=>ix.get(word(P(a,b)))));
const conj=S.map(v=>G.map(a=>ix.get(word(P(P(v,a),inv(v))))));
function generates(b,d) {
  const queue=[0],seen=new Set(queue);
  for(let i=0;i<queue.length;i++) for(const g of [b,d]) {
    const h=mult[queue[i]][g];
    if(!seen.has(h)){seen.add(h);queue.push(h);}
  }
  return seen.size===60;
}
const z=[0n,0n,0n,0n], o=[1n,0n,0n,0n], l=[0n,1n,0n,0n], li=[1n,-1n,1n,-1n];
const add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x), sub=(a,b)=>add(a,neg(b));
function scalar(a,b) {
  const c=Array(7).fill(0n);
  for(let i=0;i<4;i++) for(let j=0;j<4;j++) c[i+j]+=a[i]*b[j];
  for(let i=6;i>=4;i--) {
    c[i-1]+=c[i]; c[i-2]-=c[i]; c[i-3]+=c[i]; c[i-4]-=c[i];
  }
  return c.slice(0,4);
}
const mat=(A,B)=>Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>
  add(scalar(A[i][0],B[0][j]),scalar(A[i][1],B[1][j]))));
const tr=A=>add(A[0][0],A[1][1]), u=add(l,li);
const basis=[[ix.get('10324'),[[z,neg(o)],[o,z]]],
             [ix.get('21430'),[[z,l],[neg(li),o]]]];
const lift=new Map([[0,[[o,z],[z,o]]]]), queue=[0];
for(let i=0;i<queue.length;i++) for(const [g,W] of basis) {
  const h=mult[queue[i]][g];
  if(!lift.has(h)){lift.set(h,mat(lift.get(queue[i]),W));queue.push(h);}
}
if(queue.length!==60) throw Error('not A5');
function norm(F) {
  if(F[1]!==0n || F[2]+F[3]!==0n) throw Error('not in Z[u]');
  const a=F[0]-F[2], c=F[2];
  return a*a+a*c-c*c;
}
const result=[];
for(let b=0;b<60;b++) for(let d=0;d<60;d++) {
  if(!generates(b,d) || conj.some(v=>60*v[b]+v[d]<60*b+d)) continue;
  const B=lift.get(b), D=lift.get(d), a=tr(B), e=tr(mat(B,D)), t=tr(D);
  const ns=[];
  for(const U of [u,sub(o,u)]) for(const sign of [1,-1]) {
    const base=scalar(sub(U,o),add(scalar(a,a),scalar(t,t)));
    const J=add(scalar(sub(add(o,o),U),scalar(a,t)),e);
    ns.push(norm(sub(add(base,sign===1?J:neg(J)),U)));
  }
  const good=ns.some(x=>{let n=x<0n?-x:x;while(n>0n&&n%5n===0n)n/=5n;return n!==1n;});
  result.push([word(G[b]),word(G[d]),ns.map(String),good]);
}
if(result.length!==19 || result.filter(r=>r[3]).length!==16) throw Error('bad tally');
```