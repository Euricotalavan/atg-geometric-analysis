# Examples of actual annular page deletion

Here is a family where the [circuit bound](circuits-of-an-annular-braid-diagram.md) proves a decrease from $n+2$ to $n+1$ on the **same integral homology sphere**, starting with all meridian degrees one and pseudo-Anosov return. No claim of simple connectivity, nonstandardness or minimality of these examples is intended.

## 1. Mark the solid tori

Let $n\ge10$ satisfy $n\equiv 2\bmod4$ and $3\nmid n$. In the product
$W=S^1_x\times[0,1]\times S^1_t$ use the four annular braid layers
$$
                  A,\ A,\ B,\ B,\qquad
                  A=(1,3,\ldots,n-1),\quad B=(-2,-4,\ldots,-n).
$$
Draw the $n$ moving strands in the circle of middle radius, separating in radius for each crossing. Every strand has time degree one and zero angular winding. Let $X$ be their exterior in $W$.

Use $e_x,e_t$ for the positive coordinate circles, dual to $x,t$. Mark the inner end $i$ by $\mu_i=e_x$ and outer end $j$ by $\mu_j=e_t$. These two fillings alone form the usual genus-one splitting of the known $S^3$. The annular braid becomes a pure closed disk braid by capping the inner circle of the annulus. Write $\rho_l,\lambda_l^0$ for its moving components' meridians and zero longitudes in this $S^3$, with the strands oriented by increasing time. Mark those tori by
$$
                               \mu_l=\rho_l+\lambda_l^0 .
$$
Fill all markings to define $Q$, taking the cores of the fillings as the actual link. By construction $X$ is its exterior. In particular the symbols $\mu_l$ for the moving strands now refer to actual meridians in $Q$, and $\lambda_l^0$ need not be preferred there.

To verify the homology, the pairwise linking matrix of the disk braid is the signed adjacency $Z_0$ of the cycle, alternating $+1,-1$ up to simultaneous reversal. Each double layer is a product of full twists in disjoint disks on neighboring pairs, contributing one signed turn to each of those pairs alone. Pair windings add under pure braid concatenation. The surgery matrix is $I+Z_0$. Changing basis signs leaves just one negative edge since $n/2$ is odd. The eigenvalues of $Z_0$ are then $2\cos((2r+1)\pi/n)$ for $0\le r<n$, by Fourier modes with antiperiodic boundary. Consequently
$$
                            \det(I+Z_0)=2(\cos(2\pi n/3)+1)=1 .
$$
Indeed the monic polynomial with those eigenvalues is $2(T_n(y/2)+1)$ with $T_n$ the Chebyshev polynomial, evaluated at $y=-1$ using that $n$ is even. This proves that $Q$ is an integral homology sphere.

## 2. The two pages

For time $t$ the return is pseudo-Anosov. Here are details of the configuration. In a flat annulus of circumference $n$ and height four put the points along the middle circle at integral horizontal coordinates. Take the boundaries of radius $3/5$ disks centered halfway between neighboring points. These are the twist curves of the two double layers. Each curve meets its two neighbors twice each. The lenses are once-punctured bigons. Each part of a disk left after removing its two lenses is an unpunctured quadrilateral. The two remaining regions go out to the annular ends, each an $n$-gon with a puncture when the ends are marked points. Thus both multicurves together fill. One gets a positive twist on each curve of one family and a negative twist on each of the other.

Equivalently use Thurston's two-multicurve construction. There is a unit square per intersection, glued along the successive crossings on each curve to give horizontal and vertical cylinders of circumference four and height one. The gluings can use half turns, giving a half-translation surface. The two multitwists act by shears of size four, with derivatives up to simultaneous sign convention
$$
                      \begin{pmatrix}1&4\\0&1\end{pmatrix},
                      \qquad
                      \begin{pmatrix}1&0\\4&1\end{pmatrix}.
$$
The product has trace $18$ and its eigenlines give the invariant foliations. The polygon corners give angle $\pi$ at the moving points, $2\pi$ at the ordinary vertices and $n\pi/2$ at the two ends. In particular the meridian $e_x$ is a page rim for $t$ with total stable track intersection $n/2$.

Now use
$$
                                   t'=t+x .
$$
On every moving strand the absolute angular speed for $t$ is $4/n<1$. Thus $t'$ fibers the exterior with planar page and one rim per torus. It is also pseudo-Anosov since the same exterior has hyperbolic interior. Its meridian degrees at $i,j$ are both one. They are one at the moving tori too, since $\rho_l$ dies in $W$ and $\lambda_l^0$ maps to the strand class there.

Take **this** $t'$ as the input. The shear $t'-x=t$ kills the actual meridian at $i$ and no other actual meridian. Filling $i$ therefore caps one page rim and leaves exactly the other marked knots in the same $Q$. This is a direct geometric verification. We next check that the finite bound can certify it starting from the $t'$ diagram.

## 3. Test read from the new time

The shear $(t,x)\mapsto(t',x)$ is an orientation-preserving torus automorphism. Hence its projection diagram has exactly the old crossings with their signs. The event for layer $\ell$ (starting at zero) and letter $g$ occurs at
$$
              t'=\frac{2\ell+1}{8}+\frac{2|g|-1}{2n}\pmod1 .
$$
Events from layers differing by one or three cannot coincide since $4\nmid n$. The first and third layers pair up exactly, as do the second and fourth. Indeed the time offset $1/2$ is canceled by an offset of $n/2$ slots, which changes parity. Each pair of simultaneous crossings involves disjoint strands since every strand is strictly increasing of degree one in $t'$. This gives $L=n$ layers. Thus $|{-1}| L=n<n+2$ always certifies the inverse shear.

For $n=10$ the initial order at $t'=0$ in terms of the old zero-based labels is
$(0,2,1,4,3,5,7,6,9,8)$. The new crossing times in units of $1/40$ are
$1,7,9,15,17,23,25,31,33,39$. The function inverse_example in [the verifier](check_annular_shear.py) follows the lifted strands to re-read the letters. Here is the resulting input, with a short view of the positive certificate.

~~~sh
python3 research/check_annular_shear.py <<'INPUT' | python3 -c '
import json,sys
c = json.load(sys.stdin)
print(c["status"], c["vertices"], c["lifted_positions"][0])'
{"strands":10,"shear":-1,"layers":[
  [-2,7],[1,-6],[-4,9],[3,-8],[1,-6],
  [5,-10],[3,-8],[-2,7],[5,-10],[-4,9]]}
INPUT
~~~

## 4. A sharp circuit and regression cases

At four strands the following six layers give a circuit of time one and winding minus one. The time seam and each angular step are recorded in the output.

~~~sh
python3 research/check_annular_shear.py <<'INPUT'
{"strands":4,"shear":1,"layers":[
  [1,3],[-2,-4],[1,3],[1,3],[-2,-4],[1,3]]}
INPUT
~~~

Run the built-in checks from the repository root with Python 3.10 or later.

~~~sh
python3 research/check_annular_shear.py --test
~~~

They check the cycle family through $n=62$, ten threshold diagrams and all zero-winding pure lists of nonempty matchings through lengths $6,6,5,4$ for $n=2,3,4,5$, respectively, including the empty list. Only positive letters are needed in this enumeration since signs do not enter the graph. Using $k=\pm1,\pm2$ gives 3,192 positive and 324 obstructed diagram tests. Every thirteenth case is checked again using a minimum-path matrix on the unshifted weights, for 270 comparisons. The finite checks do not certify the topology of an unspecified input braid or the user's choice of markings.
