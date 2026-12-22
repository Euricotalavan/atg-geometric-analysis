# All-field closedness of finite Strassen metric arrays

**Theorem.** Fix a number \(n\ge2\) of labeled sites. Among genuine metrics on these sites, the subset realizable as one positively scaled binary-wire table of a tensor spectral point over **some field** is relatively closed under coordinatewise (equivalently max-entry) convergence. In particular the finite all-field non-Strassen metric from [A CAT(0) space with a non-Strassen finite subset](https://hexagonmath.org/pdf/2612.01475v1) has a strictly positive max-additive error floor simultaneously against all fields, including a sequence of approximations that changes characteristics. This is qualitative; no numerical floor, small dimensional refinement, or new counterexample construction is claimed.

## 1. One finite full support, common scale controlled

Let actual realizable \(d_j\) converge to a genuine \(n\)-point metric \(d\). Let their full spectral points be \(\varphi_j\) over fields \(F_j\), and use scales \(c_j>0\) with
\[
                        d_j(u,v)= c_j\log_2\varphi_j(E_{uv}),
\]
where \(E_{uv}\) is the full-support binary wire with trivial factors away from \(u,v\). Let \(\Delta\) be the binary diagonal on **all \(n\) sites**. It is \(1\oplus1\) on this full site set, hence \(\varphi_j(\Delta)=2\). Each wire is a restriction of \(\Delta\), so \(\operatorname{diam}d_j\le c_j\). Conversely for any fixed spanning tree \(T\) of the labels, the actual full diagonal is a local restriction of \(\bigotimes_{uv\in T}E_{uv}\): at each site require all its incident edge bits equal and output its one bit, so tree connectivity makes every output bit equal. Therefore
\[
               0<\operatorname{diam}d_j\ \le c_j
                         \le \sum_{uv\in T}d_j(u,v).
\]
After a subsequence \(c_j\to c\in(0,\infty)\). The fixed full support and full diagonal normalization matter; no restrictions to differently normalized site subsets are being used.

For each fixed coordinate tensor shape, all spectral values lie in a field-independent compact interval: zero maps to zero, and any nonzero tensor locally restricts to the unit after choosing and rescaling a nonzero coefficient; it is restricted from the full diagonal of size at most the product of the local dimensions by the coordinate pure-tensor sum. Thus \(1\le\varphi_j(T)\le \prod_i\dim U_i\) for nonzero \(T\), and the compact bound including zero suffices uniformly. These are the same elementary scale and boundedness facts used in [EGT §2 and its Lemma 7.1 field argument](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=31).

## 2. Every possible characteristic sequence

For each \(j\) restrict the maps \(\varphi_j\) to tensors whose arrays are in the prime subfield \(k_j\) of \(F_j\) (\(\mathbb Q\) in characteristic zero). This restriction is already a spectral point over \(k_j\): all local linear maps allowed over \(k_j\) are allowed over \(F_j\), and direct sums, tensor products, zero and the unit are unchanged upon scalar inclusion. The binary wires themselves have their arrays in the prime subfield. This direction uses no assertion about extending an arbitrary spectral point to a larger field.

If some fixed characteristic occurs infinitely often, choose that subsequence and use a diagonal compactness subsequence on the countably many tensors in standard coordinates over its same prime subfield. The pointwise limit satisfies each required restriction inequality and algebraic identity, since each held along the sequence; it realizes \(d\) at scale \(c\). This includes a constant zero characteristic subsequence.

Otherwise pass to a sequence of distinct positive primes \(p_j\to\infty\). For each fixed rational coordinate tensor \(A\) reduce its coefficients mod \(p_j\) for all sufficiently large \(j\), and evaluate it with \(\varphi_j\) restricted to \(\mathbb F_{p_j}\). Diagonal compactness over all rational shapes/arrays gives a simultaneous limiting number \(\varphi_{\mathbb Q}(A)\). Each rational tensor product and direct-sum identity commutes with reduction for all but finitely many primes. For each rational local restriction, choose its actual finitely many rational matrices; excluding their finitely many denominator primes likewise preserves the restriction and hence its monotone inequality in the limit. Zero and unit are preserved. A fixed nonzero tensor remains nonzero outside finitely many bad primes, though nonvanishing in the limit already follows from a local restriction to the unit. Thus \(\varphi_{\mathbb Q}\) is a genuine spectral point and its binary wire logs with the **same** scale \(c\) give precisely \(d\). The mechanism is the rational reduction of EGT Lemma 7.1, now applied to a convergent sequence of physical metric arrays rather than an exact constant array.

This proves relative closedness. It is important to restrict the statement to genuine limit metrics or to pass to the metric quotient: the identically-zero full-support table with multiple distinct labels need not itself admit a strictly positive scale. For the finite witness of the primary paper the limit table is a genuine metric, so this subtlety cannot arise. If its infimum max-entry error over all fields were zero, such a sequence would contradict the theorem. The resulting common floor is qualitative and does not require a single fixed field along the approximating sequence or rely upon averaging characters.
