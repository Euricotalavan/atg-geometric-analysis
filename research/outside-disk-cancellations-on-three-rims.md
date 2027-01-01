# Outside disk cancellations on three rims

Take the hypotheses of [six contacts with disk regions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/six-contacts-on-three-rims-with-disk-regions.md), **omitting** the assumption on the first homology of $Y$. In particular there is a ball on the marked side after capping the spares, at least one marked section, one physical interval per rim on each side, an incompressible punctured sphere in the old exterior and only disk regions separated by arcs on every regular page in saddle position.

**Claim.** The outside summand $Y$ has genus at most one. When $Y$ is nontrivial its first homology is therefore nonzero and the cited disk theorem applies. In particular a nontrivial integral homology sphere cannot occur on the outside in these hypotheses.

## Actual cancellations

Write $C$ for the punctured $Y$. Its three-interval exterior is a genus-three handlebody by the disk products and saddle blocks. Each row is a count of actual slots on three physical intervals. The search below gives, after a permutation of coordinates, two **outside** disks with rows
$$
                        (1,1,0),\qquad (u,v,1).
$$
They can be taken disjoint since they are regular page disks. Their attaching data must be used geometrically.

Restore the third interval tube as a two-handle. Its attaching circle crosses the second disk just once and misses the first disk. Thus it cancels the handle dual to the second disk, leaving the first disk in a genus-two handlebody. Now restore the second tube. Its circle still crosses the first disk once, leaving a solid torus. For the cancellation, cut on the dual disk. The remainder of the attaching circle joins the disk faces by a boundary arc. A thickening of the two faces and this arc is a disk on the boundary, so the pair is absorbed in a collar. This preserves the other disk in the first cancellation. Compare the [geometric cancellation argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4d3034a2874694af8869a005ca26fc2d22fb5413/research/deleting-intervals-at-a-summand-sphere.md#2-the-geometric-cancellations).

After adjoining the missing ball and the remaining interval tube on the other side of that torus, we have a genus-one splitting of $Y$. This inference uses the individual single crossings. A rank condition on row spans would be insufficient.

## Exact check before any outside order exclusion

Use the [pinned checker](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/check_three_rim_disks.py) and the [proof of coverage](https://github.com/Euricotalavan/atg-geometric-analysis/blob/62e5712b5824534bed2399990c8590ac0f97f76e/research/six-contacts-on-three-rims-with-disk-regions.md#3-exact-search). Its degree bounds, rotation normalization, disk counts, gap tests, **inside** primitivity and section constraints are all independent of $H_1(Y)$. In particular the existence of the section vectors comes from the actual marked ball. The first use of the outside group order is a call to `order(C)` after these tests. Insert the following check at that call, retaining the original return value. To run, save the linked checker as `check_three_rim_disks.py` and run the following Python 3.10+ code in the same directory.

```python
from itertools import permutations
from collections import Counter
import check_three_rim_disks as m

counts = Counter()
original = m.order

def inspect(rows):
    # Keep a. Remove c using its disk, then b using the first disk.
    m.check(any((u[a], u[b], u[c]) == (1, 1, 0) and v[c] == 1
                for a, b, c in permutations(range(3))
                for u in rows for v in rows), rows)
    result = original(rows)
    if result == 1:
        m.check({(1, 0, 1), (0, 1, 1)} <= rows, rows)
    counts[result] += 1
    return result

m.order = inspect
m.main(False)
print(dict(counts))
```

The check succeeds on all 48 calls. The counts by order, with zero for infinite order, are

| Order | 0 | 1 | 2 | 3 |
|:---|---:|---:|---:|---:|
| Calls | 24 | 16 | 4 | 4 |

The 16 order-one walks consist of twelve of degrees $(1,1,3)$ and four of degrees $(2,2,3)$. Each has both $(1,0,1)$ and $(0,1,1)$ on the outside. They therefore give $S^3$ by the two cancellations and the order of homology. These walks need no inside band certificate. The claim follows.
