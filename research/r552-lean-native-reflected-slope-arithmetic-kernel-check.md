# R552 Lean native reflected slope arithmetic kernel check

The exact bounded arithmetic underpinning the [actual hyperbolic native finite-slope screen](poincare-r03-an-actual-hyperbolic-native-exterior-of-the-isolated-involution-survivor-has-no-nonmeridional-finite-slope.md) is formally checked in [R552NativeSlope.lean](R552NativeSlope.lean).

The first theorem accepts positive natural magnitudes \(a,b\) and the distance hypothesis \(2(ab)\le3\); it proves \(a=b=1\). The second checks the signed integral determinant \(p(-q)-pq=-2pq\). These are the arithmetic steps only. The actual peripheral slope geometry, the Boyer–Zhang finite-distance theorem, and the native reciprocal-filling exclusion remain the separate mathematical proof; none is claimed as Lean formalized.

Compiler: Lean 4.19.0, x86_64-unknown-linux-gnu, commit 6caaee842e94 (Release). Imported only Std.Tactic. The exact accepted text was checked twice using `lean --stdin`, each with exit code zero. No filesystem output was needed. SHA256 of the exact source bytes: 2898a01049a2c7b51992de6c4632de6663972598f9efa383d1d53eddc7fd691a.

```
'R552NativeSlope.reflectedFiniteSlopeMagnitudes' depends on axioms: [propext, Classical.choice, Quot.sound]
'R552NativeSlope.reflectedSlopeDeterminant' depends on axioms: [propext, Quot.sound]
```

These are standard Lean axioms; neither theorem depends on sorryAx or an additional asserted theorem. The checks do not formalize a topological recognition theorem.
