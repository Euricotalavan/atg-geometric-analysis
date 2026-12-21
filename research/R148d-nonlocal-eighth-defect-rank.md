# R148d: four independent finite defect directions

Use the exact nonlocal eighth point of the [24-of-28 control](R148c-nonlocal-eighth-anchor-partial.md). This supplement certifies independent local movement of the four unmatched cosh rows while keeping 24 distance equalities under joint variation; the distances themselves can vary. It does not solve those remaining rows.

Use the eleven R147 state variables \(x\), with positive P half-width \(\epsilon_P\), and view \(u=(c,h_D,\delta,w)\) as external variables: the bearing cosine \(c\), prescribed old singleton height \(h_D\), width difference \(\delta=\epsilon_Q-\epsilon_P\), and open contact fraction \(w\) in the reflected P segment. The literal values are \((.9,.044,0,.5)\). In all exact equations use \(\epsilon_Q=\epsilon_P+\delta\) in the actual Q-companion construction and in its own chord equation. Use the convex combination with fraction \(w\) of the reflected P endpoints instead of their midpoint in the raw E ray formula. Include its horizontal shift \(s\) as a twelfth state variable. None of these external directions changes the target comparison retroactively or identifies two independent placements.

Let \(G=(F_{11},H)\), where \(F_{11}\) is the old R147 metric and height system and \(H\) is the three-anchor Lorentz norm residual at the eighth site. Let \(\Psi\) be the vector of four remaining P/Q cosh-wire residuals on this same state. The state derivative \(G_{(x,s)}\) is block triangular and nonsingular: \(F_{11}\) does not depend on \(s\), its \(x\) Jacobian is nonsingular by the R147 contraction, and the directed norm derivative is \(H_s>.2559\). The analytic implicit function theorem therefore eliminates \((x,s)\) near the literal solution while keeping the old seven and the three anchor wires exact. In that neighborhood the strict heights and finite E arm persist.

The checker tightens the R147 state root to an outward box of radius \(10^{-27}\) around the same rational center with a reproduced contraction. It tightens the real E root to a bracket of width below \(6\cdot10^{-12}\). At this box it encloses the full \(16\times16\) derivative \(J=D_{(x,s,u)}(G,\Psi)\). Nondegeneracy is verified using a rational preconditioner \(N\):
\[
 \|I-NJ\|_\infty < .000089 .
\]
With \(G_{(x,s)}\) already invertible, the reduced derivative of \(\Psi\) after elimination is its \(4\times4\) Schur complement and has rank four. Thus there is a local open image of the four defects around their known nonzero vector. The entire assertion includes strictly positive depths and a nonlocal second mark; this is not an emergence calculation near coincident endpoints. The preconditioner norm is about 97583, and no image is claimed to reach the fourfold zero. In particular neither this result nor the separate numerical trial paths resolve all 28 distances.

[Replay](../experiments/check-r148d-nonlocal-eighth-defect-rank-q54.mjs): `node experiments/check-r148d-nonlocal-eighth-defect-rank-q54.mjs`.
