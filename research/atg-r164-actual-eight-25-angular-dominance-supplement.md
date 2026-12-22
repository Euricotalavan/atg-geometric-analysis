# Scope supplement: the finite R164 eight-site witness is not angular-dominant

Use the exact radius-\(10^{-20}\) root box of \(\texttt{atg-r164-actual-finite-star-eight-25-q54.mjs}\), with \(S=(50,0)\). The double page \(\{2,6\}\) has no single angular-dominant mark even among its fully retained comparisons with the other double pages. The angles at \(S\), defined by the **hyperbolic** comparison law applied to the literal book triangles, satisfy
\[
 \Theta_{2,1}>\Theta_{6,1},\qquad \Theta_{2,3}<\Theta_{6,3}.
\]
All four comparison rows \(12,16,23,36\) and their \(S\)-feeds are retained. Hence these are also the actual hyperbolic angle orders, and changing the distinguished mark of that page cannot make them agree in direction. This explains why the finite eight-site 25/28 positive is outside the separate angular-dominance no-go.

For a stable exact check, let \(D_{ij}\) be the literal book cross length and
\(\delta_i=L_i-50=-x_i+h_i^2/(L_i+50-x_i)\), where \(L_i=d(S,i)\). The hyperbolic cosine law gives
\[
 G_{ij}:=e^{100}(1-\cos\Theta_{ij})
 =\frac{4e^{-(\delta_i+\delta_j)}[\cosh D_{ij}-\cosh(\delta_i-\delta_j)]}
 {(1-e^{-100}e^{-2\delta_i})(1-e^{-100}e^{-2\delta_j})}.
\]
The following exact outward-checking fragment can be appended to the existing standalone runner without changing its geometry. Indices inside the code are zero-based; all operations other than the optional displayed decimal printing are on the runner's directed fixed-point intervals.


```js
const axial = K.P.map(([xAD,hAD]) => {
  const x=xAD[0], h=hAD[0], d=sub(I(50),x);
  const L=sqrt(add(sq(d),sq(h)));
  return sub(div(sq(h),add(L,d)),x);
});
const expL = axial.map(q => mul(R[0],sq(exp(neg(q)))));
function scaledAngularGap(i,j) {
  const numerator=mul(I(4),mul(exp(neg(add(axial[i],axial[j]))),
    sub(coshBook(K.P,i,j)[0],cosh(sub(axial[i],axial[j])))));
  return div(numerator,mul(sub(O,expL[i]),sub(O,expL[j])));
}
const versus1=sub(scaledAngularGap(1,0),scaledAngularGap(5,0));
const versus3=sub(scaledAngularGap(1,2),scaledAngularGap(5,2));
if(versus1[0]<=f('.13444')||versus3[1]>=f('-.01063'))
  throw Error('finite eight-site angular reversal did not certify');

```

This verifies \(G_{21}-G_{61}>.13444\) and \(G_{23}-G_{63}<-.01063\) over the entire closed root box (rounded values \(+.13444886744\) and \(-.01063948195\)). Since \(\Theta\mapsto1-\cos\Theta\) is strictly increasing on \([0,\pi]\), the desired strict reversal follows with no small-angle approximation. No additional wire has been realized or excluded by this scope check.
