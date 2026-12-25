# The actual compressible order-five Poincaré residual also has no six-hit compression rim

Use the same genuine two-unit compressible \(P(5,4)\), finite Poincaré original, actual hyperbolic \(R_\rho\)-exterior and actual real seam \(j\) as in the [two-hit exclusion](poincare-r03-the-actual-compressible-order-five-poincare-residual-has-no-two-hit-compression-rim.md). Its real compressing rim \(c\) in the given old four-holed \(S\) satisfies
\[
                                  i(c,j)\ge10 .
\]
This rules out the next possible hit number \(6\) by an exact calculation on genuine simple curves. It does not classify the larger-hit rims or infer geometrical equivalence from equality of Alexander polynomials.

## 1. The actual triod and the complete six-hit list

Use the real cut-page model from the two-hit proof. Let \(a,b\) be the two lower cuff lollipops, named in order so that \(ab=j\) on that actual page. Its other two nonseam cuffs in \(S\), in the orientation induced on the upper slit pant, are denoted \(c_*,d_*\); \(c_*\) corresponds to the **inverse** of the upper copy of \(b\), and \(d_*\) to the inverse of the upper copy of \(a\). Thus \(a b c_* d_*=1\) in the real sphere. These can be taken as based loops in a disk with three holes \(a,b,c_*\), exterior boundary \(d_*\), in that cyclic order: from the upper basepoint use the two parallel approaches through the actual \(j\)-passage for the lower cuff spokes, branching according to their actual page order, and take the third spoke to \(c_*\) within the upper pant. In the other direction, this marked triod is obtained by placing the disk model's first two holes in that lower pant. The parallel approaches differ from the chosen common \(j\)-passage only in its thin product, with no extra turn. Up to one common basepoint change in \(R\), the exact \(R=F(h,z)\) images in this model are
\[
                  a=h,\qquad b=h^{-1}z^5,\qquad c_*=z b^{-1}z^{-1}.
\]
Here the ordered lower product \(ab=j=z^5\) fixes the meridional sign; one may choose which lower page cuff is named first to get that genuine order. The upper copy uses the same actual one-step passage as in the two-hit theorem. These are loops in the **real** \(S\); the disk model is not a different geometrical cap.

On these actual cuff paths denote by \(J\) a chosen full twist about \(j\); with a direction convention it conjugates \(a,b\) by \(ab\) and fixes \(c_*\). Let \(H\) denote the half twist of the adjacent \(b,c_*\) holes in the disk model. Use its convention
\[
 H(a,b,c_*)=(a,bc_*b^{-1},b),\qquad
 H^{-1}(a,b,c_*)=(a,c_*,c_*^{-1}bc_*).
\]
These are the actual Artin actions for the based ordered triod: the passed cuff lollipop acquires the one surrounding lollipop as conjugator, the other becomes the old neighbor, and their ordered product is unchanged. See [Dehornoy et al., Artin representation, physical p. 182](https://dehornoy.lmno.cnrs.fr/Books/Ordering/Dhr.pdf#page=182). The half twist only constructs simple curves on this interface; it is not asserted to extend into either old bank. Set \(c_0=H^{-1}(j)\), with word \(ac_*\), and \(C=H^{-1}JH\), a full twist about that actual seam. This chooses the actual reference \(c_0\) with the same crossed \(H\)-partition as \(c\); both have one member from each true slit pant and the same pair \(\{a,c_*\}\).

For clarity, apply the genuine four-holed sphere slope calculation to this very pair \(j,c_0\), which meets twice. In the pillowcase cover by a torus branched at the four capped cuff centres, an essential curve lifts to two parallel curves of a primitive slope, up to simultaneous sign; isotopy classes correspond to these slopes. One obtains this usual model by straightening the two lifted parallel curves away from the four half-lattice points, or by cutting the pillowcase into its two flat faces and straightening the corresponding paired arcs. See the explicit pillowcase slope model in [Futer–Guéritaud, §3.1, physical p. 14](https://faculty.cst.temple.edu/~dfuter/research/arborescent.pdf#page=14). Two slope classes with columns \(v,w\) meet \(2|\det(v,w)|\) downstairs: straight parallel lifts give exactly four copies of the torus determinant count, and the two-to-one cover halves this; the determinant bound for the lifts also gives minimality. The partition of the four half-lattice points is the primitive vector reduced modulo two, since the two points in each pair differ by a half-vector parallel to the slope. A true full twist downstairs lifts to the two twists on its parallel preimages, so on slope columns it is a squared transvection. These statements are independent of any shape of the other old cap.

Take \(j=(1,0),c_0=(0,1)\), choosing basis signs freely. A curve with six hits and the same partition as \(c_0\) therefore has slope \((a_0,3)\) with \(a_0\) even and relatively prime to \(3\); its residue is \(2\) or \(-2\bmod6\). Powers of the actual \(J\) add multiples of six. The curves \(C^\epsilon J^\delta(c_0)\), \(\epsilon,\delta=\pm1\), contain representatives of both residues at height three: the first twist gives horizontal coordinate \(\pm2\) with vertical coordinate \(1\), and the second changes \(1\) by \(+4\) or \(-4\). Choose the sign making it \(-3\), then normalize the common slope sign. Thus **every** actual six-hit compression rim is
\[
                               J^n C^\epsilon J^\delta(c_0)
\]
for some choice, up to free isotopy and orientation. Including all four signs only overcounts (two may be height five instead); this enlarges the candidate set and is harmless in the exclusion calculation.

## 2. The real Fox numerator cannot have the required four terms

Since the cap's two arms are units, the old exterior of this actual knot is \(R[c]\) by the physical transfer. Its real meridional map on \(R\) has \(\phi(h)=5,\phi(z)=2\). Write \(d_z\) for the abelianized signed \(z\)-edge derivative in the old rose, with a positive edge at height \(e\) contributing \(T^e\) and a negative edge at height \(e\) contributing \(-T^{e-2}\). For the actual attaching word \(w\) it gives the normalized Alexander polynomial up to a unit by the one-relator chain calculation: the 1-chain boundary row is \((T^5-1,T^2-1)\), its kernel being freely generated by \((T+1,-(T^5-1)/(T-1))\), and the 2-cell maps to the actual two derivatives. Thus
\[
               Q=(T^2-1)d_z(w)\doteq (T+1)(T^5-1)\Delta(T)
\]
where \(\doteq\) means multiplication by \(\pm T^m\). The given actual Poincaré order-five Alexander polynomial is \(T^{-3}\Phi_{14}(T)\), so its required \(Q\) has exactly four terms and exponent span \(12\):
\[
                 Q\doteq (T^5-1)(T^7+1).
\]

For \(w=J^n C^\epsilon J^\delta(c_0)\) in the exact basis of §1, conjugate its old R-word by \(z^{-5n}\). This removes the two conjugations on \(a,b\) and changes only \(c_*\) to \(z^{-5n}c_*z^{5n}\). To simplify the register use \(z^{5n}c_*z^{-5n}\) instead, since \(n\) runs over all integers. Conjugating the whole attaching word has only a unit effect on \(Q\). For \(U=T^{10n}\) the signed derivative of this conjugate multiplied by \(T^2-1\) is
\[
       (U-1)(1-T^{\phi(c_*)})+U(T^2-1)d_z(c_*).
\]
The degree of each letter is unchanged, so for each fixed pair \((\delta,\epsilon)\) this gives \(Q_n=A+T^{10n}B\) exactly in the chosen reference take. The following table records the lowest and highest exponents of its two nonzero pieces; the full coefficients are checked in §3.
\[
\begin{array}{c|c|c}
(\delta,\epsilon)&\operatorname{supp\,range}(A)&\operatorname{supp\,range}(B)\\\hline
(+,+)&[0,10]&[2,12]\\
(+,-)&[0,15]&[-3,12]\\
(-,+)&[-10,5]&[-13,2]\\
(-,-)&[-5,5]&[-13,-3]
\end{array}
\]
In all cases the \(A\) exponents are \(0\bmod5\) and the \(B\) exponents are \(2\bmod5\), so no cancellation between the two pieces is possible for any \(n\). Either middle row already has span \(15\) in a single piece, impossible. In the first row the combined span is \(12\) only at \(n=0\) (otherwise it is larger); in the last row it is \(12\) only at \(n=1\). In each of those two cases there are three terms in each piece, hence six terms, still impossible. Thus no real six-hit rim in the specified physical chart can give the necessary Alexander polynomial. Together with the already proved odd-wave congruence and two-hit exclusion, this proves \(i(c,j)\ge10\).

## 3. Standalone exact signed-word replay

~~~js
const inv=w=>w.slice().reverse().map(x=>-x);
const red=w=>{let a=[];for(const x of w)if(a.at(-1)===-x)a.pop();else a.push(x);return a;};
const sub=(w,b)=>red(w.flatMap(x=>x>0?b[x]:inv(b[-x])));
const comp=(A,B)=>[null,...B.slice(1).map(w=>sub(w,A))];
const J=n=>{const j=n>0?[1,2]:[-2,-1];return[null,[...j,1,...inv(j)],[...j,2,...inv(j)],[3]]};
const H=[null,[1],[2,3,-2],[2]],Hi=[null,[1],[3],[-3,2,3]];
const C=n=>comp(Hi,comp(J(n),H));
const c0=sub([1,2],Hi);
if(c0.join()!=="1,3")throw Error("wrong actual c0");
const z5=Array(5).fill(2), R=[null,[1],[-1,...z5],[2,...inv(z5),1,-2]];
const put=(a,i,v)=>a.set(i,(a.get(i)||0)+v);
const shiftAdd=(a,b,d,s=1)=>{for(const [i,c] of b)put(a,i+d,s*c);};
const terms=a=>[...a].filter(([_,c])=>c).sort((x,y)=>x[0]-y[0]);
function edge(w){
  const raw=new Map();let e=0;
  for(const x of w){
    if(x===2)put(raw,e,1);if(x===-2)put(raw,e-2,-1);
    e+=Math.sign(x)*(Math.abs(x)===1?5:2);
  }
  const Q=new Map();shiftAdd(Q,raw,2);shiftAdd(Q,raw,0,-1);return [e,Q];
}
const col=R.map(w=>w?edge(w):null), got=[];
for(const delta of [1,-1])for(const eps of [1,-1]){
  const w=sub(sub(c0,J(delta)),C(eps));let A=new Map(),B=new Map(),e=0;
  for(const v of w){
    const j=Math.abs(v),sg=v>0?1:-1,[d,q]=col[j],start=v>0?e:e-d;
    if(j===3){
      const left=new Map(),right=new Map();put(left,0,-1);put(left,d,1);
      shiftAdd(right,left,0,-1);shiftAdd(right,q,0);
      shiftAdd(A,left,start,sg);shiftAdd(B,right,start,sg);
    }else shiftAdd(A,q,start,sg);
    e+=sg*d;
  }
  if(e!==0)throw Error("false exterior relation");
  const a=terms(A),b=terms(B);
  if(!a.every(([n])=>n%5===0)||!b.every(([n])=>(n-2)%5===0))throw Error("support cancellation");
  got.push([delta,eps,a,b]);
}
const expected=[
[1,1,[[0,-1],[5,3],[10,-2]],[[2,2],[7,-3],[12,1]]],
[1,-1,[[0,1],[5,-3],[10,4],[15,-2]],[[-3,2],[2,-4],[7,3],[12,-1]]],
[-1,1,[[-10,2],[-5,-4],[0,3],[5,-1]],[[-13,1],[-8,-3],[-3,4],[2,-2]]],
[-1,-1,[[-5,2],[0,-3],[5,1]],[[-13,-1],[-8,3],[-3,-2]]]
];
if(JSON.stringify(got)!==JSON.stringify(expected))throw Error("signed Fox register");
return got;
~~~
