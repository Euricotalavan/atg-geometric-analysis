# The actual Blanchfield pairing of a strong-positive knot action is hyperbolic over every prime field

**R570 — genuine coefficient pairings, including two and ramified determinant primes.** Let \(K\) be an actual smooth knot in an oriented integral homology sphere with a supplied smooth orientation-reversing involution preserving and acting freely on its actual core. For every prime \(\ell\) put \(k=\mathbb F_\ell\), \(\Lambda=k[t^{\pm1}]\) for the true Laurent deck ring, and \(M=H_1(\widetilde X;k)\) for the actual mod-\(\ell\) Alexander module. Its genuine mod-\(\ell\) Blanchfield pairing is hyperbolic:
\[
               M=L_1\oplus L_2,\qquad
               U L_i=L_i,\qquad L_i=L_i^\perp\quad(i=1,2),
\]
where \(U\) is the actual involutive anti-semilinear lift, and the complements are actual \(\Lambda\)-submodules. The claim refers to the genuine manifold coefficient form (not arbitrary reduction of rational denominators). It strengthens the [actual rational hyperbolic theorem](poincare-r03-the-actual-rational-blanchfield-pairing-of-a-strong-positive-knot-action-is-hyperbolic.md), which records the classical Long Witt-triviality, Hartley–Kawauchi rational double and Hillman's historical hyperbolicity question. We do not claim unrestricted integral hyperbolicity, geometric sliceness, or realization.

## 1. Nonramified part, with the genuine alternating diagonal

Use the [actual all-prime coefficient theorem](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md). It gives the genuine perfect hermitian pairing
\[
   \mathcal B:M\times M\longrightarrow k(t)/\Lambda,\qquad
   \mathcal B(Ux,Uy)=-\overline{\mathcal B(x,y)} ,
\]
and the genuinely alternating perfect bilinear transform \(C_A(x,y)=\mathcal B(x,Uy)\), including at \(\ell=2\). Here \(U^2=1\) and \(U(tx)=t^{-1}U(x)\). The actual Alexander order reduced into \(k[t^{\pm1}]\) is nonzero since \(\Delta(1)=1\); it annihilates \(M\) and can be taken to be the symmetric polynomial \(\Delta_0(s)\), \(s=t+t^{-1}\), with \(\Delta_0(2)=1\).

First consider any actual \(U\)-invariant orthogonally perfect direct summand \(M_g\) annihilated by a polynomial \(D(s)\in k[s]\) with \(D(2)D(-2)\ne0\), where "orthogonally perfect" means that the genuine restricted Blanchfield form is perfect. This includes the entire actual module whenever the genuine odd determinant \(d=|\Delta(-1)|\) is prime to \(\ell\), in particular always at prime two. The factors \(t\pm1\), and hence \(w=t-t^{-1}\), are invertible on \(M_g\) and on its \(D(s)\)-annihilated value subgroup by the actual polynomial Bézout identities. Put \(S=k[s]\), \(N=M_g^U\). The precise real descent is the same as in the [actual marked determinant-localized theorem](poincare-r03-the-actual-alexander-module-descends-to-the-real-deck-subring-after-inverting-its-determinant.md): for \(z\in M_g\),
\[
             z=a+t b,\qquad
 a=\frac{tUz-t^{-1}z}{w},\qquad b=\frac{z-Uz}{w}
\]
are unique with \(a,b\in N\). These are divisions by the actual inverse operator on \(M_g\), and they also work in characteristic two. Thus \(M_g=\Lambda\otimes_S N\), with \(U\) acting by inversion on the true coefficient.

The [actual perfect alternating real form proof](poincare-r03-the-actual-determinant-localized-real-alexander-half-has-a-perfect-alternating-blanchfield-form.md) now applies using this annihilator \(D(s)\). Its algebra only uses \(D(2)D(-2)\ne0\) and perfection of the actual form on the summand, so no assumption about the determinant of the other summand is needed. In detail, for fixed \(x,y\in N\), \(\mathcal B(x,y)\) is anti-invariant; dividing it by the invertible \(w\) gives an invariant value in
\[
           k(t)/\Lambda=(k(s)/S)\oplus t(k(s)/S).
\]
Its second coefficient must vanish, since invariance says that coefficient times \(w\) is zero, and both coefficients are killed by \(D(s)\). Hence the real form \(C_{\rm re}=w^{-1}\mathcal B|_{N\times N}\) is \(S\)-bilinear in \(k(s)/S\), and alternating by the already established genuine diagonal \(C_A(x,x)=0\), not by characteristic-two skew symmetry alone. It is perfect: extend a given \(S\)-functional \(N\to k(s)/S\) conjugate-linearly to \(M_g\) after multiplying its values by \(w\); perfection of \(\mathcal B|_{M_g}\) supplies a unique representing element, and the actual anti-invariance identity forces that element to be fixed by \(U\). Injectivity follows from the same scalar extension and perfection. This repeats the full exact argument regardless of whether two is a unit in \(k\).

The torsion module \(N\) is finite over the real PID \(S\). Its perfect alternating form splits into orthogonal equal-length paired cyclic blocks by the maximal-order partner argument of the rational hyperbolic theorem. Choose the sums \(N_1,N_2\) of the first and second cyclic submodules of those pairs. They are complementary and isotropic. Return to the actual \(M_g\) by scalar extension, obtaining \(L_{g,1},L_{g,2}\). These are \(U\)-invariant and isotropic for \(\mathcal B\) by the marked formula \(\mathcal B(x,y)=wC_{\rm re}(x,y)\) on fixed elements and genuine sesquilinearity. They are complementary, hence self-annihilating by perfection. In particular this already proves the assertion at prime two and every prime outside \(d\).

## 2. The actual ramified minus-one primary at an odd determinant prime

It remains to treat odd primes \(\ell\mid d\). Factor the actual reduced symmetric polynomial as
\[
              \Delta_0(s)=(s+2)^e D(s),\qquad
                   e\ge1,\quad D(-2)D(2)\ne0 .
\]
The equality \(s+2=t^{-1}(t+1)^2\) and the two coprime factors give the genuine actual primary direct sum
\[
                   M=M_r\oplus M_g
\]
where \(M_r\) is the \(t+1\)-primary and \(M_g\) is annihilated by \(D(s)\). Both are \(U\)-stable since conjugation preserves both annihilator ideals. They are orthogonal for the actual \(\mathcal B\), since the annihilator factors are coprime and conjugation preserves their ideals; a crossed value would be killed by both coprime factors. Therefore their restricted forms are perfect (use the direct sum and actual perfection). They are also orthogonal for \(C_A\) by \(U\)-stability. For \(M_g\) use §1, including the case it is zero.

For the genuine \(M_r\), use the [actual canonical minus-one graded Jordan sign-pairing theorem, §1](poincare-r03-the-actual-minus-one-alexander-primary-has-a-canonical-graded-jordan-sign-pairing-register.md). Its local ring is the DVR \(\mathcal O=k[t^{\pm1}]_{(t+1)}\) and genuine uniformizer \(w=t-t^{-1}\) because \(\ell\) is odd. It proved an orthogonal decomposition for the actual localized alternating \(C_A\) into paired equal-length cyclic blocks \(\mathcal O x\oplus\mathcal O y\), where both generators are actual homogeneous \(U\)-sign vectors. Each of these two cyclic submodules is thus \(U\)-invariant and \(C_A\)-isotropic; their direct sums over the paired blocks are complementary. They are also actual \(\Lambda\)-submodules, because localization at this primary leaves the underlying module unchanged.

The isotropy here is also isotropy for the genuine *unlocalized* \(C_A\). Indeed all its values on this primary lie in the \((t+1)\)-power-annihilated subgroup of \(k(t)/\Lambda\). Localization injects on that value subgroup: if a value is killed into zero by an inverted Laurent polynomial, its annihilator also contains a power of \(t+1\); these are coprime, so the original value is zero. Thus the two complementary sums, denoted \(L_{r,1},L_{r,2}\), are genuinely \(C_A\)-isotropic. Since each is \(U\)-stable and \(\mathcal B(x,y)=C_A(x,Uy)\), they are isotropic also for the genuine hermitian Blanchfield form. Perfection makes each self-annihilating in that actual primary. This handles even the non-semisimple ramified chains; no unramified scalar half-module assertion was used there.

Finally take \(L_i=L_{r,i}\oplus L_{g,i}\) inside the actual orthogonal primary decomposition. They are actual \(U\)-stable complementary Laurent submodules, isotropic by the two perfect forms and primary orthogonality. An element orthogonal to one has its other-summand part pairing zero with both, hence zero by actual perfection. Thus both are self-annihilating in \(M\), proving the claimed hyperbolicity for every prime field, even at determinant primes of the actual knot. \(\square\)
