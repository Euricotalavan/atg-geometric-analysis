# An actual adapted bank marking sharpens the simply connected normal-generator count to \(g^2+g\)

For an actual genus-\(g\ge2\) splitting of an integral homology sphere, with original surface group \(G\) and actual common kernel \(K\), one has
\[
                     \pi_1(M)=1
                     \quad\Longleftrightarrow\quad
                     \nu_G(K)\le g^2+g .
\]
This improves the [arbitrary-mark count \(g^2+2g\)](poincare-r03-a-genus-only-number-of-arbitrary-common-kernel-normal-generators-detects-original-simple-connectivity.md) by using the original first bank's actual disk system. It is again a count of arbitrary words, not their lengths or simplicity.

## 1. The original handlebody disk system gives the shorter actual list

Choose a complete disk system of the original \(A\) and an adapted standard surface system of based generators \(x_1,\ldots,x_g,y_1,\ldots,y_g\): the \(y_j\) are based rims of the actual disks, and the \(x_i\) are their actual handle duals. This can be seen in the cut ball with its paired spots, choosing one loop that crosses each appropriate co-core once and no other co-core. The marking gives \(\alpha(y_j)=1\) and \(\alpha(x_i)=X_i\), a free basis of the actual \(A\)-bank group. We use these words on the original surface; no arbitrary Nielsen move on the surface relator is needed.

Suppose \(\pi_1(M)=1\). The actual joint image is \(F_A\times F_B\), so write \(x_i\mapsto(X_i,a_i)\) and \(y_j\mapsto(1,b_j)\) in it, choosing a genuine \(B\)-bank basis \(Y_1,\ldots,Y_g\). Since the original \(x,y\) generate this joint image, choose words \(v_j(x,y)\) giving exactly the pure elements \((1,Y_j)\). Use \(a_i(v),b_j(v)\) for the actual words in those \(v\)'s obtained from the corresponding \(B\)-bank words. In the original \(x,y\) alphabet put \(u_i=x_i a_i(v)^{-1}\), whose true joint image is \((X_i,1)\).

On these original \(2g\) letters impose only
\[
                       [u_i,v_j]=1\quad(1\le i,j\le g),
                       \qquad y_j=b_j(v)\quad(1\le j\le g).
\]
To check exactness, let \(P\) be the group with this presentation. It maps to the genuine product by the specified \(x,y\) images. Conversely send \((X_i,1)\) to \(u_i\) and \((1,Y_j)\) to \(v_j\); this gives a homomorphism from the product to \(P\) by precisely the mixed commutators imposed. Its composite to the product is identity on those pure generators. Its other composite fixes each \(x_i\) because \(u_i a_i(v)=x_i\) as words, and fixes each \(y_j\) by the second block. Thus this is the exact product presentation with these same original generator images, not an epimorphism to an unspecified quotient. The \(g^2+g\) displayed words normally generate the true kernel of the original free alphabet onto the joint image. Passing through the actual surface relation, their classes normally generate \(K\) in the original \(G\).

## 2. The converse and the scope

The preceding count theorem excludes every nontrivial original fundamental group already at the larger cutoff \(g^2+2g\), using its actual deck Rips and integral coinvariant arguments. The converse at \(g^2+g\) follows. The independent lower bound \(g^2-1\) when the group is trivial still holds. Choosing the pure words \(v_j\) uses surjectivity of the actual joint map, and their lengths can be large. Nothing in this proof gives a simple common meridian, a geometric cancellation, or an unconditional way to bound the count beforehand.
