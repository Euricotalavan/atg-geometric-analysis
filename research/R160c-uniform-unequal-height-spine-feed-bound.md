# R160c: explicit uniform bound for full feeds to four fixed exterior sites

Take four exterior marks in different open pages of a literal Euclidean book. Allow arbitrary heights \(h_i>0\), arbitrary spine longitudes \(x_i\), and ties of either coordinates. Assume their complete six-wire table agrees exactly with a curvature \(-1\) hyperbolic realization. Then **at most 46,983 distinct spine positions** can match all four exterior feeds. We require no spine-to-spine wires to match. This is a coarse uniform bound, not an exclusion of four feeds, a sharp zero count, or an upper bound on unrestricted exterior book-page capacity. The equal-height three-root theorem is a separate sharper case.

For the actual old hyperboloid vectors choose a nonzero linear dependence \(v\). This dependence kernel equals the kernel of the old cosh Gram matrix in every realization of the fixed table: the Lorentz span contains a timelike vector and is nondegenerate. The relation gives a necessary equation for the spine position \(t\) is
\[
 F(t)=\sum_i v_i\cosh\sqrt{(t-x_i)^2+h_i^2}=0 .
\]
Group identical \((x_i,h_i)\). The resulting coefficients \(c_i\) cannot all vanish: within one such group the old cosh matrix has off-diagonal entry \(c=\cosh(2h)>1\) and diagonal 1, and cross-group entries are constant on each group. Vanishing group sums would give \((Cv)_i=(1-c)v_i=0\). The resulting sum of distinct profiles is not identically zero, by the distinct branch point and leading analytic tail argument in [R159b](R159b-fixed-exterior-finite-spine-feeds.md): cancellation of the growing part to all Taylor orders would make a sum of the positive-root exponentials vanish identically, and monodromy around a branch point of just one profile would force its coefficient zero. We may therefore count distinct zeros of a nontrivial exponential sum with at most eight summands.

## Radical coefficient degrees and their real zeros

Let \(m\le4\) be the number of different profiles. On the real line write \(P_i(t)=(t-x_i)^2+h_i^2>0\) and \(r_i=\sqrt{P_i}>0\). A reduced radical polynomial of weighted degree \(D\) has form \(\sum_{I\subseteq[m]}p_I(t)r_I(t)\), where \(r_I=\prod_{i\in I}r_i\) and \(\deg p_I+|I|\le D\) for every nonzero term. Ordinary multiplication followed by \(r_i^2=P_i\) adds at most the respective weighted degrees. The same degree rule allows any unreduced polynomial to be used for an upper estimate.

A nonzero such real analytic function \(N\) has at most \(2^mD\) distinct real zeros. To see this, form the product of all \(2^m\) signed substitutions \(r_i\mapsto\pm r_i\) in an unreduced polynomial expression for \(N\). As a polynomial expression the product is invariant under every sign change, so every radical exponent is even. Substituting \(r_i^2=P_i\) makes an ordinary polynomial in \(t\) of degree at most \(2^mD\). It is nonzero: the branch points \(x_i\pm ih_i\) of distinct profiles are all distinct, and loops around individual simple branch points realize every sign substitution as analytic continuation of the same nonzero starting germ. Each conjugate is nonzero, and so is their product. Every real zero of the positive-branch \(N\) is a zero of that polynomial. This argument does not require the radical polynomial representation to be unique.

Put \(P=\prod_i P_i\) of degree \(2m\), which is strictly positive on the real line. Since \(r_i'/r_i=(t-x_i)/P_i\), \(PN'\) has weighted degree at most \(D+2m-1\). Also \(P(\pm r_i)'\) has weighted degree at most \(2m\), using
\(P r_i'=(t-x_i)r_i\prod_{k\ne i}P_k\).

## Rolle elimination

More generally let \(H(t)=\sum_{j=1}^n N_j(t)e^{w_j(t)}\) be nontrivial, where \(w_j\) is one of the signed \(r_i\) and each \(N_j\) has weighted degree at most \(D\). Let \(B(n,D)\) be an upper bound on the number of its real roots for at most \(n\) summands. The base \(B(1,D)=2^mD\) follows from the previous paragraph. For \(n\ge2\), remove identically zero terms and choose a nonzero pivot \(N_n\). On every component of the complement of its zeros, divide \(H\) by \(N_n e^{w_n}\). The derivative is the function
\[
 \frac{e^{-w_n}}{P N_n^2}
 \sum_{j<n}
 \left[P(N_n N_j'-N_j N_n')+P N_nN_j(w_j'-w_n')\right]e^{w_j}.
\]
The numerator exponential sum has at most \(n-1\) terms and coefficient weighted degree at most \(2D+2m\). If it is identically zero, the quotient is constant on any component; real analyticity and nontriviality imply that \(H\) is globally a nonzero constant multiple of the pivot exponential, so its zeros are already bounded. Otherwise induction and Rolle give at most the numerator's zero count plus one per open component, plus the possible original zeros at the pivot's own zero positions. Thus
\[
 B(n,D)\ \le\ B(n-1,2D+2m)+2^{m+1}D+1.
\]
Every function used for this argument is real analytic on the real line; only the division step excludes the finite pivot-zero set, and the multiplier has no other real zero.

Use worst-case \(m=4,n=8,D=0\) for the original cosh combination. After \(j\) elimination steps the degree bound is \(D_j=8(2^j-1)\). The resulting bound is
\[
 16 D_7+\sum_{j=0}^{6}(32D_j+1)
 = 16\cdot1016+32\cdot960+7=46983 .
\]
The spine equation is only necessary, so counting its roots suffices and no additional Lorentz norm calibration is being assumed.

The degree bounds, nonzero norm step, degenerate derivative case, and explicit recurrence have been independently checked.
