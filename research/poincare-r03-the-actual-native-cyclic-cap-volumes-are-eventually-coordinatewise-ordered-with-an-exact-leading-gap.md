# The actual native cyclic cap volumes are eventually coordinatewise ordered, with an exact leading gap

Keep the hypotheses and marked notation of [the genuine fixed-numerator volume-ordering theorem](poincare-r03-the-actual-reflected-native-cyclic-caps-have-strict-fixed-numerator-volume-ordering-for-all-denominators.md). Fix the actual reflected hyperbolic parent \(E\) and degree \(m\), and set \(P=m|p|,\ Q=|q|\). Above a fixed positive lower threshold on \(P\), the genuine closed volumes strictly increase with either \(P\) or \(Q\) on its own while the other is fixed. In particular two admissible marked caps at the same degree with coordinatewise ordered absolute pairs and at least one strict inequality have different volumes, hence are not homeomorphic in either orientation. Incomparable pairs and chirality are not classified.

Let \(b>0\) be the actual rectangular cusp shape coefficient, so \(v'(0)=ib\) in the previous theorem's genuine logarithms. There are uniform relative gap formulas in this supplied parent. For fixed \(P\) and real values \(0\le Q_1<Q_2\) giving actual integer cap pairs at the endpoints, their actual volume difference is
\[
      \frac{m\pi^2 b^3(Q_2^2-Q_1^2)}
                {(P^2+b^2 Q_1^2)(P^2+b^2 Q_2^2)}
                      (1+O_E(P^{-2})).
\]
For fixed \(Q\) and allowed absolute numerators \(P_2>P_1\) at the same degree, both above threshold, the difference is
\[
      \frac{m\pi^2 b(P_2^2-P_1^2)}
                {(P_1^2+b^2 Q^2)(P_2^2+b^2 Q^2)}
                      (1+O_E(P_1^{-2})).
\]
In particular for a fixed nonzero \(p\) and fixed admissible \(Q_1<Q_2\), the first actual volume gap is
\(\pi^2 b^3(Q_2^2-Q_1^2)/(m^3|p|^4)+O_{E,p,Q_1,Q_2}(m^{-5})\). These formulas are for the supplied chart, not a new estimate of the universal constants in the Hodgson–Kerckhoff control of varying parents.

## Proof

Use the previous theorem's real analytic defect \(D(P,Q)\), with actual endpoint values supplied by the marked orbifold completion and Schläfli calculation. Its leading term in either chart is \(D_0(P,Q)=\pi^2b/(P^2+b^2Q^2)\); actual closed volume is \(m(\operatorname{Vol}(E)-D)\). Choose positive \(P\) by the slope's common sign and nonnegative \(Q\) using the actual reflected cap comparison. The analytic interpolation does not assert geometric fillings at intermediate noninteger or nonprimitive parameters.

In the first chart \(h=1/P,\ x=Q/P\in[0,1]\), one has \(D=h^2F(x)+h^4G(h,x)\), \(F(x)=\pi^2b/(1+b^2x^2)\), and \(G\) even in \(x\). At fixed \(P\), the derivative \(\partial_Q\) is \(h\partial_x\). Thus the \(Q\)-derivative error is \(O_E(h^5x)\), a relative \(O_E(P^{-2})\) of the true \(D_0\) derivative on \(x>0\), whose magnitude is bounded below by a positive parent-dependent multiple of \(h^3x\). At fixed \(Q\), \(h'=-h^2,\ x'=-xh\) under \(P\)-differentiation. The leading derivative is \(-h^3(2F+xF')\) with \(2F+xF'=2\pi^2b/(1+b^2x^2)^2>0\), bounded away from zero uniformly on \([0,1]\). The error derivative is \(O_E(h^5)\), yielding the \(P\)-derivative control also at \(x=0\).

In the second chart \(k=1/Q,\ y=P/Q\in[0,1]\) one has \(D=k^2F_\infty(y)+k^4G_\infty(k,y)\), \(F_\infty(y)=\pi^2b/(y^2+b^2)\). The actual reflection relation yields the needed parity here as well: the small solution of \(yu+v(u)=itk\) satisfies \(u(t;k,-y)=\overline{u(t;k,y)}\) for real \(t,k,y\), since \(v(\bar u)=-\overline{v(u)}\). Thus \(\Re u\) and the real analytic \(G_\infty\) are even in \(y\). By bounded second derivatives, \(\partial_yG_\infty=O_E(y)\) including near zero. At fixed \(Q\), \(\partial_P=k\partial_y\); the leading derivative is \(-2\pi^2b k^3 y/(y^2+b^2)^2\), the error \(O_E(k^5y)\). At fixed \(P\), \(k'=-k^2,\ y'=-yk\) gives leading derivative \(-2\pi^2b^3 k^3/(y^2+b^2)^2\) and error \(O_E(k^5)\), as in the predecessor. Both thus have relative error \(O_E(Q^{-2})\), hence \(O_E(P^{-2})\) on this chart.

These derivative controls agree where the genuine inverse solutions patch. In particular on \(Q>0,P>0\), both derivatives are strictly negative above the given threshold; the \(P\)-derivative remains strictly negative at \(Q=0\), and the \(Q\)-ordering from zero uses integration on \(Q>0\). Integrating the exact leading derivatives along the respective coordinate line gives the displayed gaps: the relative error is uniformly bounded by \(O_E(P^{-2})\) on the fixed-\(P\) path, and by \(O_E(P_1^{-2})\) on the increasing-\(P\) path. The exact algebraic differences of \(D_0\) yield the positive numerators in the formulas. For coordinatewise order one can integrate along two such paths in the analytic rectangle, even if its intermediate corner is not a primitive slope. Only the actual endpoints are used for Mostow. ∎
