# The actual flat order-five parent has an exact Thurston diamond with all four faces fibered

Let \(V\) be the fixed actual hyperbolic two-cusp parent with [exact old peripheral presentation and marks](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md). In the genuine integral coordinates \(a=\phi(y),b=\phi(t)\) on \(H^1(V;\mathbb Z)\), the Thurston norm and the primitive fibre classes are exactly
\[
 \|\phi\|_{\rm Th}=7|a|+|b-a|,
 \qquad \phi\text{ is a primitive bundle class}\ \Longleftrightarrow\
 \gcd(a,b)=1,\quad a(b-a)\ne0.
\]
In particular all four open sides of the unit diamond are fibered and no vertex ray is fibered. The norm calculation does not use an Alexander-norm equality assumption.

## 1. Compute the genuine cyclic-cover groupoid for both signs of \(b-a\)

It suffices to calculate the kernel when \(a=-r<0\) with \(r>0\). Let \(s=b\) and \(d=r+s\); assume \(d\ne0\) and \(\gcd(r,s)=1\). The original character sends \(x\) to \(5r\) and \(\mu\) to \(-5r-2s\), using the old presentation
\[
t x t^{-1}=yxy^3xy,\qquad x\mu=\mu x,\qquad yt\,y^{-2}t\mu xy=1.
\]
Use the actual associated infinite cyclic cover of the presentation two-complex: its vertices are integers, and the lift of a positive generator starting at \(i\) ends at \(i\) plus that generator's character value. The \(y\)-edge forest has exactly \(r\) components, each a line with indices in one residue class modulo \(r\). Work with the fundamental groupoid on the \(r\) representatives \(0,\ldots,r-1\) using the unique access paths along the \(y\)-lines. Equivalently delete the tree edges in the groupoid presentation: all vertices on each tree become one object, and no relation is introduced. Write \(X_i,T_i,M_i\) for the accessed lifts of \(x,t,\mu\) starting at \(i\). Thus \(X_i\) is a loop at \(i\bmod r\), \(T_i\) goes from \(i\) to \(i+s\bmod r\), and \(M_i\) goes from \(i\) to \(i-2s\bmod r\). Their complete relation families, with the original path products read in travel order, are
\[
\begin{aligned}
T_i X_{i+s}T_{i+5r}^{-1}&=X_{i-r}X_{i+r},\\
X_i M_{i+5r}&=M_iX_{i-5r-2s},\\
T_{i-r}T_{i+r+s}M_{i+r+2s}X_{i-4r}&=1
 \qquad(i\in\mathbb Z).
\end{aligned}
\]
The third eliminates \(M_j=T_{j-s}^{-1}T_{j-2r-2s}^{-1}X_{j-5r-2s}^{-1}\) for every \(j\). Then substitute the first into the middle relation to cancel the common \(T_{i-s}^{-1}\): the middle is precisely
\[
 X_{i-s-r}X_{i-s+r}T_{i+3r-2s}^{-1}X_{i-2s}^{-1}
     =T_{i-2r-2s}^{-1}.
\]
Reindex it by subtracting \(2r+2s\) from its index. Thus a reversible groupoid presentation has the following *two* equations at each index \(i\):
\[
\begin{array}{ll}
\mathrm{I}_i:&T_{i+5r}=X_{i+r}^{-1}X_{i-r}^{-1}T_iX_{i+d-r},\\
\mathrm{II}_i:&X_{i+2r+d}=X_{i+d}^{-1}T_i^{-1}X_{i+2r}T_{i+5r}.
\end{array}
\]
In particular \(\mathrm{I}_i,\mathrm{II}_i\) use the same two genuine accessed \(T\)-indices. All displayed products are between the indicated residue objects.

## 2. A free window using every relation exactly once

Set \(L=\min(d,0)-r\) and \(U=2r+\max(d,0)\). Keep precisely the arrows
\[
       X_L,\ldots,X_{U-1},\qquad T_0,\ldots,T_{5r-1}
\]
at the \(r\) residue objects. Every other arrow can be freely defined in terms of them using the following two sweeps.

For \(i=0,1,\ldots\), solve \(\mathrm{I}_i\) for \(T_{i+5r}\) and then \(\mathrm{II}_i\) for \(X_{i+U}\). If \(d>0\) the target \(X\) is the left side of \(\mathrm{II}_i\); if \(d<0\) it is the unique \(X_{i+2r}\) on the right. All other \(X\)-indices in both equations are strictly less than \(i+U\), and are at least \(L\); the smaller \(T_i\) is already known. In increasing order, this defines exactly the entire upper tail.

For \(i=-1,-2,\ldots\), solve \(\mathrm{II}_i\) for \(T_i\) and then \(\mathrm{I}_i\) for \(X_{i+L}\). The second target is \(X_{i-r}\) when \(d>0\), and \(X_{i+d-r}\) when \(d<0\); each occurs just once in \(\mathrm{I}_i\). All other \(X\)-indices in both equations are strictly greater than \(i+L\), and at most \(U-1\); also \(T_{i+5r}\) is already known. This defines exactly the lower tail. Each sweep uses each of the two old equations at its own indices once, and at no step requires a relation from the other sweep. These recursive definitions in the free groupoid on the window arrows satisfy every displayed equation, hence define an inverse to the natural map from that free groupoid. In particular no middle or limiting relator remains.

The window graph is connected: among \(T_0,\ldots,T_{r-1}\) the consecutive residue edges \(0\to s\to\cdots\to(r-1)s\) modulo \(r\) form a spanning tree when its closing edge is omitted (the tree is empty if \(r=1\)). An explicit free basis at 0 is the loop for every non-tree window arrow with its two unique tree access paths. There are \(U-L=3r+|d|\) arrows \(X\), \(5r\) arrows \(T\), and \(r\) vertices. Therefore the actual character kernel at \(0\) is free of rank
\[
                        7r+|d|+1.
\]

## 3. Read the actual fibres, their boundary slopes, and the norm

The old hyperbolic compact core is irreducible. [Stallings, Theorem 2, printed p. 95](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1) now gives the actual fibration inducing the primitive character; the fibre is connected, orientable, and has Euler characteristic \(-7r-|d|\). The same applies for \(a>0\) by changing the sign of the character. For general marked coordinates \(a,b\) in these four open sectors, put \(c_o=\gcd(5a,2b)>0\) and \(c_i=\gcd(10a,a+b)>0\), with gcds taken nonnegative. The images of the actual torus groups are \(c_o\mathbb Z,c_i\mathbb Z\), respectively, so the fibre meets the old outer torus in \(c_o\) circles and the old inner torus in \(c_i\) circles. The genuine slopes of these circles, as primitive vectors in the two old ordered bases, are
\[
       \Big(\frac{5a}{c_o},\frac{5a-2b}{c_o}\Big)_{\!(\mu,\sigma)},
       \qquad
       \Big(\frac{-(a+b)}{c_i},\frac{10a}{c_i}\Big)_{\!(\ell,\eta)}.
\]
These are the kernels of the literal restrictions and not just slopes of abstract isomorphic tori. Thus the actual fibre genus is \((2+7|a|+|b-a|-c_o-c_i)/2\).

For a bundle with negative-Euler fibre, the norm is its negative Euler characteristic and is linear in a neighborhood of the fibre ray by [Thurston, Theorem 3, printed pp. 113–114](https://people.math.harvard.edu/~ctm/home/text/others/thurston/norm/norm.pdf#page=8). The norm values already proved on all rational rays outside the two walls determine the norm everywhere by homogeneity and continuity. The resulting norm \(7|a|+|b-a|\) fails local linearity at every nonzero ray of \(a=0\) or \(a=b\); since it is positive there, a fibre at such a ray necessarily would have negative Euler characteristic, and Theorem 3 rules it out. This proves exactly the stated diamond and fibre classification. The special slope pair \((m,\eta)\) and ten-punctured disk also follow from this formula, independently of the [special single-vertex calculation](poincare-r03-the-actual-flat-order-five-two-cusp-parent-fibers-with-a-ten-punctured-disk.md).
