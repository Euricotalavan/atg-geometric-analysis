# Robust Lorentz minor tests for a prescribed folded bank cut

For two finite families in one Euclidean cross chart, let \(u_i\in U\), \(v_j\in V\) be their vectors from chosen affine feet, and \(w\) the difference of the two feet with \(w\perp U,V\). Then
\[
 d_{ij}^2=|w|^2+\|u_i\|^2+\|v_j\|^2-2\langle u_i,v_j\rangle .
\]
This includes intersecting lines in a literal perpendicular cross cut (\(w=0\)). The extension to orthogonal skew affine subspaces only makes a pure metric statement. Put \(\beta=\|\operatorname{proj}_U|_V\|\), assume the vector lengths are at most \(R\), and put \(x_i=|w|^2+\|u_i\|^2,\ y_j=\|v_j\|^2\), separately all distinct. The ideal squared perpendicular model is \(x_i+y_j\), and its departure from the actual squared chord is \(\le2R^2\beta\).

Suppose some retained cross edges admit a hyperbolic \(d\)-dimensional match to absolute distance error \(\varepsilon\), and let \(k=d+2\), \(B=\sqrt{|w|^2+4R^2}+\varepsilon>0\), \(C=\cosh B\). For any retained entry the actual target and ideal perpendicular cosh matrices differ by at most
\[
 E=\frac{\sinh B}{2B}\left[2R^2\beta+
 \bigl(2\sqrt{|w|^2+4R^2}+\varepsilon\bigr)\varepsilon\right].
\]
Indeed each distance is at most \(B\), the discrepancy from the angular term is measured in squared distance, and the mean value bound for \(z\mapsto\cosh\sqrt z\) is \(\sinh B/(2B)\) on \([0,B^2]\), including the zero endpoint.

For row tuple \(I\) and column tuple \(J\) of size \(k\), sort their nonnegative squared stations, and compute their positive Vandermondes. The verified perpendicular kernel bound and determinant expansion give the necessary prohibition
\[
 C_k\Delta(x_I)\Delta(y_J)> k\,k!\,C^{k-1}E
 \quad\Longrightarrow\quad
 I\times J\text{ cannot all be retained}.
\]
The determinant loss estimate telescopes each product of \(k\) entries, all bounded by \(C\). A common \(H^d\) cosh distance matrix across the cut has rank at most \(d+1\) by the actual hyperboloid Lorentz factorization. This proof allows each tuple to have its own margin rather than claiming a uniform margin as stations coalesce. It does not require any unspecified entries in the omitted edges.

## A simple mask-wide consequence

If the displayed margin holds on **every** size-\(k\) tuple in an \(m\)-by-\(n\) cross cut, the retained edge graph is \(K_{k,k}\)-free. Let \(D_j\) be the number of retained rows of column \(j\) and assume \(m,n\ge k\). Counting incidences of a column with a \(k\)-subset of its retained rows gives
\[
 \sum_j\binom{D_j}{k}\le(k-1)\binom mk.
\]
Equivalently, each \(k\)-row set must see an omission in at least \(n-k+1\) distinct columns, while any particular omitted entry can certify at most \(\binom{m-1}{k-1}\) such incidences. Hence the number of omitted entries is at least
\[
 \max\left\{\left\lceil\frac{m(n-k+1)}k\right\rceil,\,
           \left\lceil\frac{n(m-k+1)}k\right\rceil\right\}.
\]
A stronger larger-slate bound follows from \(\binom Dk\ge(D-k+1)_+^k/k!\) and Hölder: the number of retained entries is at most
\[
 (k-1)n+(k-1)^{1/k}m\,n^{1-1/k},
\]
and its transpose also holds. At \(d=2,\ k=4\), this applies to the book cross chart with the **specified** bank placement satisfying the distinct-station and sharp margin conditions. It is not a capacity estimate for arbitrary bank geometry, page assignments, spectral spaces, or an unrestricted matching within all eight marks.
