import Std

/- Exact 8×8 periodic grid. Coefficient denominators are cleared; no floating point.
   Naive step r = n/d: denominator d.
   Extrapolated step τ/a² = n/d: denominator 3d.
   This checks named finite grids and time steps, not the spectral proof. -/

def checker (x y : Nat) : Int :=
  if (x + y) % 2 == 0 then 1 else -1

def lapNumerator (offset x y : Nat) : Int :=
  checker ((x + offset) % 8) y + checker ((x + 8 - offset) % 8) y
  + checker x ((y + offset) % 8) + checker x ((y + 8 - offset) % 8)
  - 4 * checker x y

def eulerFive (n d : Int) (x y : Nat) : Int :=
  d * checker x y + n * lapNumerator 1 x y

def eulerRichardson (n d : Int) (x y : Nat) : Int :=
  3 * d * checker x y + n * (4 * lapNumerator 1 x y - lapNumerator 2 x y)

def gridAll (f : Nat → Nat → Bool) : Bool :=
  (List.range 8).all (fun x => (List.range 8).all (fun y => f x y))

-- Exact boundary 1/4 and the unstable ratio 3/8.
theorem fivePointChecker :
    gridAll (fun x y => (eulerFive 1 4 x y == -4 * checker x y)
                     && (eulerFive 3 8 x y == -16 * checker x y)) = true := rfl

-- Exact boundary 3/16 and the unstable ratio 1/4, measured on the fine grid.
theorem richardsonChecker :
    gridAll (fun x y => (eulerRichardson 3 16 x y == -48 * checker x y)
                     && (eulerRichardson 1 4 x y == -20 * checker x y)) = true := rfl

#print axioms fivePointChecker
#print axioms richardsonChecker
