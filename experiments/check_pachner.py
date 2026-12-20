"""Finite certificate; verifies face data, not the topology theorem."""
from itertools import product, combinations

K = {frozenset(x) for x in product((0,4),(1,5),(2,6),(3,7))}
V = set(range(8))
assert len(K) == 16
assert all(sum(v in t for t in K) == 8 for v in V)
assert all(sum(set(e) <= t for t in K) in (0,4) for e in combinations(V,2))

moves = [((4,5,6),(7,3)), ((4,5),(7,2,3)), ((4,6),(7,1,3)),
         ((4,),(7,1,2,3)), ((5,6),(7,0,3)), ((5,),(7,0,2,3)), ((6,),(7,0,1,3))]
def boundary(s):
    return [s-{v} for v in s]

counts = [len(K)]
for sigma, tau in moves:
    s, u = frozenset(sigma), frozenset(tau)
    assert not s & u and len(s)+len(u)==5
    old = {t for t in K if s <= t}
    assert old == {s | f for f in boundary(u)}
    assert not any(u <= t for t in K)
    K = (K-old) | {u | f for f in boundary(s)}
    counts.append(len(K))
assert K == set(boundary(frozenset([0,1,2,3,7])))
assert counts == [16,17,16,15,12,11,8,5]
print('PASS:', ' -> '.join(map(str,counts)))
