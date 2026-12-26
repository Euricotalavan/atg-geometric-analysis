# Actual source-retaining same-colour crossing sequences have an invariant three-primary divisibility and unbounded determinant growth

## 1. A multi-chart obstruction without assuming marked retention

Consider any finite sequence of genuine same-colour full rational crossing chart replacements of one-knot simple irregular threefold presentations, with each actual recipient source an oriented integral homology sphere. Let \(N_i\) be each genuine regular closure and \(D_i=|H_1(N_i;\mathbb Z)|\), a positive odd integer. The actual full-chart determinant theorem @10:07:00.732318 UTC gives at each step
\[
 D_{i+1}=\left|3\varepsilon_i D_{A,i}-2p_i D_i\right|,
 \qquad \varepsilon_i,p_i\in\{\pm1\},
\]
where \(D_{A,i}\) is the actual active-only branch determinant of the ordinary desired crossing in the current unchanged source, and \(p_i\) is the true numerator of the complementary ordinary surgery. In particular
\[
 D_{i+1}\equiv\pm D_i\pmod3.
\]
Thus whether \(3\) divides the determinant is invariant even under arbitrarily chosen changing charts across the finite sequence; no step needs to realize its ordinary intended pseudobranch crossing as a marked knot. For instance if initially \(3\mid D_0\), this entire class of finite IHS-retaining chart sequences can never end at a disk-bounding pseudobranch, whose genuine double branch necessarily has trivial first homology. Likewise, when \(3\nmid D_0\), no such sequence can have a marked final pseudobranch whose ordinary desired determinant is divisible by three. This concerns the stated chart operations, not general covering moves.

There is also a marked congruence for a restricted family of powers. In the notation of the actual matrix theorem, \(D_i r_i\in\mathbb Z\) because rational linking on an integral torsion class has denominator dividing the order of the actual first homology. If all nonzero signed twist powers \(k_i\) are multiples of a fixed integer \(m\ge2\), then \(p_i=1+2k_i a_i=\pm1\), \(a_i\in\mathbb Z\), forces \(p_i=1\). The signed active determinant is \(D_i(1+2k_i r_i)=\varepsilon_i D_{A,i}\). Thus
\[
 D_{i+1}=\left|D_i+6k_iD_i r_i\right|\equiv\pm D_i\pmod{6m}.
\]
These are genuine sequence invariants up to sign of the indicated residue, not exact equality of the three-primary valuation.

## 2. Actual unmarked source-preserving determinant inflation

Supply now a closed irreducible simply connected oriented source \(Q\) with an actual simple irregular threefold knot presentation whose actual ramification \(B\) is local (contained in a genuine ball, not necessarily disk-bounding). No assertion that the supplied \(Q\) is a known sphere is required. Write \(J\) for the actual pseudobranch and \(D=|H_1(\Sigma_2(Q,J);\mathbb Z)|\).

There is a genuine ordinary desired pseudobranch crossing, supported in a small ball away from \(B\), whose active-only result is \(J\) with a local trefoil summand. Indeed take a tiny actual trivial subarc ball on \(J\) away from \(B\). A trefoil realized by the two-strand braid with three equal crossings becomes the unknot by switching one crossing to the opposite sign: the braid exponent changes from three to one. Cutting a short actual closure arc away from the switched crossing gives an ordinary long-trefoil representative with one physical crossing change to a trivial proper arc. Equivalently one may use the explicit trivial arc after canceling the opposite braid crossings and sliding its remaining kink off. The isotopies can fix the boundary collar of the long arc. Place that unknotted **before** arc, identified with the true given trivial subarc by a boundary-relative ball isotopy, into the supplied subarc ball, transport the remaining physical crossing disk, and prescribe its crossing back toward the trefoil. This is a genuine crossing in fixed \(Q\) with the after knot \(J\# T(2,3)\) in the stated ball. Its true double branched cover is \(N\# L(3,1)\) up to orientation, by cutting on the actual connected-sum sphere meeting the knot in two branch points and capping its lifted balls. Hence its active-only determinant is \(D_A=3D\).

Apply the independently reviewed actual merely-local-ramification source-retention theorem @09:44:57.988122 UTC (the class of local-\(B\) presentations is closed under the source-retaining choice of each genuine desired crossing). It constructs a genuine final same-colour chart for this ordinary crossing, localizes its complementary core and adjusts the framing so that the actual simultaneous replacement retains the old unmarked \(Q\) and leaves its new ramified knot local. It preserves the ordinary intended crossing in fixed \(Q\) as the **active-only** operation, but it does not automatically compare the full-chart new pseudobranch with that ordinary knot. The actual complementary numerator has \(p=\pm1\). The exact determinant theorem therefore computes the full simultaneous recipient's genuine regular closure determinant:
\[
 D'=|3\varepsilon(3D)-2Dp|=|9\varepsilon-2p|D\in\{7D,11D\}.
\]
In particular the simultaneous replacement really changes the determinant, retains the actual source up to homeomorphism, and cannot have retained the desired ordinary trefoil insertion as its marked pseudobranch (that determinant would be \(3D\)).

The construction may be repeated on the **current** new actual pseudobranch since \(B'\) remains genuinely local and the source stays the same simply connected irreducible \(Q\). Thus there exists an actual sequence of one-knot presentations with this same unmarked source, each with actual local ramification, whose \(n\)-th regular determinant is \(7^{u_n}11^{v_n}D\) for some nonnegative integers \(u_n+v_n=n\); it is at least \(7^nD\). Each step is a chosen genuine unmarked source-retaining chart; no assertion is made that the ramification stays disk-bounding, that the intended local trefoil summands actually occur in the full-chart pseudobranch, or that other changes cannot decrease determinant.

This also separates two different issues. A genuine single source-retaining chart, and therefore such a multi-chart sequence, can change the unmarked determinant by arbitrarily large factors. Nevertheless the residue invariant in §1 can forbid a prescribed marked final knot for **every** such sequence. In particular for \(3\nmid D\), the ordinary desired local trefoil insertion of §2 is impossible as the final marked outcome of any finite sequence of these IHS-retaining charts. This is a precise multistep obstruction, not a global recognition theorem or a restriction on arbitrary covering equivalences.