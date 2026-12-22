# R169: a single positive microscopic feeder cannot omit an all-zero within row

This is a new reduction inside the centered \(x=sX,\ Y=1+s^2 y\) **normalized leading** chart, common signs and strict open-page marks as in R168. The roster has one positive limiting scaled-depth mark, with its own zero buddy, and two other exterior pages each carrying a double of zero limiting scaled depths. It does not prove any new exact witness. R168 already restricted the sole omission to either a feed from that positive mark to one of the four outside zeros or the within row of one of the all-zero pages. Here the second alternative is excluded.

Suppose the sole omission is the within row of one all-zero page, \(C\). All four outside zero markers then lie on the same local exact positive-feeder cross graph \(X(z)\) with \(z=H>0\) their current scaled depths. The intact other double \(B\) has depths \(0<a<b\) (same-depth graph coordinates would coincide within the page). Likewise \(C\)'s two depths \(z_1<z_2\) are different by physical distinctness on its page. Use the exact divided within defect \(\Lambda(x,z)\) and uniform \(C^2\) bound \(\|\Lambda\|_{C^2}=O(s^2)\) from the verified graph expansion in the R168 microscopic notes. All four between-page cross rows between \(B,C\) are retained. Any cross between a mark of depth \(x\) and one of depth \(z\) therefore has unequal depths (equal would have identical graph coordinates but strictly positive cross-square \(4xz\)), and satisfies
\[
 \Lambda(x,z)=F(x,z),\qquad F(x,z)=\frac{4xz}{(x-z)^2}.
\tag{1}
\]

No member of \(C\) can have depth \(z>b\): for fixed such \(z\), \(F_x(x,z)=4z(z+x)/(z-x)^3\ge4/z\) on \([a,b]\). Therefore the two prescribed exact cross values differ by at least \(4(b-a)/z\), whereas the \(\Lambda\) values can differ by at most \(Cs^2(b-a)\), impossible since \(z\to0\). A depth \(a<z<b\) is excluded by the R168 between-buddy bound: \(\Lambda(z,b)=4zb/(b-z)^2\ge4z/b\), but \(\Lambda(a,b)=0\) implies \(|\Lambda(z,b)|\le Cs^2(z-a)\le Cs^2 z\). Equality with either endpoint is already excluded. Thus \(0<z_1<z_2<a<b\).

Now set \(E(x,z)=\Lambda(x,z)-F(x,z)\) on the closed rectangle \([a,b]\times[z_1,z_2]\). It is smooth there, since the ranges are strictly disjoint. Direct differentiation gives
\[
 \partial_x\partial_z F=-4\left[\frac{x+2z}{(x-z)^3}
                +\frac{3z(x+z)}{(x-z)^4}\right]\le -4/x^2.
\]
Thus \(\partial_x\partial_z E>0\) throughout that rectangle for all sufficiently small \(s\), by the uniform \(O(s^2)\) bound on the mixed derivative of \(\Lambda\). Integrating in both variables gives a strictly positive alternating sum of the four corner values of \(E\). But all four values must vanish by the four retained cross equations (1), a contradiction.

Therefore the only remaining omission type in this one-positive singleton roster is a feed from the positive mark to one outside zero buddy, leaving three outside marks on the exact cross graph and the fourth off that graph. This statement is specific to the stated centered scaling and depth roster; it leaves that last case as well as other microscopic rosters open.
