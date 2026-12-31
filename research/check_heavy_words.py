"""One-heavy-strand equations. Standard library, Python 3.10+.

Usage: python3 research/check_heavy_words.py --degree 3 < input.json
See marked-braid-calculations-for-the-free-word-test.md for the topological
promises, conventions and examples. No test for geometric realization.
"""

import argparse
from collections import Counter
from itertools import combinations, count, groupby, product
from math import gcd
import json
import random
import sys


def inverse(word):
    return tuple(-j for j in reversed(word))


def reduce_word(word):
    stack = []
    for j in word:
        if stack and stack[-1] == -j:
            stack.pop()
        else:
            stack.append(j)
    return tuple(stack)


def exponents(word, labels):
    totals = Counter(word)
    return [totals[i] - totals[-i] for i in labels]


def substitute(word, images):
    return reduce_word(letter for j in word for letter in images[j])


def both_signs(images):
    return {**images, **{-i: inverse(w) for i, w in images.items()}}


def artin(n, braid):
    # Compose each successive generator on the right.
    images = [(j,) for j in range(1, n + 1)]
    for g in braid:
        if type(g) is not int or not 1 <= abs(g) < n:
            raise ValueError("Artin letters must have absolute value 1 to n-1")
        j = abs(g) - 1
        a, b = images[j:j+2]
        if g > 0:
            images[j:j+2] = reduce_word(a + b + inverse(a)), a
        else:
            images[j:j+2] = b, reduce_word(inverse(b) + a + b)
    return images


def longitudes(n, braid):
    result = {}
    for i, w in enumerate(artin(n, braid), start=1):
        k = len(w) // 2
        if w[k] != i or w[k+1:] != inverse(w[:k]):
            raise ValueError("braid must be pure")
        v = w[:k]
        e, = exponents(v, [i])
        result[i] = reduce_word(v + ((-i if e > 0 else i),) * abs(e))
    return result


def equation_data(data):
    n = data["strands"]
    if type(n) is not int or n < 1:
        raise ValueError("positive strand count required")
    all_labels = set(range(1, n + 1))
    marked = tuple(sorted(data["marked"]))
    coeff = {int(k): v for k, v in data["units"].items()}
    if (not marked or any(type(i) is not int for i in marked)
            or len(set(marked)) != len(marked) or not set(marked) <= all_labels
            or not coeff.keys() <= all_labels - set(marked)
            or len(coeff) != len(data["units"])
            or any(type(v) is not int for v in coeff.values())):
        raise ValueError("invalid marking or unit coefficients")
    units = tuple(sorted(coeff))
    heavy = all_labels - set(marked) - set(units)
    labels = units + tuple(sorted(heavy))
    if ("braid" in data) == ("traces" in data):
        raise ValueError("specify a pure braid or the reduced traces")
    if "braid" in data:
        raw = longitudes(n, data["braid"])
        traces = {i: reduce_word(j for j in raw[i] if abs(j) not in heavy)
                  for i in labels}
    else:
        traces = {int(k): tuple(w) for k, w in data["traces"].items()}
        if set(traces) != set(labels) or any(
                type(j) is not int or abs(j) not in all_labels - heavy
                for w in traces.values() for j in w):
            raise ValueError("expected one trace per unmarked strand over marked and unit letters")
    equations = []
    for i in labels:
        w = traces[i]
        if i in coeff:
            if exponents(w, [i]) != [0]:
                raise ValueError("unit longitude has nonzero self exponent")
            e = coeff[i]
            w = ((i if e >= 0 else -i),) * abs(e) + w
        equations.append(reduce_word(w))
    return marked, units, labels, equations


def row_transform(rows, width):
    """Return integral T with T rows = [identity; zero] for primitive columns."""
    if width > len(rows):
        raise ValueError("too few rows")
    a = [list(row) + [int(i == j) for j in range(len(rows))]
         for i, row in enumerate(rows)]
    for k in range(width):
        for i in range(k + 1, len(a)):
            while a[i][k]:
                q = a[k][k] // a[i][k]
                a[k], a[i] = a[i], [u - q*v for u, v in zip(a[k], a[i])]
        if abs(a[k][k]) != 1:
            raise ValueError("incompatible input: exponent columns lack an integral left inverse")
        if a[k][k] < 0:
            a[k] = [-v for v in a[k]]
        for i in range(len(a)):
            if i != k and a[i][k]:
                a[i] = [u - a[i][k]*v for u, v in zip(a[i], a[k])]
    return [row[width:] for row in a]


# Noncommuting polynomials keyed by tuples of positive marked labels.
def multiply(a, b, degree):
    out = Counter()
    for u, x in a.items():
        for v, y in b.items():
            if len(u) + len(v) <= degree:
                out[u + v] += x*y
    return {u: x for u, x in out.items() if x}


def reciprocal(a, degree):
    if a.get(()) != 1:
        raise ValueError("expected constant term one")
    out = Counter({(): 1})
    neg = {u: -x for u, x in a.items() if u}
    power = {(): 1}
    for _ in range(degree):
        power = multiply(power, neg, degree)
        if not power:
            break
        out.update(power)
    return {u: x for u, x in out.items() if x}


def degree_terms(equations, images, degree):
    symbols = {**images, **{-i: reciprocal(v, degree) for i, v in images.items()}}
    terms = {}
    for i, word in enumerate(equations):
        val = {(): 1}
        for j in word:
            val = multiply(val, symbols[j], degree)
        for monomial, coeff in val.items():
            if len(monomial) == degree:
                terms.setdefault(monomial, [0] * len(equations))[i] = coeff
            elif coeff != int(monomial == ()):
                raise ArithmeticError("unresolved lower term")
    return terms


def step(equations, units, transform, images, degree):
    errors = degree_terms(equations, images, degree)
    for monomial, col in sorted(errors.items()):
        values = [sum(a*b for a, b in zip(row, col)) for row in transform]
        for i in range(len(units), len(values)):
            if values[i]:
                return {"status": "obstruction", "degree": degree,
                        "monomial": list(monomial), "combination": transform[i],
                        "coefficient_column": col, "value": values[i]}
        for label, value in zip(units, values):
            if value:
                images[label][monomial] = -value
    return None


def words(marked, target, length):
    """All reduced words with prescribed exponent vector, in fixed length."""
    # The stack version also handles long prescribed powers.
    stack = [((), tuple(target), length)]
    while stack:
        w, needed, left = stack.pop()
        if sum(map(abs, needed)) > left:
            continue
        if left == 0:
            yield w
            continue
        for i, j in enumerate(marked):
            for sign in (1, -1):
                if w and w[-1] == -sign*j:
                    continue
                change = list(needed)
                change[i] -= sign
                stack.append((w + (sign*j,), tuple(change), left-1))


def witness(marked, units, equations, images, excess):
    labels = marked + units
    target = {i: [images[i].get((j,), 0) for j in marked] for i in labels}

    def extend(k, budget, assignment):
        if k == len(labels):
            if budget:
                return None
            both = both_signs(assignment)
            if not any(substitute(w, both) for w in equations):
                return dict(assignment)
            return None
        i = labels[k]
        for extra in range(budget + 1):
            length = sum(map(abs, target[i])) + 2*extra
            for w in words(marked, target[i], length):
                assignment[i] = w
                result = extend(k+1, budget-extra, assignment)
                if result is not None:
                    return result
        return None

    return extend(0, excess, {})


def presentation_bound(n, relations):
    """Give an upper bound by eliminating letters that occur just once in a row."""
    live = set(range(1, n + 1))
    rows = [reduce_word(w) for w in relations if w]
    eliminated = []
    while rows:
        choices = []
        for j, w in enumerate(rows):
            counts = Counter(map(abs, w))
            choices.extend((len(w), j, i) for i, c in counts.items() if c == 1)
        if not choices:
            break
        _, idx, i = min(choices)
        word = rows.pop(idx)
        pos = next(j for j, l in enumerate(word) if abs(l) == i)
        tail = word[pos+1:] + word[:pos]
        images = {t: (t,) for t in live}
        images[i] = inverse(tail) if word[pos] > 0 else tail
        both = both_signs(images)
        rows = [sw for w in rows if (sw := substitute(w, both))]
        live.remove(i)
        eliminated.append(i)
    return {"generator_bound": len(live), "eliminated": eliminated,
            "nonempty_relations_after_elimination": len(rows)}


def full_data(data):
    n = data["strands"]
    chosen = sorted(data["marked"])
    if (type(n) is not int or n < 1 or not chosen or len(chosen) != len(set(chosen))
            or any(type(i) is not int or not 1 <= i <= n for i in chosen)):
        raise ValueError("invalid strand count or marking")
    slopes = data["slopes"]
    if len(slopes) != n or any(type(a) is not int or type(m) is not int
                               or m < 0 or gcd(a, m) != 1 for a, m in slopes):
        raise ValueError("one primitive slope [a,m] with m>=0 per strand required")
    parameters = {i: n + j for j, i in enumerate(chosen, start=1)}
    symbols = tuple(range(1, n + 1))
    raw = longitudes(n, data["braid"])
    names, equations, relations = [], [], []
    for i, (a, m) in enumerate(slopes, start=1):
        row = ((i if a >= 0 else -i),) * abs(a) + raw[i] * m
        if i in parameters:
            row += (-parameters[i],)
        else:
            relations.append(row)
        equations.append(reduce_word(row))
        names.append(f"slope {i}")
    for i, w in raw.items():
        row = reduce_word((i,) + w + (-i,) + inverse(w))
        equations.append(row)
        relations.append(row)
        names.append(f"commutator {i}")
    details = {"marked_parameters": parameters, **presentation_bound(n, relations)}
    return tuple(parameters.values()), symbols, names, equations, details


def check(data, degree=3, search=-1, decide=False, full=False):
    if degree < 1 or search < -1:
        raise ValueError("degree must be positive and search at least -1")
    if full:
        marked, units, labels, equations, more = full_data(data)
    else:
        marked, units, labels, equations = equation_data(data)
        more = {}
    matrix = [exponents(w, units) for w in equations]
    transform = row_transform(matrix, len(units))
    images = {i: {(): 1, (i,): 1} for i in marked}
    images.update({i: {(): 1} for i in units})
    details = {"row_labels": labels, "equations": equations, **more}
    if "witness" in data:
        answer = {int(i): tuple(w) for i, w in data["witness"].items()}
        verify_words(marked, units, equations, answer)
        return {**details, "status": "word solution", "images": answer}
    for d in count(1):
        if decide or d <= degree:
            obstruction = step(equations, units, transform, images, d)
            if obstruction:
                return {**details, **obstruction}
        if decide or d - 1 <= search:
            answer = witness(marked, units, equations, images, d - 1)
            if answer is not None:
                verify_words(marked, units, equations, answer)
                return {**details, "status": "word solution", "images": answer}
        if not decide and d >= max(degree, search+1):
            return {**details, "status": "undecided", "through_degree": degree}


def verify_words(marked, units, equations, answer):
    if set(answer) != set(marked + units):
        raise ValueError("witness needs every parameter and unknown")
    if any(type(j) is not int or abs(j) not in marked
           for w in answer.values() for j in w):
        raise ValueError("witness words must use parameter letters only")
    if any(exponents(answer[i], marked) != [int(i == j) for j in marked]
           for i in marked):
        raise ValueError("parameter exponents must form the identity")
    both = both_signs(answer)
    if any(substitute(w, both) for w in equations):
        raise ValueError("proposed witness fails a word equation")


def delete_strands(n, braid, keep):
    order = list(range(1, n + 1))
    result = []
    for letter in braid:
        k = abs(letter) - 1
        i, j = order[k:k+2]
        if i in keep and j in keep:
            place = sum(t in keep for t in order[:k]) + 1
            result.append(place if letter > 0 else -place)
        order[k:k+2] = j, i
    return result


def binomial_expansion(w, d):
    """Independent series check by integer powers of individual letters."""
    value = {(): 1}
    for i, group in groupby(w):
        power = len(list(group)) * (1 if i > 0 else -1)
        result = Counter()
        for u, coeff in value.items():
            b = 1
            for k in range(d + 1 - len(u)):
                result[u + (abs(i),)*k] += b * coeff
                b = b * (power - k) // (k + 1)
        value = result
    return {k: v for k, v in value.items() if v}


def test():
    if not __debug__:
        raise SystemExit("enable assertions for --test")
    rng = random.Random(471)
    deleted = 0
    for n in range(2, 7):
        for i in range(1, n-1):
            assert artin(n, [i, i+1, i]) == artin(n, [i+1, i, i+1])
        for _ in range(30):
            braid = []
            for _ in range(4):
                i, j = sorted(rng.sample(range(1, n+1), 2))
                path = tuple(range(j-1, i, -1))
                braid.extend(path + (rng.choice([i, -i]),)*2 + inverse(path))
            assert artin(n, braid + list(inverse(braid))) == [(i,) for i in range(1, n+1)]
            raw = longitudes(n, braid)
            for size in range(1, n):
                for keep in combinations(range(1, n+1), size):
                    remap = both_signs({j: (k+1,) for k, j in enumerate(keep)})
                    projected = longitudes(size, delete_strands(n, braid, keep))
                    for i, j in enumerate(keep, start=1):
                        assert projected[i] == substitute(
                            (l for l in raw[j] if abs(l) in keep), remap)
                    deleted += 1
    print("proper strand deletions", deleted)

    rows_checked = 0
    for n in range(1, 8):
        for r in range(n+1):
            for _ in range(30):
                mat = [[int(i == j) for j in range(r)] for i in range(n)]
                if n > 1:
                    for _ in range(12):
                        i, j = rng.sample(range(n), 2)
                        t = rng.randrange(-4, 5)
                        mat[i] = [a + t*b for a, b in zip(mat[i], mat[j])]
                rng.shuffle(mat)
                t = row_transform(mat, r)
                assert all(sum(a*b for a, b in zip(row, col)) == int(i == j)
                           for i, row in enumerate(t) for j, col in enumerate(zip(*mat)))
                rows_checked += 1
    print("primitive matrices", rows_checked)

    alphabet = (-2, -1, 1, 2)
    syms = {i: {(): 1, (i,): 1} for i in [1, 2]}
    syms.update({-i: reciprocal(v, 5) for i, v in syms.items()})
    checked = 0
    for length in range(7):
        for w in product(alphabet, repeat=length):
            if len(reduce_word(w)) != length:
                continue
            val = {(): 1}
            for i in w:
                val = multiply(val, syms[i], 5)
            assert val == binomial_expansion(w, 5)
            checked += 1
    print("reduced words at degree five", checked)

    comm = [1, 1, 2, 2, -1, -1, -2, -2]
    pair = [3, 3, 4, 3, 3, -4]
    coord = {"strands": 5, "marked": [1, 2], "units": {"3": 0}}
    negative = {**coord, "braid": [3] + comm + [-3] + pair}
    obs = check(negative, decide=True)
    assert (obs["degree"], obs["combination"], obs["value"]) == (2, [0, 1, -1], 1)
    slopes = [[1, 0], [1, 0], [0, 1], [1, 2], [-1, 3]]
    assert check({**negative, "slopes": slopes}, degree=4, full=True)["degree"] == 4
    assert check({**coord, "braid": pair}, decide=True)["images"][3] == ()
    assert check({**coord, "traces": {"3": [], "4": [-2, 1, 2, -1, 3],
                                      "5": [3]}}, degree=1)["status"] == "undecided"
    odd = {"strands": 3, "marked": [1, 2], "units": {"3": -1},
           "traces": {"3": [1, 2, -1]}}
    assert check(odd, decide=True)["images"][3] == (1, 2, -1)

    doubled = {"strands": 4, "marked": [1, 2], "units": {},
               "braid": [1, 1, 2, 3, 3, 2, -1, -1, -2, -3, -3, -2],
               "slopes": [[1, 1], [1, 1], [1, 2], [-1, 2]]}
    assert check(doubled, decide=True)["degree"] == 2
    raw = longitudes(4, doubled["braid"])
    assert raw[3] == raw[4]
    cancel = both_signs({1: (1,), 2: (2,), 3: (3,), 4: (-3,)})
    trace = (-2, 1, 2, -1)
    assert [substitute(w, cancel) for w in raw.values()] == [(), (), trace, trace]
    p = (-6, 5, 6, -5)
    doubled["witness"] = {"5": [5], "6": [6], "1": [5], "2": [6],
                          "3": inverse(p)*2, "4": p*2}
    assert check(doubled, full=True)["status"] == "word solution"
    hopf = {"strands": 2, "marked": [1, 2], "braid": [1, 1],
            "slopes": [[1, 0], [1, 0]]}
    assert check(hopf, decide=True, full=True)["degree"] == 2
    unlinked = {"strands": 3, "marked": [1, 2], "braid": [], "slopes": [[1, 1]]*3}
    passed = check(unlinked, full=True, decide=True)
    assert passed["generator_bound"] == 2 and passed["status"] == "word solution"
    assert passed["nonempty_relations_after_elimination"] == 0
    try:
        verify_words((1,), (2,), [(2,)], {1: (1,), 2: (1,)})
    except ValueError:
        pass
    else:
        raise AssertionError("accepted an invalid witness")
    whitehead = {"strands": 3, "marked": [1, 2], "braid": comm,
                 "slopes": [[1, 0], [1, 0], [1, 1]]}
    assert check(whitehead, degree=4, full=True)["degree"] == 4
    print("braid examples and witness checks passed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true", help="test the full exterior presentation")
    parser.add_argument("--degree", type=int, default=3, help="maximum series degree")
    parser.add_argument("--search", type=int, default=-1, help="maximum half-excess, -1 skips word search")
    parser.add_argument("--decide", action="store_true", help="unbounded, only under the proved promises")
    parser.add_argument("--test", action="store_true", help="run internal checks")
    args = parser.parse_args()
    if args.test:
        test()
    else:
        try:
            result = check(json.load(sys.stdin), args.degree, args.search, args.decide, args.full)
            print(json.dumps(result, indent=2))
        except (KeyError, TypeError, ValueError) as err:
            parser.error(str(err))
