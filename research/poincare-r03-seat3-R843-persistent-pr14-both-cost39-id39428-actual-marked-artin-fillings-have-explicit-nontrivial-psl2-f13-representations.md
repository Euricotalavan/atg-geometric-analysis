# Both exact Persistent PR14 cost-39 markings (id 39428) have nontrivial PSL₂(F₁₃) images

This is an independent finite quotient certificate for BOTH of the specifically requested actual marked four-holed filling candidates of Persistent PR14. No arbitrary finite-group exclusion is inferred for other braid words or a source whose marked geometric chart is not supplied.

Exact PR14 head: 4c78529b6bf708324847f1e3d537663fd9324f4c, [marked convention and proof data](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4c78529b6bf708324847f1e3d537663fd9324f4c/research/four-holed-markings-through-40.md), [exact CSV](https://github.com/Euricotalavan/atg-geometric-analysis/blob/4c78529b6bf708324847f1e3d537663fd9324f4c/research/four_holed_markings_through_40.csv), pinned blob 20890d1fc50153a114ff6301d3599e6833f6f3ec. Both changed files were retrieved and the conventions read. The two literal CSV rows are:

    screen,39428,39,-12,-9,5,7,-4,2,-4,13,14,-43,-46,-49,5810,125 1 1 5 3 1,231,-1,-14,1,109,169,203,33
    screen,39428,39,-12,-9,5,7,-4,2,-4,13,14,-43,-46,-49,5810,125 1 3 5 1 1,321,-1,-14,1,109,169,203,33

Here F in **label** order 1,2,3 is [[−4,13,14],[13,−43,−46],[14,−46,−49]]. Each actual Artin word has alternating positive σ₁ and negative σ₂ runs, followed by positive full twist power −14. Use the EXACT indicated tips permutation, η=−1, positive Artin action (x,y)↦(xyx⁻¹,x), and function composition. Positive full twist is (σ₁σ₂)^3, so append (σ₂⁻¹σ₁⁻¹)^42. Each full literal signed word has 220 letters.

For each actual pure full word β, calculate conjugators β(x_i)=w_i x_i w_i⁻¹, i the physical position (not original label). Define E_{ij}=exp_{x_j}(w_i). The three exact full filling relators from PR14's convention are

    w_i x_i^(η F_{tips[i],tips[i]} − E_{ii}) = 1.

The closed braid commutation relations β(x_i)=x_i are consequences of these relators and will also be checked. The matrix of exponent vectors has off-diagonal entries exactly η F_{tips[i],tips[j]}; thus we independently check each raw Mark convention, not substitute the diagonal from another label order.

## 1. Explicit matrix witnesses and raw-letter verification

All matrices below are literal representatives in SL₂(F₁₃). We pass to PSL₂(F₁₃)=SL₂(F₁₃)/{I,−I}, so either central sign satisfies a relator.

For runs 125 1 1 5 3 1, tips 231, use

    X₁ = [[0,1],[12,4]],
    X₂ = [[0,2],[6,4]],
    X₃ = [[3,11],[6,5]].

For runs 125 1 3 5 1 1, tips 321, use

    X₁ = [[0,1],[12,4]],
    X₂ = [[0,2],[6,4]],
    X₃ = [[6,3],[8,2]].

Every displayed matrix has determinant 1 modulo 13. The first generator matrix is not scalar and hence has nonidentity image in PSL₂(F₁₃).

For the FIRST literal full word, tracking each of all 220 signed Artin letters without any conjugator normalization gives final permutation (1,2,3), self exponents 0 and

    E = [[0,46,−13],[46,0,−14],[−13,−14,0]],
    w₁(X) = [[4,12],[1,0]],
    w₂(X) = [[4,11],[7,0]],
    w₃(X) = [[1,9],[12,5]].

The signed position-order target ηF is [[43,46,−13],[46,49,−14],[−13,−14,4]]. Thus the literal three adjustments are (43,49,4), and the three raw filled relator evaluations are (−I,+I,−I) in SL₂(F₁₃). The final β(X_i) are precisely the three original X_i even in SL₂(F₁₃).

For the SECOND literal full word the final permutation is again identity, self exponents 0 and

    E = [[0,46,−14],[46,0,−13],[−14,−13,0]],
    w₁(X) = [[4,12],[1,0]],
    w₂(X) = [[4,11],[7,0]],
    w₃(X) = [[7,6],[3,12]].

The signed position-order target ηF is [[49,46,−14],[46,43,−13],[−14,−13,4]]. Adjustments are (49,43,4), and the three raw relator evaluations are (+I,−I,−I). The final β(X_i) again coincide with the three original X_i in SL₂(F₁₃).

Therefore BOTH actual marked filled groups have a nontrivial homomorphism to PSL₂(F₁₃). This suffices for the desired exclusion of a simply connected source. It is unnecessary to claim surjection to all PSL₂(F₁₃). These two id39428 rows cannot be actual simply connected central restoration markings in the supplied PR14/PR9 chart. No conclusion about all costs or arbitrary source forcing.

## 2. Independent exact certificate replay (Python 3 standard library)

This verifier uses raw letters, no search, no external libraries, no floating point. In the decoder of the three pure generators, p_i is the original starting-position label of the image of generator i after a braid prefix. A_i is that actual image evaluated at X; W_i is the actual conjugator. Write E_i for its exponent vector. Multiplication by σ_i on the RIGHT in the braid word means precomposing with the next Artin map in the function composition convention. If adjacent old values are A,B and conjugators U,V, then positive σ sends them to (ABA⁻¹,A), conjugators (AV,U); negative σ sends to (B,B⁻¹AB), conjugators (V,B⁻¹U). Since A and B are conjugates of x_{p_i},x_{p_j}, the exponent vectors update by the corresponding ±basis vector. This is exact even for nonpure prefixes. Raw tracking is independent from the accelerated search in §3.

```python
Q = 13
I = (1,0,0,1)
NEG_I = (12,0,0,12)
F = ((-4,13,14),(13,-43,-46),(14,-46,-49))

def mul(a,b):
    x,y,z,t = a
    u,v,w,s = b
    return ((x*u+y*w)%Q,(x*v+y*s)%Q,
            (z*u+t*w)%Q,(z*v+t*s)%Q)

def inv(a):
    a,b,c,d = a
    assert (a*d-b*c)%Q == 1
    return (d,(-b)%Q,(-c)%Q,a)

def power(a,n):
    if n < 0:
        return power(inv(a),-n)
    r = I
    for _ in range(n): r=mul(r,a)
    return r

def verify(runs,tips,X):
    word=[]
    for k,n in enumerate(runs):
        word += ([1] if k%2==0 else [-2])*n
    word += [-2,-1]*42
    assert len(word)==220
    a=list(X); w=[I,I,I]
    e=[[0]*3 for _ in range(3)]
    p=list(range(3))
    for s in word:
        i=abs(s)-1; j=i+1
        A,B=a[i],a[j]; U,V=w[i],w[j]
        ei,ej=e[i][:],e[j][:]
        pi,pj=p[i],p[j]
        if s>0:
            a[i],a[j]=mul(mul(A,B),inv(A)),A
            w[i],w[j]=mul(A,V),U
            ej[pi]+=1
        else:
            a[i],a[j]=B,mul(mul(inv(B),A),B)
            w[i],w[j]=V,mul(inv(B),U)
            ei[pj]-=1
        e[i],e[j]=ej,ei
        p[i],p[j]=pj,pi
    assert p==[0,1,2]
    assert a==list(X)
    assert [mul(mul(w[i],X[i]),inv(w[i])) for i in range(3)]==a
    target=[[-F[int(tips[i])-1][int(tips[j])-1]
             for j in range(3)] for i in range(3)]
    assert all(e[i][j]==target[i][j]
               for i in range(3) for j in range(3) if i!=j)
    k=[target[i][i]-e[i][i] for i in range(3)]
    rel=[mul(w[i],power(X[i],k[i])) for i in range(3)]
    assert all(m in (I,NEG_I) for m in rel)
    assert any(m not in (I,NEG_I) for m in X)
    print('exponents:',e,'adjust:',k,'conjugators:',w,'relators:',rel)
    return rel

r1=verify([125,1,1,5,3,1],'231',
          [(0,1,12,4),(0,2,6,4),(3,11,6,5)])
r2=verify([125,1,3,5,1,1],'321',
          [(0,1,12,4),(0,2,6,4),(6,3,8,2)])
assert r1==[NEG_I,I,NEG_I]
assert r2==[I,NEG_I,NEG_I]
```

The above raw algorithm was independently executed in JavaScript exact integer arithmetic modulo 13, with the full numeric registers in §1. The Python version is a short literal translation of that already executed verifier, included for reproducibility. In particular this is not merely a claim that an enumerator may find a quotient.

## 3. Search record and independent method

The search enumerated finite projective SL₂(F_q) for q=5,7,11,13 (prime fields), canonicalizing matrix representatives by ±. It fixed the first generator to one representative from each conjugacy class, the second to representatives of its centralizer's conjugation orbits, and then tried all third matrices. For q=5,7,11 both markings had no nontrivial solution in this search, respectively 4,619 / 33,095 / 472,559 candidate triples each. These negative search results are not needed in the proof.

For efficiency the search tracked an independently shortened conjugator (allowing right powers of the corresponding free generator). Every even power σ_i^(2k) on an adjacent image pair A,B acts by joint conjugation by (AB)^k, so update their two conjugators by left multiplication by (AB)^k and adjust the final self exponents, rather than performing all 125 letters. The full twist acts by joint conjugation by (x₁x₂x₃)^(−14). The accelerated exponent registers for the two pure words after the chosen normalizations were respectively [[47,46,−13],[46,46,−14],[−13,−14,−13]] and [[46,46,−14],[46,47,−13],[−14,−13,−13]], giving adjusted powers (−4,3,17) and (3,−4,17). The two solutions were found respectively at the 615,362nd and 615,767th triples of the q=13 enumeration. The unaccelerated independent §2 verifier then computed all full raw exponent corrections and central signs, which is the conclusive certificate; no trust in the enumeration implementation is needed.

No reliance on Perelman or any result recognizing an arbitrary homotopy sphere. This excludes EXACTLY the two genuine PR14 marked candidates by their finite nontrivial group images.
