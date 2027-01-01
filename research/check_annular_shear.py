"""Exact difference constraints for shearing an annular braid diagram.

Python 3.10+, standard library. Read JSON on stdin. See
circuits-of-an-annular-braid-diagram.md for conventions and scope.
"""

import argparse
from fractions import Fraction
from itertools import product
from math import gcd
import json
import sys


def slots(n, layer):
    delta = [0]*n
    for g in layer:
        if type(g) is not int or not 1 <= abs(g) <= n:
            raise ValueError("signed letters have magnitude 1 to n")
        i = abs(g)-1
        j = (i+1) % n
        if delta[i] or delta[j]:
            raise ValueError("swaps in one layer must be disjoint")
        delta[i] = 1
        delta[j] = -1
    return delta


def diagram(n, layers):
    """Each row gives lifted angular coordinates, in units 1/(2n)."""
    if type(n) is not int or n < 2:
        raise ValueError("need at least two moving strands")
    original = [2*i for i in range(n)]
    rows = [original]
    for layer in layers or [[]]:
        delta = slots(n, layer)
        old = rows[-1]
        move = [delta[(x//2) % n] for x in old]
        for m in (1, 2):
            rows.append([x+m*d for x, d in zip(old, move)])
    if rows[-1] != original:
        raise ValueError("not pure with zero winding on every strand")
    return rows


def graph(n, rows, k):
    """Return vertex data and edges (source, target, dt at seam, dx in grid units)."""
    nodes = []
    groups = []
    edges = []
    period = len(rows)-1
    for level, row in enumerate(rows[:-1]):
        group = {}
        for pos in sorted({x % (2*n) for x in row}, reverse=k < 0):
            group[pos] = len(nodes)
            nodes.append((level, pos))
        order = list(group)
        for x, y in zip(order, order[1:]+order[:1]):
            step = ((y-x) % (2*n) or 2*n) if k > 0 else -((x-y) % (2*n) or 2*n)
            edges.append((group[x], group[y], 0, step))
        groups.append(group)
    for l in range(period):
        for a, b in zip(rows[l], rows[l+1]):
            u = groups[l][a % (2*n)]
            v = groups[(l+1) % period][b % (2*n)]
            edges.append((u, v, int(l+1 == period), b-a))
    return nodes, groups, edges


def solve(n, count, edges, k):
    """Bellman-Ford. A negative shifted cycle is an explicit obstruction."""
    costs = [count*(2*n*dt+k*dx)-1 for _, _, dt, dx in edges]
    dist = [0]*count
    last = [-1]*count
    for _ in range(count):
        changed = None
        for j, (u, v, _, _) in enumerate(edges):
            if dist[v] > dist[u]+costs[j]:
                dist[v] = dist[u]+costs[j]
                last[v] = j
                changed = v
        if changed is None:
            assert all(dist[v] <= dist[u]+costs[j]
                       for j, (u, v, _, _) in enumerate(edges))
            return dist, None
    v = changed
    for _ in range(count):
        v = edges[last[v]][0]
    start = v
    cycle = []
    while True:
        assert last[v] >= 0
        cycle.append(last[v])
        v = edges[last[v]][0]
        if v == start:
            break
    cycle.reverse()
    assert sum(costs[j] for j in cycle) < 0
    return None, [edges[j] for j in cycle]


def positions(n, rows, groups, k, dist):
    length = len(rows)-1
    scale = len(dist)*2*n
    result = []
    for l, row in enumerate(rows[:-1]):
        time = Fraction(l, length)
        result.append([Fraction(x, 2*n) - (Fraction(dist[groups[l][x % (2*n)]], scale)
                                           + time)/k for x in row])
    return result + [result[0]]


def verify_positions(rows, result, k):
    """Independent tests of the angular chamber, crossing labels and shear speed."""
    n = len(rows[0])
    dt = Fraction(1, len(rows)-1)
    if len(result) != len(rows) or result[0] != result[-1]:
        raise ArithmeticError("seam")
    for l, row in enumerate(rows):
        for i in range(n):
            a = result[l][i]
            if l and dt+k*(a-result[l-1][i]) <= 0:
                raise ArithmeticError("nonpositive shear")
            for j in range(i):
                old = row[i]-row[j]
                new = a-result[l][j]
                q, r = divmod(old, 2*n)
                if not ((new == q) if not r else (q < new < q+1)):
                    raise ArithmeticError("crossing pattern or deck offset")


def check(n, layers, k):
    if type(k) is not int or k == 0:
        raise ValueError("nonzero integer shear required")
    rows = diagram(n, layers)
    nodes, groups, edges = graph(n, rows, k)
    dist, cycle = solve(n, len(nodes), edges, k)
    summary = {"strands": n, "layers": len(layers), "shear": k,
               "vertices": len(nodes), "edges": len(edges)}
    if cycle is None:
        result = positions(n, rows, groups, k, dist)
        verify_positions(rows, result, k)
        return {**summary, "status": "positive",
                "lifted_positions": [[str(x) for x in row] for row in result]}
    time = sum(e[2] for e in cycle)
    winding, rem = divmod(sum(e[3] for e in cycle), 2*n)
    if (rem or time+k*winding > 0 or not 1 <= time <= n or gcd(time, winding) != 1
            or n*abs(winding)+2 > len(layers)*time or abs(k)*len(layers) < n+2):
        raise ArithmeticError("inconsistent circuit")
    return {**summary, "status": "obstructed diagram",
            "time": time, "winding": winding,
            "steps": [[nodes[u], nodes[v], dt, dx] for u, v, dt, dx in cycle]}


def alternate(n):
    return list(range(1, n+1, 2)), list(range(-2, -n-1, -2))


def inverse_example(n=10):
    """Read the crossings again after the positive unit shear on an even cycle."""
    a, b = alternate(n)
    layers = [a, a, b, b]
    rows = diagram(n, layers)

    def position(i, time):
        times = [Fraction(l, 8)+Fraction(row[i], 2*n) for l, row in enumerate(rows)]
        u = time - ((time-times[0])//1)
        for l in range(8):
            if times[l] <= u < times[l+1]:
                offset = (u-times[l])/(times[l+1]-times[l])
                return (rows[l][i]+(rows[l+1][i]-rows[l][i])*offset)/(2*n)
        raise ArithmeticError("missing position")

    order = sorted(range(n), key=lambda i: position(i, 0))
    events = {}
    for l, layer in enumerate(layers):
        for g in layer:
            center = 2*abs(g)-1
            hits = [i for i in range(n) if rows[2*l+1][i] % (2*n) == center]
            assert len(hits) == 2
            time = (Fraction(2*l+1, 8)+Fraction(center, 2*n)) % 1
            events.setdefault(time, []).append((hits, 1 if g > 0 else -1))
    moves = []
    for time in sorted(events):
        layer = []
        for (i, j), sign in events[time]:
            assert (position(i, time)-position(j, time)) % 1 == 0
            a0, b0 = order.index(i), order.index(j)
            if (b0+1) % n == a0:
                a0, b0 = b0, a0
            assert (a0+1) % n == b0
            layer.append(sign*(a0+1))
            order[a0], order[b0] = order[b0], order[a0]
        moves.append(sorted(layer, key=abs))
    return moves


def determinant_example(n=10):
    a = [[Fraction(i == j) for j in range(n)] for i in range(n)]
    for i in range(n):
        a[i][(i+1) % n] = a[(i+1) % n][i] = Fraction((-1)**i)
    det = 1
    for i in range(n):
        j = next(j for j in range(i, n) if a[j][i])
        if i != j:
            a[i], a[j] = a[j], a[i]
            det *= -1
        det *= a[i][i]
        for k in range(i+1, n):
            u = a[k][i]/a[i][i]
            a[k] = [x-u*y for x, y in zip(a[k], a[i])]
    return det


def no_short_cycle(count, edges, n, k):
    """Independent check by minimum path weights, retaining nonempty diagonals."""
    inf = float("inf")
    d = [[inf]*count for _ in range(count)]
    for u, v, dt, dx in edges:
        d[u][v] = min(d[u][v], 2*n*dt+k*dx)
    for l in range(count):
        for i in range(count):
            if d[i][l] == inf:
                continue
            for j in range(count):
                d[i][j] = min(d[i][j], d[i][l]+d[l][j])
        if any(d[i][i] <= 0 for i in range(count)):
            return False
    return True


def test():
    if not __debug__:
        raise SystemExit("enable assertions for --test")
    inv = inverse_example()
    assert inv == [[-2, 7], [1, -6], [-4, 9], [3, -8], [1, -6],
                   [5, -10], [3, -8], [-2, 7], [5, -10], [-4, 9]]
    assert check(10, inv, -1)["status"] == "positive"
    for n in range(10, 63, 4):
        if n % 3:
            assert determinant_example(n) == 1
            inv = inverse_example(n)
            assert len(inv) == n and all(len(layer) == 2 for layer in inv)
            assert check(n, inv, -1)["status"] == "positive"
    for n in range(2, 21, 2):
        a, b = alternate(n)
        half = ([a, b]*n)[:n//2+1]
        result = check(n, half+half[::-1], 1)
        assert (result["time"], result["winding"]) == (1, -1)
    print("cycle family through 62 strands and ten threshold examples passed")

    accepted = denied = compare = 0
    for n, limit in [(2, 6), (3, 6), (4, 5), (5, 4)]:
        choices = []
        for mask in range(1, 2**n):
            layer = [i+1 for i in range(n) if mask & (1 << i)]
            try:
                slots(n, layer)
                choices.append(layer)
            except ValueError:
                continue
        for length in range(limit+1):
            for layers in product(choices, repeat=length):
                try:
                    rows = diagram(n, layers)
                except ValueError:
                    continue
                for k in (-2, -1, 1, 2):
                    ok = check(n, layers, k)["status"] == "positive"
                    accepted += int(ok)
                    denied += int(not ok)
                    if (accepted+denied) % 13 == 0:
                        nodes, _, edges = graph(n, rows, k)
                        assert ok == no_short_cycle(len(nodes), edges, n, k)
                        compare += 1
    print("positive", accepted, "obstructed", denied, "path checks", compare)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--test", action="store_true")
    args = parser.parse_args()
    if args.test:
        test()
    else:
        try:
            data = json.load(sys.stdin)
            print(json.dumps(check(data["strands"], data["layers"], data["shear"])))
        except (TypeError, ValueError, KeyError) as err:
            parser.error(str(err))
