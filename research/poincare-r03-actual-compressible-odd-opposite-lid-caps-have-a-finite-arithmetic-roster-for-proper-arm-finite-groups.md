# Actual proper-arm compressible odd opposite-lid caps have a finite arithmetic roster

Keep an actual opposite-lid parent \(P(p,q)=R\cup W\), with \(p>1\) odd, \(2\le q\le p-1\), \(\gcd(p,q)=\gcd(p,q-1)=1\), and true directed feet \((1,0),(q,p)\). Let \(H\) be an actual genus-two cap giving an integral homology sphere \(Y=P\cup H\), with its genuine four-holed interface compressible into \(H\). Assume at least one arm is proper, i.e. has winding greater than one. No odd action on the cap is assumed. If the original group is finite and nontrivial, then it is the actual Poincaré sphere up to orientation and the native windings have the following necessary arithmetic roster.

* Two proper arms: \((p,q;\{m_0,m_1\})=(3,2;\{2,5\})\) or \((5,4;\{2,3\})\).
* One proper arm of winding \(m\): only the rows below, with \(\ell\) the actual exceptional-fibre order in the Poincaré sphere. A row listing two \(q\)'s permits either in the stated necessary tests, not two constructed caps.

| Actual type of the \(X\)-filling core | \(\ell\) | \(p\) | \(m\) | Allowed directed \(q\) |
|---|---:|---:|---:|---|
| Exceptional fibre | 2 | 23 | 3 | 4, 6 |
| Exceptional fibre | 3 | 7 | 2 | 6 |
| Exceptional fibre | 3 | 13 | 4 | 3, 9 |
| Exceptional fibre | 3 | 17 | 5 | 3, 6 |
| Exceptional fibre | 5 | 5 | 4 | 4 |
| Exceptional fibre | 5 | 7 | 6 | 3, 5 |
| Exceptional fibre | 5 | 11 | 9 | 3, 4 |
| Exceptional fibre | 5 | 35 | 29 | 19, 24 |
| Exceptional fibre | 5 | 37 | 31 | 13, 20 |
| Exceptional fibre | 5 | 61 | 51 | 29, 40 |
| Winding-two cable of an exceptional fibre | 3 | 27 | 2 | 5, 11 |

This is a finite list of candidates, including composite lens orders. It does not realize the listed marks, say which ones pass the entire actual topology, exclude standard spheres, or say anything about arbitrary injected caps.

## 1. Keep the actual compressing rim and the true genus-one markings

The [genuine non-equivariant arm decomposition](poincare-r03-every-actual-compressible-opposite-lid-cap-has-a-noncircular-sphere-recognition-test.md) writes \(Y=X\cup N\), \(X=R[d]\), \(N\) Seifert over \(D^2(m_0,m_1)\), with \(d\) the actual separating disk rim of the cap. The inner marked fibre is \(\alpha\) with \(X(\alpha)=L(p,q)\) by the actual handle interchange. Here \(X\) is a true solid torus or is irreducible with injective torus boundary. In the true alternate surgery \(L(p,q)\#X_H\), the \(X_H\)-homology comes from capping the two solid arms separately, so \(n=m_0m_1\) and \(p,m_0,m_1\) are pairwise coprime. The [actual signed-sector lens congruence](poincare-r03-the-actual-order-five-lens-bank-forces-a-nonsquare-opposite-abelian-charge.md) is general in the supplied order and signed slope, giving
\[
                         n(q-1)^2\equiv\pm q\pmod p.                 \tag{1}
\]
It assumes no equivariance.

If both arms are proper, the actual \(N\)-boundary injects, so finite \(Y\) requires \(X\) to be a true solid torus. Its meridian distance to the common fibre is \(p\); the true filling has base \(S^2(p,m_0,m_1)\). Since \(p,m_0,m_1>1\) are pairwise coprime, finite triangles force \(\{p,m_0,m_1\}=\{2,3,5\}\). The integral spherical Seifert sphere is the genuine Poincaré manifold up to orientation. Indeed, in normalized Seifert invariants \((b;\beta_2,\beta_3,\beta_5)\), the integral homology forces \(30b+15\beta_2+10\beta_3+6\beta_5=\pm1\). Reducing a fixed sign modulo each of \(2,3,5\) uniquely determines the respective normalized \(\beta_i\), then determines \(b\). Reversing the orientation exchanges the signs. These are exactly the invariants of the actual known \((2,3,5)\) Poincaré Seifert sphere; see [Hatcher §2.1, Seifert homology/section conventions, physical PDF pp. 35–37](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=35). Equation (1) gives exactly the two stated rows: when \(p=3\) only \(q=2\) is allowed, and when \(p=5,n=6\) only \(q=4\) passes.

If one arm is proper, \(N\) is a genuine solid torus whose real meridian \(\eta\) has distance \(m=n>1\) to \(\alpha\). A solid-torus \(X\) gives a standard sphere by its true genus-one gluing, so the nontrivial finite case has injective \(\partial X\). The reversed nonseparating \(d\)-handle gives the genuine genus-two splitting of \(Y=X(\eta)\) used in the [order-five finite recognition argument, §2](poincare-r03-a-finite-actual-compressible-order-five-cap-is-a-standard-sphere-with-a-marked-torus-knot-core.md#2-the-two-possible-finite-genus-two-originals-both-fail-when-x-is-boundary-injective); this real Heegaard construction and its Birman–Hilden finite-cover diagnosis do not use the order five. Thus \(Y\) is the actual Poincaré sphere. The exact slope \(A\mu_K+m\lambda_K\), \(|A|=p\), gives its lens space on the true core \(K\) of \(N\), with genuine preferred longitude \(\lambda_K\). [Caudell, Theorem 1.4 and Corollary 1.5, physical PDF pp. 3–4](https://arxiv.org/pdf/2308.15569#page=3) force \(K\) to be an exceptional fibre or a true cable of one on this actual nonintegral lens surgery.

Write \(J\) for that exceptional fibre (possibly \(K\) itself), \(\ell\) for its order and \(r,s\) for the remaining two orders of \(2,3,5\). Put \(w=1\) for \(J=K\), otherwise the actual cable winding \(w>1\). The [marked companion transfer](poincare-r03-a-finite-actual-compressible-order-five-cap-is-a-standard-sphere-with-a-marked-torus-knot-core.md#2-the-two-possible-finite-genus-two-originals-both-fail-when-x-is-boundary-injective) applies without the order five: the genuine lens slope on \(J\) is \(A\mu_J+B\lambda_J\), \(B=mw^2\). In the cable case the actual cable piece must fill to a solid torus, and its distance-one equation is \(A-r_0wm=\pm1\) for the signed cabling coefficient \(r_0\). For the exceptional exterior \(E_J\) its true fibre \(f=a\mu_J+b\lambda_J\) has \(|a|=rs\), \(|b|=\ell\). The genuine lens slope has distance one to \(f\), so
\[
                               |p\ell\pm rs B|=1.                   \tag{2}
\]
In particular \(rsB\equiv\pm1\bmod p\).

Here the full lens parameter gives more than an unmarked equality of linking forms. Split the actual extended lens Seifert base \(S^2(r,s)\) into disks surrounding its distinct cone points. The genuine genus-one solid arm of order \(r\) has actual core \(x_r\) with \(h=\pm r x_r\) already in \(H_1(E_J)\), since that true solid arm is present before the filling. Here \(h\) is the regular fibre. In \(H_1(E_J)=\mathbb Z\langle\mu_J\rangle\) the fibre has coefficient \(\pm rs\), so the actual core is \(\pm s\mu_J\). The surgery self-pairing of \(\mu_J\) is \(\pm B/p\): subtract \(B\) times the preferred longitude chain from the meridian filling disk, then use the true meridian as transverse generator. It follows that this **genus-one core's** self-pairing is \(\pm s^2 B/p\). In the meridian-longitude description of that genuine genus-one splitting, the lens parameter modulo \(p\) is therefore \(\pm s^2B\), by the same first-core disk calculation as for (1). Compare this lens type to the original physical \(L(p,q)\) by the **unoriented lens classification**, not by changing the torsion generator in a linking form. [Hatcher, Theorem 2.5, physical PDF p. 43](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=43) proves precisely the sign-and-inverse ambiguity (his fraction convention writes our parameter in the numerator and our order in the denominator). By (2) this yields
\[
                           q\equiv\pm s/r\quad\hbox{or}\quad
                           q\equiv\pm r/s\pmod p.                   \tag{3}
\]
Both divisions are legitimate by (2), even for composite \(p\).

## 2. Exhaust the arithmetic possibilities without bounding the cap complexity

In the uncabled case \(B=m\). If \(q\equiv \epsilon s/r\), then (1) and \(m\equiv\pm(rs)^{-1}\) imply
\[
                         (\epsilon s-r)^2\equiv\pm(rs)^2\pmod p.
\]
The other choice in (3) just exchanges \(r,s\). Thus \(p\) divides one of the four explicit integers \((rs)^2\pm(r\pm s)^2\), all nonzero for the three pairs at hand. Their odd divisors above one are as follows, before using the remaining tests:
\[
\begin{array}{c|l}
\ell& p\\ \hline
2&7,13,17,23,161,221,229,289\\
3&3,7,13,17,51,91,109,149\\
5&5,7,11,35,37,61 .
\end{array}
\]
For each \(p\), test \(m=(p\ell\pm1)/(rs)>1\) integral, and test (1), (3) on \(2\le q\le p-1\) with the stated coprimalities. This gives exactly the ten uncabled rows of the arithmetic display.

For \(w>1\), the actual cable unit equation gives \(p\equiv\pm1\bmod mw\), while (2) gives \(p\ell\equiv\pm1\bmod mw\). Hence \(mw\) divides one of the two nonzero integers \(\ell-1,\ell+1\). There are only four possible \((\ell,m,w)\) with \(m,w>1\): \((3,2,2),(5,2,2),(5,2,3),(5,3,2)\). Substitution in (2) leaves only \((3,2,2)\) at \(p=27\); the other numerators \(48\pm1,108\pm1,72\pm1\) are not divisible by \(5\). At \(27\), (3) gives \(5,11,16,22\). The old \(\gcd(p,q-1)=1\) excludes \(16,22\), and \(5,11\) satisfy (1). This proves the asserted uncabled and cabled candidate rosters within the proper-arm scope.

For a direct arithmetic replay of the ten uncabled rows:
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const out=[];
for(const [l,r,s] of [[2,3,5],[3,2,5],[5,2,3]]){
  const ps=new Set();
  for(const a of [-1,1])for(const b of [-1,1]){
    const V=Math.abs((r*s)**2+a*(r+b*s)**2);
    for(let p=3;p<=V;p+=2) if(V%p===0) ps.add(p);
  }
  for(const p of [...ps].sort((a,b)=>a-b))for(const e of [-1,1]){
    const m=(p*l+e)/(r*s);
    if(!Number.isInteger(m)||m<=1||gcd(p,m*r*s)!==1) continue;
    const qs=[];
    for(let q=2;q<p;q++){
      if(gcd(p,q*(q-1))!==1) continue;
      if(![r*q-s,r*q+s,s*q-r,s*q+r].some(x=>x%p===0)) continue;
      if([m*(q-1)**2-q,m*(q-1)**2+q].some(x=>x%p===0)) qs.push(q);
    }
    if(qs.length) out.push([l,p,m,qs]);
  }
}
const expected=[
  [2,23,3,[4,6]], [3,7,2,[6]], [3,13,4,[3,9]], [3,17,5,[3,6]],
  [5,5,4,[4]], [5,7,6,[3,5]], [5,11,9,[3,4]], [5,35,29,[19,24]],
  [5,37,31,[13,20]], [5,61,51,[29,40]]
];
if(JSON.stringify(out)!==JSON.stringify(expected)) throw Error(JSON.stringify(out));
```
