# Twenty-nine actual genus-three contacts have 121 necessary unsigned shapes

Let a genuine strongly irreducible genus-three Heegaard splitting of an integral homology sphere with all its \(SU(2)\) representations reducible admit an actual complete diagram with exactly 29 contacts. Up to simultaneously permuting paired names and interchanging the real banks, some normalization of its unsigned contact matrix lies in the following containing list of **121 unsigned shapes**. This is an exact count of arithmetically allowed shapes, not a claim that any shape is realized or that 29 contacts are impossible.

## 1. The actual normalization and its necessary arithmetic

By the [actual 28-contact theorem](poincare-r03-twenty-eight-actual-genus-three-contacts-cannot-support-a-strong-su2-cyclic-original.md), an actual 29-contact diagram here is globally contact-minimal in its given splitting. The [actual monochromatic contact theorem](poincare-r03-actual-strong-homology-sphere-diagrams-have-monochromatic-cut-bounds-and-an-exact-theta-equality.md) gives at least two between every opposite pair. The [actual light-rim veto](poincare-r03-a-strong-genus-three-su2-cyclic-homology-sphere-has-no-actual-seven-contact-meridian-rim.md) gives every rim total at least eight. The signed matrix is unimodular by the integral Heegaard homology calculation. Its unsigned mod-two matrix is therefore invertible. At least one actual perfect odd matching occurs in the determinant and can be made diagonal by reordering the two genuine disk systems. We need not choose this matching uniquely.

Subtract the initial matrix with diagonal 3 and every off-diagonal 2, of sum 21. Let \(E\) be the set of off-diagonal positions with odd contact count, regarded for this counting as directed edges between the three paired names. For \(k=|E|\), an even nonnegative integer \(8-k\) remains after adding one to each such position; hence \(k=0,2,4,6\). Write the remaining matrix as twice a nonnegative matrix \(S\) of mass \((8-k)/2\). The real row and column minima become row and column lower bounds on \(S\): a row, respectively column, with no edge of \(E\) must have at least one unit of \(S\), and any other row or column already has at least eight contacts. The mod-two test is \(\det(I+\operatorname{Adj}E)=1\) over \(\mathbb F_2\). The allowable label action after this normalization consists of simultaneous paired permutations and transposition. It maps actual normalized matrices to actual normalized matrices and does not assume an identification between different choices of the initial matching.

## 2. Exact shape count, with a standalone check

For \(k=0\), \(S\) has mass four and both margins are \((2,1,1)\) in some order. For each specified doubled row and column there are seven tables: their common cell \(2,1,0\) gives respectively \(2,4,1\) completions. Thus 63 tables survive. Under the twelve-element label group, the identity fixes 63 and the three pure transpositions fix 3 each; the orientation switch of the banks (matrix transpose) and its composites with the three label transpositions fix 15 each. A pure three-cycle fixes none, and neither does its composite with matrix transpose, because its square would rotate the unique doubled row. To check the nontrivial fixed counts: for a pure transposition the doubled row and column must have the unique fixed label. The four two-element cell orbits then give two choices if the common cell is 2 and one if it is 0. For a matrix transpose, choose the doubled label in three ways, with \(2,2,1\) symmetric completions in the three common-cell cases. If combined with a label transposition, relabelling columns alone is a bijection with these symmetric tables for the purpose of the fixed-point count. Burnside gives \((63+3\cdot3+4\cdot15)/12=11\).

For \(k=2\), the only forbidden parity support is a mutually reversed pair of arrows: then and only then the identity matching and the one two-cycle give determinant zero. The remaining supports are six forks (both types interchanged by transpose) and six directed two-edge paths. At a fixed outward fork \(S\) has mass three and must meet two specified rows and one specified column. Inclusion-exclusion gives \(165-3\cdot56+10+2\cdot20-4=43\). The only nontrivial stabilizer interchanges the two leaves. Its invariant \(S\) must use one two-element orbit meeting both required rows and the one fixed cell to reach mass three, giving three fixed tables. There are therefore \((43+3)/2=23\) fork shapes. At a fixed directed path the required sets are one row and one column, giving \(165-2\cdot56+20=73\). Its sole nontrivial stabilizer exchanges the endpoints and transposes. This pairs the required row with the required column; there are \(10+9=19\) invariant mass-three tables before the requirement (three fixed cells and three double orbits), and \(4+2=6\) with that row and column empty (two fixed cells and one double orbit). Hence there are \((73+13)/2=43\) path shapes, so 66 total.

For \(k=4\), mark the two missing off-diagonal arcs instead. In \(I+\operatorname{Adj}E\) those are the only two zeros. If they share a row or a column the rank is at most two. Otherwise their separate rows give two distinct unit changes to the all-ones row, making rank three. Thus the missing arcs are either a reverse pair (three choices) or a directed two-edge path (six choices). All rims already meet the minimum, so \(S\) is any mass-two table (45 per support). For the reverse pair, the four stabilizer elements are the identity, the endpoint exchange, transpose, and their composite; the fixed table counts are \(45,5,9,9\). Indeed the exchange has one fixed cell and four double cell orbits; the other two operations have three fixed cells and three double orbits. This gives 17 shapes. For the missing path the stabilizer has order two with \(45,9\) fixed tables, giving 27 shapes. For \(k=6\) the mod-two matrix consists of all ones and is singular.

The exact arithmetic numbers are:

| \(k\) | Before rim minima, after mod-two test | After rim minima | Label orbits |
|---:|---:|---:|---:|
| 0 | 495 | 63 | 11 |
| 2 | 1980 | 696 | 66 |
| 4 | 405 | 405 | 44 |
| 6 | 0 | 0 | 0 |

The code independently enumerates the underlying arithmetic list and asserts the table. It is not a physical scar or signed-word enumeration. Each representative is a row-major numeral array and is ordered by the indicated canonical label key within each \(k\).

~~~js
const pairs = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const off = [1,2,3,5,6,7];
const det = a => a[0]*(a[4]*a[8]-a[5]*a[7])-a[1]*(a[3]*a[8]-a[5]*a[6])+a[2]*(a[3]*a[7]-a[4]*a[6]);
const key = N => pairs.flatMap(p => [0,1].map(t => p.flatMap(i => p.map(j => N[t ? 3*j+i : 3*i+j])).join(","))).sort()[0];
const result = [0,2,4,6].map(k => {
  let raw=0, rim=0; const supports=new Set();
  for(let m=0;m<64;m++){
    const e=off.filter((_,i)=>((m>>i)&1)!==0); if(e.length!==k)continue;
    const base=[3,2,2,2,3,2,2,2,3]; for(const i of e)base[i]++;
    if(!(det(base.map(x=>x&1))&1))continue;
    function add(N, mass, lo){
      if(mass===0){
        raw++;
        for(let i=0;i<3;i++)if(N[3*i]+N[3*i+1]+N[3*i+2]<8 || N[i]+N[i+3]+N[i+6]<8)return;
        rim++; supports.add(key(N)); return;
      }
      for(let i=lo;i<9;i++){const T=N.slice();T[i]+=2;add(T,mass-1,i);}
    }
    add(base,(8-k)/2,0);
  }
  return {k, raw, rim, representatives:[...supports].sort().map(s=>s.split(",").map(Number))};
});
if(JSON.stringify(result.map(r=>[r.raw,r.rim,r.representatives.length]))!==JSON.stringify([[495,63,11],[1980,696,66],[405,405,44],[0,0,0]]))throw Error("shape count");
console.log(result.map(r=>[r.k,r.raw,r.rim,r.representatives.length]));
~~~
