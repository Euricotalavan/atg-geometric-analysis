import Std

/-! R540 finite arithmetic and rank identities only. No Floer-theoretic,
contact-geometric, 3-manifold, or finite-quotient existence assertion is formalized. -/
namespace R540Checks

-- The three exact-triangle dimension equations and the kernel correction.
theorem triangle_correction (m n w u v z rf rg ra delta : Int)
    (hu : u = m + w - 2 * rf)
    (hv : v = n + w - 2 * rg)
    (hz : z = m + n - 2 * ra)
    (hd : delta = n - ra - rg + rf) :
    z - (u - v) = 2 * delta := by omega

-- Arithmetic after geometric input: a nonempty centered integer interval
-- with endpoints lo, hi has odd cardinality.
theorem centered_interval_count (lo hi : Int)
    (hc : lo = -hi) (hn : lo <= hi) :
    0 < hi - lo + 1 ∧ hi - lo + 1 = 2 * hi + 1 := by omega

-- Arithmetic for the positive signed break: total corrections exhausted.
theorem positive_break_count (z r S a nu d : Int)
    (hz : z = r + nu) (hs : S - a = r - nu)
    (hc : 2 * d = z - (S - a)) : d = nu := by omega

-- Arithmetic for the other physical sign of the same nonzero break.
theorem opposite_break_count (z r S a nu d : Int)
    (hz : z = r + nu) (hs : S - a = r + nu)
    (hc : 2 * d = z - (S - a)) : d = 0 := by omega

#print axioms triangle_correction
#print axioms centered_interval_count
#print axioms positive_break_count
#print axioms opposite_break_count
end R540Checks
