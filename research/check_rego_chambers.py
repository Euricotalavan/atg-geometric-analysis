"""Exact descending posts in a supplied tetrahedral height region.

The input must be a genuine tetrahedralization with affine height in
each cell. The code does not certify that global geometric promise. Open
paths may cross only internal unblocked faces. Positive answers contain
rational barycentric points, negative ones contain dual upper bounds.
"""

import argparse
from collections import defaultdict
from fractions import Fraction
from heapq import heappop, heappush
from itertools import combinations, permutations, product
import json

from check_rego_trees import rational, require


class Region:
    def __init__(self, data):
        self.h = [rational(x) for x in data["heights"]]
        self.cells = [tuple(sorted(t)) for t in data["cells"]]
        self.low = []
        faces = defaultdict(list)
        require(len(set(self.cells)) == len(self.cells), "repeated cell")
        for i, t in enumerate(self.cells):
            require(len(t) == len(set(t)) == 4 and
                    all(type(a) is int and 0 <= a < len(self.h) for a in t),
                    "bad cell vertices")
            lo, hi = self.span(t)
            require(lo < hi, "constant height on a tetrahedron")
            self.low.append(lo)
            for f in combinations(t, 3):
                faces[f].append(i)
        walls = {tuple(sorted(f)) for f in data["walls"]}
        require(walls <= faces.keys(), "a wall is not a face")
        self.edges = [dict() for _ in self.cells]
        for f, incident in faces.items():
            require(len(incident) <= 2, "more than two cells at a face")
            if len(incident) == 2 and f not in walls:
                i, j = incident
                self.edges[i][j] = self.edges[j][i] = f
        self.top = data["start"]
        self.bottom = data["end"]
        self.inlet = set(data["first"])
        self.outlet = set(data["last"])
        for v, ports in ((self.top, self.inlet), (self.bottom, self.outlet)):
            require(type(v) is int and 0 <= v < len(self.h), "bad endpoint")
            require(all(type(i) is int and 0 <= i < len(self.cells)
                        and v in self.cells[i] for i in ports), "bad endpoint cells")
        require(self.h[self.top] > self.h[self.bottom], "end must be lower")

    def span(self, simplex):
        z = [self.h[v] for v in simplex]
        return min(z), max(z)

    def point(self, simplex, z):
        """Strictly positive rational barycentric coordinates at height z."""
        avg = sum(self.h[v] for v in simplex) / len(simplex)
        if z == avg:
            return {str(v): str(Fraction(1, len(simplex))) for v in simplex}
        pick = min if z < avg else max
        tip = pick(simplex, key=self.h.__getitem__)
        weight = (z-self.h[tip]) / (avg-self.h[tip])
        require(0 < weight < 1, "height misses relative interior")
        return {str(v): str(weight/len(simplex) + (1-weight if v == tip else 0))
                for v in simplex}

    def solve(self):
        bound = [None] * len(self.cells)
        prev = {}
        queue = []

        def improve(i, z, parent):
            if self.low[i] < z and (bound[i] is None or z > bound[i]):
                bound[i], prev[i] = z, parent
                heappush(queue, (-z, i))

        for i in self.inlet:
            improve(i, self.h[self.top], None)
        while queue:
            neg, i = heappop(queue)
            if -neg != bound[i]:
                continue
            if i in self.outlet and bound[i] > self.h[self.bottom]:
                path = []
                while i is not None:
                    path.append(i)
                    i = prev[i]
                return self.witness(path[::-1], bound)
            for j, f in self.edges[i].items():
                a, b = self.span(f)
                if a < bound[i]:
                    improve(j, min(b, bound[i]), i)
        return {"upper": [str(z) if z is not None else None for z in bound]}

    def witness(self, path, bound):
        """Work upwards, retaining strict slack at each nonhorizontal face."""
        z = self.h[self.bottom]
        points = [{str(self.bottom): "1"}]
        for k in range(len(path)-1, -1, -1):
            j = path[k]
            if k == 0:
                t = self.h[self.top]
                cross = {str(self.top): "1"}
            else:
                i = path[k-1]
                f = self.edges[i][j]
                a, b = self.span(f)
                t = a if a == b else (max(z, a) + min(b, bound[i]))/2
                cross = self.point(f, t)
            require(z < t, "missing strict slack")
            points.extend([self.point(self.cells[j], (z+t)/2), cross])
            z = t
        return {"path": path, "points": points[::-1]}

    def verify(self, answer):
        if "path" in answer:
            path, points = answer["path"], answer["points"]
            require(path and path[0] in self.inlet and path[-1] in self.outlet,
                    "wrong endpoint ports")
            support = [(self.top,)]
            for k, i in enumerate(path):
                require(type(i) is int and 0 <= i < len(self.cells), "bad path index")
                if k:
                    require(i in self.edges[path[k-1]], "forbidden face")
                    support.append(self.edges[path[k-1]][i])
                support.append(self.cells[i])
            support.append((self.bottom,))
            require(len(points) == len(support), "wrong point count")
            previous = None
            for p, simplex in zip(points, support):
                require(set(p) == {str(v) for v in simplex}, "wrong barycentric support")
                weights = {int(v): rational(x) for v, x in p.items()}
                require(min(weights.values()) > 0 and sum(weights.values()) == 1,
                        "not in the relative interior")
                z = sum(self.h[v]*x for v, x in weights.items())
                require(previous is None or z < previous, "nondecreasing segment")
                previous = z
        else:
            upper = [rational(x) if x is not None else None for x in answer["upper"]]
            require(len(upper) == len(self.cells), "missing upper bounds")
            for i in self.inlet:
                start = self.h[self.top]
                if self.low[i] < start:
                    require(upper[i] is not None and upper[i] >= start, "missed start")
            for i, u in enumerate(upper):
                if u is None:
                    continue
                require(i not in self.outlet or u <= self.h[self.bottom],
                        "unblocked end")
                for j, f in self.edges[i].items():
                    lo, hi = self.span(f)
                    if lo < u and self.low[j] < min(u, hi):
                        require(upper[j] is not None and upper[j] >= min(u, hi),
                                "upper bounds do not propagate")


def tilted_prism(kind):
    """Grid in [-1,6] x [-2,2] with the strip graph as the middle layer."""
    xy = list(product(range(-1, 7), range(-2, 3)))
    n = len(xy)
    ids = {p: i for i, p in enumerate(xy)}
    f = [0, 4, 2, 5, 1, 3]
    g = {-1: Fraction(1, 7), 0: 0, 1: Fraction(1, 3)}
    mid = [f[max(0, min(5, x))] + g[max(-1, min(1, y))] for x, y in xy]
    heights = [-1]*n + list(map(str, mid)) + [7]*n
    cells, walls = [], []
    for x, y in product(range(-1, 6), range(-2, 2)):
        a, b = ids[x, y], ids[x+1, y]
        c, d = ids[x, y+1], ids[x+1, y+1]
        for tri in ([a, b, d], [a, c, d]):
            sheet = 0 <= x < 5 and -1 <= y < 1
            if (sheet or kind == "sealed" or
                    (kind == "high" and (x, y) != (1, -2))):
                walls.append([v+n for v in tri])
            for layer in (0, n):
                i, j, k = sorted(v+layer for v in tri)
                cells.extend([[i, j, k, k+n], [i, j, j+n, k+n], [i, i+n, j+n, k+n]])
    start = ids[2, 0]+n
    end = ids[2, 0] if kind == "base" else ids[4, 0]+n
    first = [i for i, t in enumerate(cells) if start in t and min(t) < n]
    last = [i for i, t in enumerate(cells) if end in t and
            (kind == "base" or min(t) >= n)]
    return {"heights": heights, "cells": cells, "walls": walls,
            "start": start, "end": end, "first": first, "last": last}


def brute_grid(region):
    """Independent search at integer sixths via all simple cell paths."""
    start = int(region.h[region.top]*6)
    end = int(region.h[region.bottom]*6)

    def descend(i, current, visited):
        if current <= end:
            return False
        if i in region.outlet:
            return True
        for j, f in region.edges[i].items():
            if j in visited:
                continue
            bottom, top = [int(z*6) for z in region.span(f)]
            choices = [bottom] if bottom == top else range(bottom+1, top)
            if any(end < z < current and descend(j, z, visited | {j}) for z in choices):
                return True
        return False

    return any(descend(i, start, {i}) for i in region.inlet)


def cubes():
    """All nonzero small integral linear heights and all internal wall sets."""
    cells = [[0, a, a+b, 7] for a, b, _ in permutations((1, 2, 4))]
    faces = sorted([sorted(set(i) & set(j)) for i, j in combinations(cells, 2)
                    if len(set(i) & set(j)) == 3])
    count = success = 0
    for weights in product((-1, 0, 1), repeat=3):
        if not any(weights):
            continue
        heights = [sum(w for k, w in enumerate(weights) if v & (1 << k))
                   for v in range(8)]
        for mask in range(1 << len(faces)):
            walls = [f for i, f in enumerate(faces) if mask & (1 << i)]
            # Use a high and a low vertex in the chosen entry and exit cells.
            data = {"heights": heights, "cells": cells, "walls": walls,
                    "start": max(cells[0], key=heights.__getitem__),
                    "end": min(cells[3], key=heights.__getitem__),
                    "first": [0], "last": [3]}
            if heights[data["start"]] <= heights[data["end"]]:
                data["first"], data["last"] = [3], [0]
                data["start"] = max(cells[3], key=heights.__getitem__)
                data["end"] = min(cells[0], key=heights.__getitem__)
            region = Region(data)
            ans = region.solve()
            region.verify(ans)
            direct = brute_grid(region)
            require(("path" in ans) == direct, (data, ans))
            success += direct
            count += 1
    return count, success


def replay():
    for key in ("base", "bowl", "sealed", "high"):
        mesh = tilted_prism(key)
        region = Region(mesh)
        answer = region.solve()
        region.verify(answer)
        require(("path" in answer) == (key in ("base", "bowl")), key)
        print(key, len(region.cells), "cells,", len(mesh["walls"]), "walls,",
              len(answer.get("path", [])), "cells in witness")
    print("Cube instances, feasible:", cubes())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", nargs="?", help="JSON region and endpoint ports")
    parser.add_argument("--example", choices=["base", "bowl", "sealed", "high"])
    parser.add_argument("--verify", help="check an answer for the given region")
    args = parser.parse_args()
    if args.example:
        if args.input or args.verify:
            parser.error("use --example alone")
        print(json.dumps(tilted_prism(args.example)))
    elif args.input:
        with open(args.input, encoding="utf-8") as f:
            mesh = Region(json.load(f))
        if args.verify:
            with open(args.verify, encoding="utf-8") as f:
                mesh.verify(json.load(f))
            print("Verified")
        else:
            result = mesh.solve()
            mesh.verify(result)
            print(json.dumps(result, indent=2))
    elif args.verify:
        parser.error("--verify needs a JSON region")
    else:
        replay()
