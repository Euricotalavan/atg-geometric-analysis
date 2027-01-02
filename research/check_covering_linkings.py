"""Covering linkings from a marked pure braid or one-heavy traces.

Python 3.10+, SymPy 1.12+. See reading-heavy-coefficients-in-the-free-cover.md.
Input is a single JSON object on stdin. The topological hypotheses are external.
"""

import argparse
from collections import Counter
from itertools import product
import json
from math import gcd
import random
import sys

import sympy as sp


t = sp.Symbol("t")


def inverse(w):
    return tuple(-i for i in reversed(w))


def reduced(*parts):
    stack = []
    for w in parts:
        for i in w:
            if stack and stack[-1] == -i:
                stack.pop()
            else:
                stack.append(i)
    return tuple(stack)


def ex(w, i):
    return w.count(i) - w.count(-i)


def power(i, a):
    return (i if a > 0 else -i,) * abs(a)


def longitudes(n, braid):
    """Follow based conjugators through crossings, then remove self turns."""
    strands = [(i, ()) for i in range(1, n+1)]
    for g in braid:
        if type(g) is not int or not 1 <= abs(g) < n:
            raise ValueError("bad signed Artin generator")
        pos = abs(g) - 1
        (i, a), (j, b) = strands[pos:pos+2]
        if g > 0:
            b = reduced(a, (i,), inverse(a), b)
        else:
            a = reduced(b, (-j,), inverse(b), a)
        strands[pos:pos+2] = [(j, b), (i, a)]
    if any(i != k for k, (i, _) in enumerate(strands, start=1)):
        raise ValueError("braid must be pure")
    return {i: reduced(a, power(i, -ex(a, i))) for i, a in strands}


def derivative(w, degrees, labels):
    """Coefficients of a crossed homomorphism, with final exponent."""
    seen = {i: Counter() for i in labels}
    pos = 0
    for letter in w:
        i = abs(letter)
        if letter < 0:
            pos -= degrees[i]
        if i in seen:
            seen[i][pos] += 1 if letter > 0 else -1
        if letter > 0:
            pos += degrees[i]
    return [sum((a*t**k for k, a in seen[i].items() if a), sp.S.Zero)
            for i in labels], pos


def at_one(mat):
    return mat.applyfunc(lambda x: x.subs(t, 1))


def exact_solve(rows, unknown, fixed):
    """Solve rows[:,unknown] * C = -rows[:,fixed] over Q(t).

    Select a square block of full rank at t=1 and use the other rows to
    test consistency. Also works with no variables or no equations.
    """
    a = rows[:, :unknown]
    b = -rows[:, unknown:unknown+fixed]
    piv = list(at_one(a).T.rref()[1])
    if len(piv) != unknown:
        raise ValueError("required column rank at t=1 fails")
    left = sp.zeros(unknown, rows.rows)
    for i, j in enumerate(piv):
        left[i, j] = 1
    if unknown:
        left = (left*a).inv(method="DM") * left
    sol = (left*b).applyfunc(sp.cancel)
    residual = (a*sol-b).applyfunc(sp.cancel)
    for i in range(residual.rows):
        for j in range(fixed):
            if residual[i, j]:
                coeff = sp.eye(rows.rows)[i, :] - a[i, :]*left
                coeff = coeff.applyfunc(sp.cancel)
                return None, {"column": j, "row": i, "combination": list(coeff),
                              "residual": residual[i, j]}
    return sol, None


def degrees_from_rows(words, unknown, marked):
    labels = unknown + marked[:1]
    mat = sp.Matrix(len(words), len(labels),
                    lambda i, j: ex(words[i], labels[j]))
    sol, fail = exact_solve(mat, len(unknown), 1)
    if fail:
        return None, fail
    result = dict.fromkeys(marked, 0)
    result[marked[0]] = 1
    for i, symbol in enumerate(unknown):
        value = sol[i, 0]
        if not value.is_Integer:
            raise ValueError("nonintegral covering degree")
        result[symbol] = int(value)
    return result, None


def parse(data):
    n = data["strands"]
    if type(n) is not int or n < 2:
        raise ValueError("at least two strands required")
    symbols = list(range(1, n+1))
    marked = [data["anchor"], *data["sections"]]
    if (len(marked) < 2 or any(type(i) is not int or i not in symbols for i in marked)
            or len(set(marked)) != len(marked)):
        raise ValueError("need one anchor and distinct additional sections")
    rest = [i for i in symbols if i not in marked]
    if ("braid" in data) == ("traces" in data):
        raise ValueError("give the braid or the traces")
    raw = longitudes(n, data["braid"]) if "braid" in data else None
    if "slopes" in data:
        if raw is None or "units" in data:
            raise ValueError("full input requires the braid and no units table")
        slopes = {int(i): tuple(v) for i, v in data["slopes"].items()}
        if set(slopes) != set(rest) or len(slopes) != len(data["slopes"]):
            raise ValueError("give slopes on exactly the unmarked strands")
        if any(type(a) is not int or type(m) is not int or m < 1 or gcd(a, m) != 1
               for a, m in slopes.values()):
            raise ValueError("expected primitive [a,m] with m positive")
        units = {i: a for i, (a, m) in slopes.items() if m == 1}
    else:
        slopes = None
        units = {int(k): v for k, v in data["units"].items()}
        if (not units.keys() <= set(rest) or len(units) != len(data["units"])
                or any(type(a) is not int for a in units.values())):
            raise ValueError("invalid unit table")
    heavy = [i for i in rest if i not in units]
    if raw is None:
        traces = {int(i): tuple(w) for i, w in data["traces"].items()}
        if (set(traces) != set(rest) or len(traces) != len(data["traces"])
                or any(type(l) is not int or abs(l) not in set(symbols)-set(heavy)
                       for w in traces.values() for l in w)):
            raise ValueError("one trace per unmarked strand over nonheavy letters required")
    else:
        traces = {i: reduced(l for l in raw[i] if abs(l) not in heavy) for i in rest}
    if any(ex(traces[i], i) for i in units):
        raise ValueError("nonzero longitude self exponent")
    return marked, rest, units, heavy, traces, raw, slopes


def solve_derivatives(words, unknown, marked, degrees):
    labels = unknown + marked[1:]
    rows = []
    for w in words:
        row, total = derivative(w, degrees, labels)
        if total:
            raise ArithmeticError("residual time degree")
        rows.append(row)
    matrix = sp.Matrix(len(rows), len(labels), lambda i, j: rows[i][j])
    return exact_solve(matrix, len(unknown), len(marked)-1)


def encode_fail(fail, labels, fixed):
    return {"obstructed_column": fixed[fail["column"]],
            "residual_row": labels[fail["row"]],
            "combination": [str(x) for x in fail["combination"]],
            "value": str(fail["residual"])}


def integral_laurent(value):
    numer, denom = sp.fraction(sp.cancel(value))
    d = sp.Poly(denom, t)
    return len(d.terms()) == 1 and all(
        (a / d.LC()).is_Integer for a in sp.Poly(numer, t).all_coeffs())


def check(data):
    marked, rest, units, heavy, traces, raw, slopes = parse(data)
    anchor = marked[0]
    extra = marked[1:]
    order = sorted(units) + heavy
    words = [reduced(power(i, units.get(i, 0)), traces[i]) for i in order]
    base = {"row_labels": order, "section_columns": extra}
    deg, stop = degrees_from_rows(words, sorted(units), marked)
    full = None
    if slopes is not None:
        full = [reduced(power(i, slopes[i][0]), raw[i]*slopes[i][1]) for i in rest]
        big = sp.Matrix(len(rest), len(rest), lambda i, j: ex(full[i], rest[j]))
        if abs(big.det()) != 1:
            raise ValueError("unmarked filling matrix is not unimodular")
        actual, fail = degrees_from_rows(full, rest, marked)
        if fail:
            raise ArithmeticError("unexpected inconsistent full system")
        base["full_degrees"] = actual
        if any(derivative(raw[j], actual, [])[1] for j in extra):
            raise ValueError("an extra section has nonzero winding around the anchor")
        if bool(stop) != any(actual[i] for i in heavy):
            raise ArithmeticError("full and deleted winding tests disagree")
    if stop:
        return {**base, "status": "winding obstruction",
                **encode_fail(stop, order, [anchor])}
    deg.update(dict.fromkeys(heavy, 0))
    if raw and any(derivative(raw[j], deg, [])[1] for j in extra):
        raise ValueError("an extra section has nonzero winding around the anchor")
    if full is not None and deg != actual:
        raise ArithmeticError("covering degree mismatch")
    base["degrees"] = deg
    solution, fail = solve_derivatives(words, sorted(units), marked, deg)
    if full is not None:
        coeff, why = solve_derivatives(full, rest, marked, deg)
        if why:
            raise ArithmeticError("full derivative system unexpectedly inconsistent")
        labels = rest + marked
        values = coeff.col_join(sp.zeros(1, len(extra))).col_join(sp.eye(len(extra)))

        def read_word(w):
            d, _ = derivative(w, deg, labels)
            return [sp.cancel(v) for v in sp.Matrix([d])*values]

        for i, w in raw.items():
            if any(read_word((i,) + w + (-i,) + inverse(w))):
                raise ValueError("a meridian commutator fails the covering calculation")
        base["section_longitudes"] = {i: [str(sp.expand(v)) for v in read_word(raw[i])] for i in extra}
        cores = {i: [sp.cancel(-v/slopes[i][1]) for v in read_word((i,))] for i in heavy}
        if any(not integral_laurent(w) for row in [*cores.values(), *coeff.tolist()]
               for w in row):
            raise ValueError("expected integral Laurent polynomial")
        base["core_polynomials"] = {i: [str(sp.expand(w)) for w in v] for i, v in cores.items()}
        if bool(fail) != any(any(v) for v in cores.values()):
            raise ArithmeticError("full and deleted coefficient tests disagree")
    if fail:
        return {**base, "status": "covering obstruction",
                **encode_fail(fail, order, extra)}
    return {**base, "status": "all tested coefficients zero",
            "unit_coefficients": {i: [str(w) for w in solution[j, :]]
                                  for j, i in enumerate(sorted(units))}}


def test():
    if not __debug__:
        raise SystemExit("enable assertions for --test")
    assert integral_laurent(t**-2-5*t) and not integral_laurent(1/(t+1))
    assert not integral_laurent(t/3) and integral_laurent(0)
    small = {"strands": 2, "anchor": 1, "sections": [2], "braid": [], "slopes": {}}
    assert check(small)["core_polynomials"] == {}
    try:
        check({**small, "braid": [1, 1]})
    except ValueError as e:
        assert "winding" in str(e)
    else:
        raise AssertionError("linked marked pair accepted")
    comm = (1, 1, 2, 2, -1, -1, -2, -2)
    double = (1, 1, 2, 3, 3, 2, -1, -1, -2, -3, -3, -2)
    data = {"strands": 5, "anchor": 1, "sections": [2],
            "braid": (3, 4) + double + (-4, -3) + comm,
            "slopes": {3: [1, 1], 4: [1, 2], 5: [-1, 2]}}
    raw = longitudes(5, data["braid"])
    assert raw[4] == raw[5]
    assert all(not ex(w, i) for w in raw.values() for i in raw)
    result = check(data)
    assert result["status"] == "covering obstruction"
    assert sp.cancel(sp.sympify(result["core_polynomials"][4][0]) - (t-1)) == 0
    assert sp.cancel(sp.sympify(result["core_polynomials"][5][0]) - (1-t)) == 0
    assert sp.cancel(sp.sympify(result["section_longitudes"][2][0]) - (t-2+1/t)) == 0
    simple = {k: v for k, v in data.items() if k not in ("braid", "slopes")}
    simple.update({"traces": {3: [-3, -1, 3, 1, -2, -1, -3, 1, 3, 1, 2, -1],
                              4: [-3, -2, 1, 2, -1, 3], 5: [-3, -2, 1, 2, -1, 3]},
                   "units": {3: 1}})
    for value in (check(simple)["value"], result["value"]):
        assert sp.cancel(sp.sympify(value) - (t-1)) == 0
    zero = check({**data, "braid": comm})
    assert zero["core_polynomials"] == {4: ["0"], 5: ["0"]}
    assert zero["status"] == "all tested coefficients zero"
    partial = {"strands": 4, "anchor": 1, "sections": [2, 3], "units": {},
               "traces": {4: [-3, 1, 3, -1]}}
    assert check(partial)["obstructed_column"] == 3
    assert check({**partial, "traces": {4: [1]}})["status"] == "winding obstruction"
    inconsistent = {"strands": 5, "anchor": 1, "sections": [2], "units": {3: 0},
                    "traces": {3: [], 4: [-2, 1, 2, -1, 3], 5: [3]}}
    assert check(inconsistent)["status"] == "covering obstruction"
    print("marked examples passed")

    pair = data["braid"][:-len(comm)]
    n = 0
    for sign, a, q, has_comm, has_double in product(
            [1, -1], [1, -1], [2, 3, 5], [False, True], [False, True]):
        bc = pair if has_double else ()
        if sign < 0:
            bc = inverse(bc)
        if has_comm:
            bc += comm
        d = check({**data, "braid": bc, "slopes": {3: [a, 1], 4: [1, q], 5: [-1, q]}})
        A = sp.sympify(d["core_polynomials"][4][0])
        B = sp.sympify(d["core_polynomials"][5][0])
        W = sp.sympify(d["section_longitudes"][2][0])
        assert sp.expand(A+B) == 0
        assert (A != 0) == has_double
        assert (W != 0) == has_comm
        assert sp.expand(A - ((t-1)*sign if has_double else 0)) == 0
        assert sp.expand(W - (a*(t-2+1/t) if has_comm else 0)) == 0
        n += 1
    print("parametric surgery cases", n)

    rng = random.Random(732)
    tested = 0
    for _ in range(160):
        labels = [1, 2, 3]
        deg = {i: rng.randrange(-2, 3) for i in labels}
        w = tuple(rng.choice((-3, -2, -1, 1, 2, 3)) for _ in range(rng.randrange(16)))
        d, level = derivative(w, deg, labels)
        assert sp.expand(sum(c*(t**deg[i]-1) for i, c in zip(labels, d))) == t**level-1
        # Independent evaluation in the semidirect product, at t=2.
        v = {i: rng.randrange(-6, 7) for i in labels}
        inverse_values = {-i: -sp.Integer(2)**(-deg[i])*v[i] for i in labels}
        value = sp.S.Zero
        for a in reversed(w):
            delta = deg[abs(a)] * (1 if a > 0 else -1)
            value = (v | inverse_values)[a] + sp.Integer(2)**delta * value
        assert value == sum(v[i]*c.subs(t, 2) for i, c in zip(labels, d))
        tested += 1
    print("word identities and independent semidirect evaluations", tested)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--test", action="store_true", help="run the internal checks")
    args = parser.parse_args()
    if args.test:
        test()
    else:
        try:
            print(json.dumps(check(json.load(sys.stdin)), indent=2))
        except (KeyError, TypeError, ValueError) as err:
            parser.error(str(err))
