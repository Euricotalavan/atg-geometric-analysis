# Meridian power relations and peripheral transport

The [punctured-plane proof](centralizers-in-the-punctured-orbit-plane.md) also gives the full centralizer in the groups formed by imposing meridian powers. We spell out the kernel calculation, since simply taking the closed branched filling would lose the information about the conjugating path.

Let $K$ be a link in an oriented integral homology sphere $Q$ with a pseudo-Anosov suspension on its exterior. At label $l$ let $\mu_l,\lambda_l$ be the actual meridian and preferred longitude, $D_l$ the entire boundary track and $\delta_l$ its primitive direction. Write $d_l=\Delta(\mu_l,D_l)$. Partition the labels into $R,J,L$, with $R$ nonempty. For $j\in J$ take $n_j\ge2$ with $n_jd_j\ge2$. Require $d_l\ge2$ on $L$. Let $M$ be the genuine sublink exterior on $R\cup J$ in $Q$, and put
$$
                 \Gamma=\pi_1 M/
                     \langle\!\langle\mu_j^{n_j}:j\in J\rangle\!\rangle.
$$
Use $P_i$ for a based peripheral image.

**Theorem.** For $i\in R$ the torus group embeds. If $s\in P_i$ satisfies $\Delta(s,\delta_i)>0$, then
$$
               x s x^{-1}\in P_l,\quad l\in R\cup J
                   \quad\Longrightarrow\quad l=i,\quad x\in P_i .
$$
The same conjugate cannot be a power of any restored core on $L$. In particular $s$ has centralizer $P_i$ in $\Gamma$. This strengthens a test of equality of the two peripheral classes to a conclusion about $x$, even after the specified relations on $J$.

## 1. Build the cover directly

Write $N=\operatorname{lcm}_{j\in J}n_j$, with empty value one. At $i$ choose
$$
          \alpha_i=p\mu_i+q\lambda_i,\quad p\equiv1\bmod N,\qquad
          a=\Delta(\alpha_i,\delta_i)>\Delta(s,\delta_i).
$$
At other ends of $R$ use $p_l\equiv1\bmod N$, $q_l\equiv0\bmod N$ and total track intersection at least two. The choices can always be primitive. For a direction $\delta$ not parallel to the longitude take $p_l=1$ and $q_l$ a large multiple of $N$. For a longitudinal direction take $p_l=1+mN$ large and $q_l=N$. These choices work also at $i$.

Fill using these slopes on $R$ and the actual meridians elsewhere. There is a connected cyclic branched cover $W$ of degree $N$ with indices $n_j$ on $J$. To construct it, let $z_{ij}$ be the original linking numbers. On the original exterior send
$$
        \mu_j\longmapsto N/n_j\quad(j\in J),\qquad
        \mu_i\longmapsto -q\sum_{j\in J}z_{ij}N/n_j\pmod N
$$
and send every other meridian to zero. The meridians are an integral homology basis and the preferred longitudes have the linking rows. All unbranched filling slopes have value zero, and the prescribed classes on $J$ have exactly the required orders and together generate. The usual meridian disk models extend the cover. There can be nontrivial longitudinal degrees, including at $i$.

Blow down the suspension at the chosen slopes and lift to $W$. The lifted counts on $J$ are $n_jd_j$ since a lifted meridian covers the filling slope with degree $n_j$. At an unbranched core a lifted meridian has degree one regardless of the longitudinal degree. Thus the lifted flow is pseudo-Anosov by the local construction in [Boyer, Gordon and Hu, §3.1 and the intersection computation on page 12](https://arxiv.org/pdf/2306.10357#page=10). This uses neither their general orbifold covering theorem nor their annulus assertion.

Let $\widetilde W$ be the universal cover and $\mathcal G$ the group of all lifts of the cyclic deck transformations, including lifts of the identity. It preserves the flow. Off the branch lines the action is free. Use the orbit plane $\mathcal O$ of $\widetilde W$ as in the unbranched proof. At a lift of the $i$ core with point $p_*$, the stabilizer acts faithfully by translations by integer multiples of the **downstairs** period. Indeed the covering off the branch lines is regular, and following the core once downstairs realizes a shift by one such period. The peripheral group maps onto this stabilizer. A shift by one acts on the stable prongs by the downstairs permutation or its inverse, by the unbranched local model on the lifted line. The shift of $s$ is the signed slope determinant up to sign. The same divisibility argument as in §1 of the unbranched proof therefore gives a nontrivial cyclic prong shift, with $p_*$ the unique fixed point in the orbit plane.

## 2. Put back only the branch lines

Remove from $\widetilde W$ the lines over $R\cup J$ and call the result $Y_0$. Restore just the lines over $J$ to get $Y$. Both spaces are connected, since they are line bundles over planes minus locally finite point sets. The map from $Y_0$ to the open interior of $M$ is an ordinary regular covering with group $\mathcal G$. Therefore
$$
             1\longrightarrow\pi_1 Y_0\longrightarrow\pi_1 M
                        \longrightarrow\mathcal G\longrightarrow1 .
$$
Every $\mu_j^{n_j}$ with $j\in J$ lifts to a single meridian of a line over $j$. Conversely the meridians of **all** such lines with all basings in $Y_0$ arise from conjugates of these powers or their inverses. Indeed project a basing and a small normal disk at any such line to obtain this description. The kernel of $\pi_1 Y_0\to\pi_1 Y$ is exactly the normal closure of these line meridians by van Kampen. Local finiteness suffices, since a compact nullhomotopy uses only finitely many tubes. The normal closure in $\pi_1 M$ of the powers is contained in $\pi_1 Y_0$, and the two descriptions identify it there with this kernel. Consequently
$$
             1\longrightarrow\pi_1 Y\longrightarrow\Gamma
                        \longrightarrow\mathcal G\longrightarrow1 .      \tag{1}
$$
This derivation uses ordinary coverings and filling disks. In particular no assumption of a free action on the restored branch lines has been made.

## 3. Apply the sector argument

Now $Y$ projects to the plane punctured at all lifts of $R$ alone. The based generator around $p_*$ in this plane is the image of $\alpha_i$ and has infinite order. Since the complementary longitude maps to a period generator, $P_i$ embeds and its intersection with the kernel in (1) is exactly this cyclic meridian subgroup. Conjugation on that kernel is given by the action on the punctured plane with the same projected basing paths as before. Indeed this holds on $\pi_1 Y_0$ before quotienting and descends upon restoring the branch lines.

Each peripheral image on $R\cup J$, and each restored core on $L$, preserves a lift of its own core line, hence fixes its orbit point. No element of $\mathcal G$ interchanges lifts of distinct downstairs cores. The unique fixed point of the image of $s$ rules out the conjugacies to the other labels. For a conjugacy back to $P_i$, the image of $x$ fixes $p_*$. Multiply $x$ on the right by a peripheral element to put it in $\pi_1 Y$. Equation (5) of the [sector argument](centralizers-in-the-punctured-orbit-plane.md) then forces this adjusted conjugator into the cyclic meridian subgroup. This proves the theorem.

For example, if two distinct conjugates of the **same** unbranched torus group intersect nontrivially, the intersection lies in their two conjugated track subgroups. This is a restriction on the conjugating words, with no requirement that they be represented by embedded annuli.
