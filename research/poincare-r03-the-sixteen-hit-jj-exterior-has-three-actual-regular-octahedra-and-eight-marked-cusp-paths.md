# The actual sixteen-hit J,J exterior has three regular ideal octahedra with eight marked cusp paths

Use the true \(J,J\), phase-zero sixteen-contact retained exterior and the simultaneous four-port marking of the [Gaussian congruence identification](poincare-r03-the-sixteen-hit-jj-exterior-is-the-actual-gaussian-congruence-exterior-with-four-short-norms.md), §§1–3. Its complete hyperbolic interior is the gluing of the following three **actual oriented geometric** regular ideal octahedra, and the displayed eight cusp paths are the exact original \((x,y),(u,v),(q,p),(r,s)\) simultaneously. This supplies a marked geometric starting triangulation for future filling tests. It asserts no exceptional filling result.

## 1. The exact octahedra and their original quotient face pairings

Write \(\mathcal O=\mathbb Z[i]\), \(G=\operatorname{PSL}_2(\mathcal O)\), and \(\Gamma=\Gamma_1(1+3i)\). With the actual original holonomy, the retained exterior is \(\Gamma\backslash\mathbb H^3\). Use the standard Gaussian ideal regular octahedron with vertices, in order,
\[
       \left(\infty,0,1,i,1+i,\frac{1+i}{2}\right)
\]
and faces \(012,024,043,031,512,524,543,531\) in that numbered order. This is the right-angled octahedron of the ideal Gaussian honeycomb ([Johnson–Weiss, p. 1320](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/CF262D475903A0104145D1294DA80EF9/S0008414X00008245a.pdf/quadratic-integers-and-coxeter-groups.pdf#page=14); compare the standard Picard tessellation geometry in [Pinsky–Purcell–Rodríguez-Migueles, p. 344](https://msp.org/pjm/2023/327-2/pjm-v327-n2-p05-s.pdf#page=9)). For this placement the four faces containing infinity lie in the planes through the four sides of the Gaussian unit square. The opposite vertex is the image of infinity under inversion in the hemisphere centred at \((1+i)/2\) of radius \(1/\sqrt2\), fixing all four equatorial vertices. The Gaussian octahedron stabilizer below is vertex-transitive, so the unit-square horospherical link at infinity checks all its dihedral angles are right angles. Its face reflections act on the genuine ideal octahedral tessellation.

For the four infinity faces, the adjacent octahedron is reached by \(T_{-i},T_1,T_i,T_{-1}\) respectively. For example, reflection in the plane over the line \(\Re z=1\) followed on the right by the actual symmetry \(z\mapsto1-\bar z\) gives \(z\mapsto z+1\). The other three are the same square computation. The matrix \(S=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)\) is also a tessellation symmetry: it is reflection about the vertical imaginary axis after the octahedral symmetry \(z\mapsto1/\bar z\). Since \(T_1,T_i,S\) generate \(G\) by Euclidean row reduction, \(G\) preserves the tessellation. The stabilizer \(D\le G\) is computed exactly by enumerating ordered distinct images of \(\infty,0\) among the six vertices. Their primitive columns are the indicated Gaussian pairs, and each column of an integral determinant-one representative can differ from its selected primitive pair only by a Gaussian unit. Test all such unit columns for determinant one and preservation of the six vertices, identifying duplicate projective permutations. The replay gives exactly twelve, transitive on the six vertices, and shows that every lower face lies in a \(D\)-orbit with an infinity face. Conjugating the corresponding upper translation by the actual stabilizer element gives a specified neighbor \(B_f O\), for the true lower face \(f\). These adjacent-cell moves imply transitivity on the whole tessellation. Thus no appeal to an octahedral census is needed.

The left coset \(\Gamma M\) is addressed by the bottom row of \(M\) modulo \(1+3i\), up to simultaneous sign; this follows directly from the upper unipotent condition. Under CRT the two rows are nonzero in \(\mathbb F_2^2,\mathbb F_5^2\); there are thirty-six after the common sign. Right multiplication by \(D\) is free since \(\Gamma\) is actually torsion free. Therefore there are exactly three true octahedra, represented by \(G_0=1,G_1=ST_1,G_2=ST_i\) with the above vertex numbering. For each true face \(f\) of \(G_jO\), write
\[
                 G_jB_f=H_{jf}\,G_k A,\qquad H_{jf}\in\Gamma,\ A\in D ,
\]
using the actual bottom-row comparison. Then \(H_{jf}\) takes the chosen \(G_kO\) to the adjacent octahedron, so the quotient face map on numbered vertices is \(AB_f^{-1}\). This keeps the actual deck transformation \(H_{jf}\), not only an abstract face permutation.

Here each entry \((k,g;\ell mn)\) means that the given source face goes to face \(g\) of octahedron \(k\), and the source listed vertices map in order to \(\ell,m,n\). Face orders are the fixed displayed orders, without any reorientation on an individual row:
\[
\begin{array}{c|cccccccc}
j\backslash f&0&1&2&3&4&5&6&7\\\hline
0&(0,2;034)&(0,3;013)&(0,0;021)&(0,1;042)&(1,3;310)&(2,0;201)&(1,4;215)&(2,2;304)\\
1&(1,7;153)&(2,6;435)&(2,7;153)&(0,4;251)&(0,6;345)&(2,5;425)&(2,4;152)&(1,0;120)\\
2&(0,5;245)&(2,3;130)&(0,7;315)&(2,1;420)&(1,6;453)&(1,5;425)&(1,1;402)&(1,2;430)
\end{array}
\]
The eight faces of each real ideal cell are glued by these oriented ambient isometries. Their compositions in reverse directions are the actual inverse pairings. One can, if needed, split each along the genuine opposite-vertex diagonal \(0,5\), giving four positively shaped ideal tetrahedra per cell; these subdivisions need no face change because all original faces are triangles.

## 2. True original peripheral paths, in the same deck and cusp bases

A step \(jf\) means cross the square-link side in the true named corner of octahedron \(j\) on its face \(f\). Continue at the vertex selected by that physical face pairing. The starting cusp-sector \((j,\text{vertex})\) and the positively directed generator paths are:
\[
\begin{array}{c|c|c|c}
\text{original port}&\text{sector}&\text{first actual generator}&\text{second actual generator}\\\hline
 U&(0,0)&01&02\\
 V&(0,2)&00,\ 01,\ 07,\ 20&00,\ 06,\ 13,\ 03\\
 W&(2,5)&24,\ 15&24,\ 12\\
 W'&(1,2)&11,\ 27,\ 17&14,\ 04,\ 17
\end{array}
\]
For the true base center of port \(i\), use the Gaussian coordinate \(g_i=1,S,L_{2+i},L_{1+i}\) taking \(\infty\) there. Its genuine starting sector in the chosen cell is recovered from \(g_i=E_i G_j A_i\) by the same bottom-row comparison. The actual sector above it is \(E_iG_j\) at the transported vertex. Along a loop of the displayed real square sides the deck factors in traversal order multiply on the right; if their product is \(H\), the actual loop matrix in the original marking is \(E_iHE_i^{-1}\). The replay multiplies these named steps, ensures that every step is incident to the carried actual corner, and checks equality up to the common projective sign to
\[
            g_i T_{\lambda}g_i^{-1}
\]
with the true original translation parameters \((1,i),(-1-3i,3-i),(-1-i,-1+i),(1-2i,-2-i)\) from the marked geometry proof. In particular it verifies both generators at every cusp with one simultaneous \(E_i\), and does not allow a separate deck conjugacy for either generator. The cusp links are actual Euclidean tori, so the registered loop matrices determine the original oriented primitive slope bases exactly.

The following exact replay checks the finite face comparisons and all eight true peripheral paths using Gaussian integer arithmetic. The combinatorial pairs come from the actual tessellation quotient and its actual deck identifications, not from unmarked isometry signatures.

~~~js
const z=[0,0],o=[1,0],i=[0,1],un=[o,i,[-1,0],[0,-1]],ad=(a,b)=>[a[0]+b[0],a[1]+b[1]],
ng=a=>[-a[0],-a[1]],mu=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],su=(a,b)=>ad(a,ng(b)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const I=[o,z,z,o],S=[z,[-1,0],o,z],T=w=>[o,w,z,o],iv=a=>[a[3],ng(a[1]),ng(a[2]),a[0]],
mm=(a,b)=>[ad(mu(a[0],b[0]),mu(a[1],b[2])),ad(mu(a[0],b[1]),mu(a[1],b[3])),ad(mu(a[2],b[0]),mu(a[3],b[2])),ad(mu(a[2],b[1]),mu(a[3],b[3]))],
mt=(...a)=>a.reduce(mm,I),mv=(a,v)=>[ad(mu(a[0],v[0]),mu(a[1],v[1])),ad(mu(a[2],v[0]),mu(a[3],v[1]))],
dd=(v,w)=>su(mu(v[0],w[1]),mu(v[1],w[0])),norm=a=>JSON.stringify(a);
const V=[[o,z],[z,o],[o,o],[i,o],[[1,1],o],[o,[1,-1]]];
const id=w=>V.findIndex(v=>eq(dd(v,w),z)),map=(a,v)=>id(mv(a,V[v])),act=a=>V.map((_,v)=>map(a,v));
const F=[[0,1,2],[0,2,4],[0,4,3],[0,3,1],[5,1,2],[5,2,4],[5,4,3],[5,3,1]];
const fkey=f=>[...f].sort((a,b)=>a-b).join(""),fi=f=>F.findIndex(a=>fkey(a)===fkey(f));
const aut=[];
for(let a=0;a<6;a++)for(let b=0;b<6;b++)if(a!==b)for(const u of un)for(const v of un){
 let A=[mu(u,V[a][0]),mu(v,V[b][0]),mu(u,V[a][1]),mu(v,V[b][1])];
 if(!eq(dd([A[0],A[2]],[A[1],A[3]]),o))continue;
 let p=act(A);if(p.includes(-1)||aut.some(a=>norm(a.p)===norm(p)))continue;
 aut.push({A,p});
}
if(aut.length!==12)throw Error("Gaussian rotation group");
const G=[T([0,-1]),T([1,0]),T([0,1]),T([-1,0])];
for(let k=4;k<8;k++)outer:for(const {A,p} of aut)for(let j=0;j<4;j++)if(fi(F[j].map(v=>p[v]))===k){
 G[k]=mt(A,G[j],iv(A));break outer;
}
if(G.length!==8||G.some(v=>!v))throw Error('adjacent cell');
const rr=(a,p)=>((a%p)+p)%p;
function rho(w){return [rr(w[0]+w[1],2),rr(w[0]+3*w[1],5)];}
function co(M){const [a,b]=[rho(M[2]),rho(M[3])];if(a[1]>rr(-a[1],5)||a[1]===0&&b[1]>rr(-b[1],5)){a[1]=rr(-a[1],5);b[1]=rr(-b[1],5);}
 return [a[0],b[0],a[1],b[1]].join("");}
const M=new Map([[co(I),{g:I,w:""}]]);
for(const {g,w} of M.values())for(const [A,c] of [[T(o),"x"],[T(i),"y"],[S,"S"]]){
 const h=mm(g,A),k=co(h);if(!M.has(k))M.set(k,{g:h,w:w+c});
}
if(M.size!==36)throw Error("exact projected cosets");
const R=[],seen=new Map();
for(const {g,w} of M.values())if(!seen.has(co(g))){
 const k=R.length;R.push({g,w});for(const {A,p} of aut){const q=co(mm(g,A));if(seen.has(q))throw Error("nonfree stab");
 seen.set(q,{k,A,p});}
}
if(R.length!==3||seen.size!==36)throw Error("exact genuine octahedra");
const P=[];for(const [j,{g}] of R.entries()){const v=[];P.push(v);
 for(const [f,B] of G.entries()){
   const h=mm(g,B),{k,A,p}=seen.get(co(h)),D=mt(h,iv(A),iv(R[k].g));
   if(co(D)!==co(I))throw Error("actual deck");
   const dst=F[f].map(v=>map(mt(A,iv(B)),v)),j2=fi(dst);if(j2<0)throw Error("actual face");
   v.push({k,f:j2,dst,D});
 }
}
for(const [j,v] of P.entries())for(const [f,a] of v.entries()){
 const b=P[a.k][a.f];if(b.k!==j||b.f!==f||b.dst.some((v,i)=>a.dst[F[f].indexOf(v)]!==F[a.f][i]))throw Error("inverse face");
 const H=mm(a.D,b.D);if(norm(H)!==norm(I)&&norm(H.map(ng))!==norm(I))throw Error("inverse deck");
}
console.log({R:R.map(x=>x.w),O:P.map(v=>v.map(({k,f,dst})=>[k,f,dst.join("")]))});

const L=w=>[o,z,w,o],psleq=(A,B)=>norm(A)===norm(B)||norm(A.map(ng))===norm(B);
const roster=[
 [[0,2,"034"],[0,3,"013"],[0,0,"021"],[0,1,"042"],[1,3,"310"],[2,0,"201"],[1,4,"215"],[2,2,"304"]],
 [[1,7,"153"],[2,6,"435"],[2,7,"153"],[0,4,"251"],[0,6,"345"],[2,5,"425"],[2,4,"152"],[1,0,"120"]],
 [[0,5,"245"],[2,3,"130"],[0,7,"315"],[2,1,"420"],[1,6,"453"],[1,5,"425"],[1,1,"402"],[1,2,"430"]]];
if(norm(R.map(x=>x.w))!==norm(["","Sx","Sy"])||norm(roster)!==norm(P.map(v=>v.map(({k,f,dst})=>[k,f,dst.join("")]))))throw Error("literal face table");
const marks=[[I,[0,0],[[1,0],[0,1]],["01","02"]],
 [S,[0,2],[[-1,-3],[3,-1]],["00 01 07 20","00 06 13 03"]],
 [L([2,1]),[2,5],[[-1,-1],[-1,1]],["24 15","24 12"]],
 [L([1,1]),[1,2],[[1,-2],[-2,-1]],["11 27 17","14 04 17"]]];
for(const [g,base,units,words] of marks){
 const {k,A,p}=seen.get(co(g)),E=mt(g,iv(A),iv(R[k].g));
 if(norm([k,p[0]])!==norm(base)||co(E)!==co(I)||!eq(dd(mv(mt(E,R[k].g),V[p[0]]),[g[0],g[2]]),z))throw Error("original named cusp base");
 for(let c=0;c<2;c++){
  let j=k,v=p[0],Q=I;
  for(let addr of words[c].split(" ")){
   const [J,f]=[...addr].map(Number);if(j!==J||!F[f].includes(v))throw Error("continued actual cusp path");
   const a=P[j][f];v=a.dst[F[f].indexOf(v)];j=a.k;Q=mm(Q,a.D);
  }
  if(j!==k||v!==p[0]||!psleq(mt(E,Q,iv(E)),mt(g,T(units[c]),iv(g))))throw Error("exact original marked generator");
 }
}
console.log("all 24 face tags, inverse pairings, and eight actual marked cusp paths verified");
~~~
