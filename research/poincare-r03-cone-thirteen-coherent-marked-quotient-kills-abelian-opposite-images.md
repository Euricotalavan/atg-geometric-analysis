# The cone-thirteen coherent marked quotient has no nontrivial abelian-opposite image

Keep the actual order-five planar coherent three-hit chart at \(p=13,s=7\) and its true sector marks. Let \(\mathcal G=(C_5*\pi_1(N_B))/\langle\!\langle m\rangle\!\rangle\) denote the formal marked meridian quotient without assuming it is trivial. If a homomorphism from \(\mathcal G\) has abelian image of the genuine \(B=\pi_1(N_B)\) factor, its entire image is trivial. In particular any nontrivial quotient here must retain both a nontrivial regular fibre (by the [independent base-quotient result](poincare-r03-coherent-three-hit-marked-triangle-and-base-quotient-already-trivial.md)) and a nonabelian opposite-factor image. This does not decide whether \(\mathcal G\) itself is trivial, and does not exclude cone thirteen.

## 1. The actual abelian-opposite quotient

By the [actual order-five normalized roster](poincare-r03-order-five-infinite-planar-opposite-is-left-orderable-and-normalized-window.md), §2, the cone thirteen has only the coherent amplitude-five row. The [full genuine presentation](poincare-r03-three-hit-actual-full-seifert-cap-presentations-in-sector-generators.md) has exponent \(\kappa=1\), gives the actual opposite meridian directions, and gives the true abelian rows \((2,3),(11,13)\) in \((\gamma,\eta)\). Thus the actual abelianization is \(C_7=\langle t\rangle\) with \(\gamma=3t,\eta=-2t\): the displayed relation rows vanish under this assignment, it is onto, and the determinant is \(-7\). Put \(b=3\epsilon t\), a generator. In this same quotient \(\eta^{-\epsilon}\) is \(2\epsilon t=3b\), since \(2\cdot3^{-1}=3\bmod7\). The old marked relation therefore gives, for the two actual choices of \(\sigma\),
\[
     \mathcal G_{\rm abB}
          =\langle a,b\mid a^5=b^7=1,\ a b a^{2\sigma} b^3=1\rangle.
\]
Any homomorphism having abelian opposite image factors through this group.

## 2. Replayable finite relator certificate

Both two-generator presentations are trivial, by the following deterministic table replay. Every new label is defined to be the actual product of an already named group element and a specified letter. Every identification of existing labels comes from two known values of the same product (or from a full relator read at a label); hence it is equality in the presented group. A relator read forward from a label and backward from that same label forces the missing interval, with any new intermediate labels defined as actual products. Table entries are made bidirectional using inverse letters. These rules ensure inductively that every stored entry and every merged pair is a true equality. Consequently a single final label with both generator loops proves triviality, not just the existence of a one-point action. A finite allocation cap, if ever reached, would give no conclusion; it is not reached in either verified replay.

~~~python
def certify(sigma):
    # A, inverse A, B, inverse B; invert an index by xor 1.
    relators = [[0]*5, [2]*7,
                [0, 2] + [0 if sigma == 1 else 1]*2 + [2]*3]
    parent = [0]
    table = [[-1]*4]
    pending = []

    def root(a):
        while a != parent[a]:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    def value(a, g):
        t = table[root(a)][g]
        return -1 if t < 0 else root(t)

    def put(a, g, b):
        a, b = root(a), root(b)
        c, d = value(a, g), value(b, g ^ 1)
        if c < 0:
            table[a][g] = b
        elif c != b:
            pending.append((c, b))
        if d < 0:
            table[b][g ^ 1] = a
        elif d != a:
            pending.append((d, a))

    def merge():
        while pending:
            a, b = sorted(map(root, pending.pop()))
            if a == b:
                continue
            parent[b] = a
            for g, t in enumerate(table[b]):
                if t >= 0:
                    put(a, g, t)

    def fresh():
        n = len(parent)
        assert n < 256
        parent.append(n)
        table.append([-1]*4)
        return n

    def relator(a, w):
        i, j, x, y = 0, len(w)-1, root(a), root(a)
        while i <= j and value(x, w[i]) >= 0:
            x = value(x, w[i])
            i += 1
        while i <= j and value(y, w[j] ^ 1) >= 0:
            y = value(y, w[j] ^ 1)
            j -= 1
        if i > j:
            if x != y:
                pending.append((x, y))
        else:
            while i < j:
                k = fresh()
                put(x, w[i], k)  # new label denotes this product
                x = k
                i += 1
            put(x, w[i], y)  # the actual relator forces this last edge
        merge()

    a = 0
    while a < len(parent):
        if root(a) == a:
            for w in relators:
                relator(a, w)
                if root(a) != a:
                    break
            if root(a) == a:
                for g in range(4):
                    if value(a, g) < 0:
                        put(a, g, fresh())
                merge()
        a += 1
    assert all(root(i) == 0 for i in range(len(parent)))
    assert [value(0, g) for g in range(4)] == [0]*4
    return len(parent)

assert certify(+1) == 159
assert certify(-1) == 162
~~~

The two generator loops are therefore true identity equalities in each presented group. The mark was preserved throughout: there is no arbitrary sector sign choice in this test, and no assertion about the separate full, nonabelian opposite factor.
