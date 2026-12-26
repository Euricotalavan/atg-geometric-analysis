# An actual same-recipient atoroidal companion descent has at most two steps, and a two-step row has a marked winding-two outer cable

**R602 — exact arithmetic of genuine consecutive solid-torus fillings.** Supply the actual same-recipient descent over a hypothetical nonstandard simply connected irreducible source \(Q\) of [the actual irreducible atoroidal recipient theorem](poincare-r03-an-actual-irreducible-atoroidal-cyclically-finite-su-two-abelian-recipient-retains-its-homeomorphism-type-under-every-necessary-companion-genus-step.md). Thus its actual \(SU(2)\)-abelian cyclically finite recipient \(P\) is irreducible and atoroidal, its initial true signed reduced numerator and denominator are \(a,b\) with \(b>0\), and its successive actual source-side solid-torus companion steps keep the same supplied \(P\) with the exact slope \(a/(bW_i^2)\), where \(W_i\) is the product of the first \(i\) actual windings. Mirror the entire genuine diagram if necessary so \(a>0\), and choose companion orientations with positive winding magnitudes.

The sequence has at most two genuine steps. An initial nonintegral coefficient \(b\ge2\) has at most one genuine step. If two genuine steps occur, necessarily \(b=1\), and they are both true cable steps, the outer one of winding \(2\) and the next of winding \(r\ge2\). In the genuine successive preferred meridian-longitude markings their positive cable parameters and the initial actual numerator obey
\[
       q_2\ge1,\qquad \gcd(r,q_2)=1,\qquad
       a=4rq_2+\epsilon,\qquad
       q_1=2rq_2+\epsilon,\qquad
       \epsilon\in\{1,-1\}.
\]
Here the actual first cabling equation uses sign \(-\epsilon\), and the actual second uses \(\epsilon\). In particular the original knot is an actual iterated cable (outer \((2,q_1)\)-cable of a true \((r,q_2)\)-cable) of the final genuine hyperbolic fibred knot in the same \(Q\). The actual final preferred coefficient is \(a/(4r^2)\) in reduced form, and every actual cap is the same \(P\). This is only a necessary row, not a construction of such a source or an assertion that the row occurs.

**Proof.** Use the exact [true nonintegral cable and integral braid classification](poincare-r03-every-actual-same-recipient-solid-torus-companion-step-at-a-nonintegral-slope-is-a-marked-cable-step.md) on each real step. Number steps starting with \(i=1\), set \(W_0=1\), and put \(B_i=bW_{i-1}^2\) and \(r_i=W_i/W_{i-1}\ge2\). The actual coefficient at step \(i\) is reduced \(a/B_i\), and its actual next coefficient is \(a/(B_i r_i^2)\). Each step after the first has \(B_i\ge4\), hence must have a real \(0\)-bridge cable pattern by the exact classification.

If two consecutive steps \(i,i+1\) are cable steps, use their actual positive cable parameters \(q_i,q_{i+1}\), with \(\gcd(q_i,r_i)=\gcd(q_{i+1},r_{i+1})=1\), and their genuine sign equations
\[
             a=m_i q_i+\epsilon_i
                =m_{i+1}q_{i+1}+\epsilon_{i+1},
             \qquad m_i=B_i r_i,\quad
             m_{i+1}=m_i r_i r_{i+1}.
\]
Thus \(m_i\) divides \(\epsilon_{i+1}-\epsilon_i\). Since each sign is \(1\) or \(-1\), whenever \(m_i>2\) this difference must be zero. Then the displayed true equation gives \(q_i=r_i r_{i+1}q_{i+1}\), contradicting the actual cable's \(\gcd(q_i,r_i)=1\). This rules out every consecutive cable pair with \(m_i>2\). If instead \(m_i=2\), one has \(B_i=1\) and \(r_i=2\), so \(i=1\), \(b=1\). Again the same signs would contradict coprimality, so necessarily the signs are opposite. Since all steps after the first are cables with \(B_i\ge4\), no three-step sequence is possible. If \(b\ge2\), even the first step must be a cable with \(m_1\ge4\); this excludes two steps in the initial nonintegral case.

It remains to show that a genuine first \(1\)-bridge pattern cannot be followed by the genuine second cable. In the actual first step the nonzero width is \(k\), \(1\le k\le r_1-2\), so \(r_1\ge3\). The actual basis equations in the classification (from [Hom–Lidman–Vafaee, Lemma 2.1, physical p.7](https://msp.org/agt/2014/14-6/agt-v14-n6-p21-s.pdf#page=7)) give \(b=1\), \(a=r_1t+d\), \(d\in\{k,k+1\}\subset[1,r_1-1]\), and its actual closed braid is
\[
        (\sigma_k\cdots\sigma_1)(\sigma_{r_1-1}\cdots\sigma_1)^t .
\]
The second real cable relation is \(a=r_1^2r_2 q_2+\epsilon_2\). Reducing it and the first equation modulo \(r_1\), if \(\epsilon_2=1\), then \(d=1\) and \(t=r_1r_2q_2\equiv0\bmod r_1\). In the permutation of the actual braid the full \(r_1\)-cycle then contributes the identity, and the width factor only cycles at most \(r_1-1\) of the strands. There is more than one permutation orbit; the real closure would not be a knot.

If \(\epsilon_2=-1\), then \(d=r_1-1\), which by the width range forces \(k=r_1-2\), and \(t=r_1r_2q_2-1\equiv-1\bmod r_1\). In the genuine permutation group of the actual \(r_1\) strands put \(A=s_{r_1-2}\cdots s_1\), where \(s_j\) is the adjacent transposition. The full cycle is \(D=s_{r_1-1}A\). Because the latter has order \(r_1\), the actual closure permutation is \(AD^{-1}=s_{r_1-1}\), a single transposition, with at least one fixed strand since \(r_1\ge3\). Again the real closure is not a knot. This checks both signs and uses the actual HLV braid, not an unmarked slope or an algebraic sufficient condition for existence. Thus the first genuine \(1\)-bridge row cannot precede any other step.

Consequently a two-step sequence can only be a cable pair with \(b=1,r_1=2\) and opposite signs. Writing \(r=r_2\), \(\epsilon=\epsilon_2=-\epsilon_1\), the second genuine equation is \(a=4rq_2+\epsilon\) and the first is \(a=2q_1-\epsilon\), so \(q_1=2rq_2+\epsilon\). The two actual isotopies in the two actual nested companion solid tori, in their true preferred markings, identify the real iterated cable of the actual final companion. Its final exact surgery coefficient and recipient were already supplied by the genuine same-recipient theorem; the actual denominator \(4r^2\) remains coprime to \(a\) by the displayed equation (equivalently by the prior genuine coprimalities). This proves the stated necessary two-step row and the absolute bounds on sequence length. \(\square\)
