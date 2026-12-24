# The actual order-five image distance has twice the Torelli translation slope

Use the one fixed native \(P_5,r,L,H_0,f\) and the actual capped sequence \(H_n\) of the [fixed-lattice image-escape construction](poincare-r03-an-actual-order-five-cap-can-keep-one-odd-invariant-lattice-while-escaping-its-own-action-image.md). Write \(D=\mathcal D(H_0)\) for the full original disk set, \(D_n=f^nD\), and let \(\tau=\tau_{\mathcal C}(f)>0\) be the stable translation length of this same \(f\) on the old curve graph. Then
\[
          d_{\mathcal C}(D_n,rD_n)=2n\tau+O(1),\qquad
          d_{\mathcal C}(D_n,e_i)=n\tau+O(1)\quad(i=0,1).
\]
The constants can depend on the chosen fixed old chart and \(f\), but not on \(n\) or on any disk. Thus all actual cross-pair intersection counts grow at least as \(2^{n\tau-O(1)}\). The distinct endpoints are those of the given countercontrol, not an assertion for arbitrary cap sequences or for simply connected daughters.

## 1. Uniform backward products for the full old disk set

Let \(X=\mathcal C^1(\Sigma)\) with its path metric. Use a four-point hyperbolicity constant \(\delta'\) so that \((a|c)_p\ge\min((a|b)_p,(b|c)_p)-\delta'\). Hyperbolicity and the positive translation length of \(f\) are [Masur–Minsky, Theorem 1.1 and Proposition 3.6](https://arxiv.org/pdf/math/9804098#page=14). Fix an actual disk vertex \(o\in D\), put \(x_j=f^j o\) for signed \(j\), and \(y_j=r x_j\). The two ends of the orbit \(x_j\), as \(j\to+\infty,-\infty\), are the unmeasured attracting and repelling laminations of \(f\). This identification uses [Klarreich, Theorems 1.2 and 1.4](https://ems.press/content/serial-article-files/30123?nt=1#page=4), or their exact uniquely ergodic curve-sequence form in [Abrams–Schleimer, Theorem 8.4, physical PDF p. 18](https://msp.org/gt/2005/9-1/gt-v9-n1-p02-p.pdf#page=18). In particular convergence of any sequence of simple curves in the curve graph to one of these ends forces convergence of its projective measured classes to the uniquely ergodic class of the end. The two forward ends of \(x_j,y_j\) are distinct because the construction made \([\lambda_+]\ne r[\lambda_+]\) and this attractive lamination is uniquely ergodic.

There is a finite uniform bound
\[
            K=\sup\{(u|x_{-n})_o:u\in D,\ n\ge0\}<\infty.
\]
Otherwise take \(u_j\in D\) and \(n_j\to\infty\) with the products tending to infinity; the integer \(n_j\) must escape since each product is at most \(d(o,x_{-n_j})\). The sequence \(x_{-n_j}\) converges to the repelling end. The four-point product inequality, applied twice using these orbit points, makes \(u_j\) converge to the same end: their mutual products tend to infinity and their products with the repelling sequence do too. Klarreich's uniquely ergodic convergence then puts the repelling projective measured class in the actual closure \(\overline D\), contrary to the construction. This argument uses no compactness or properness of the curve graph. In the same way, two sequences tending to distinct boundary ends have their mutual products along matching indices bounded; an unbounded subsequence would identify their ends. Write \(C\) for a bound on \((x_n|y_n)_o\).

## 2. Two independent escaping arms and their actual distances

Put \(a_n=f^n u\) with \(u\in D\), \(b_n=r f^n v\) with \(v\in D\), and \(s_n=d(o,x_n)\). Equivariance gives \((a_n|o)_{x_n}=(u|x_{-n})_o\le K\). Thus
\[
 (a_n|x_n)_o=s_n-(a_n|o)_{x_n}\ge s_n-K,\qquad
 d(o,a_n)\ge s_n-2K .
\]
The corresponding inequalities hold for \(b_n,y_n\) at basepoint \(r o\); changing to basepoint \(o\) costs at most the fixed \(d(o,r o)\) in each of these product or distance bounds. In particular
\((b_n|y_n)_o\ge s_n-K-d(o,r o)\) and \(d(o,b_n)\ge s_n-2K-d(o,r o)\).
Since \(s_n\to\infty\), the first and third terms of
\[
  (x_n|y_n)_o
     \ \ge\ \min\{(x_n|a_n)_o,\ (a_n|b_n)_o,\ (b_n|y_n)_o\}-2\delta'
\]
are eventually larger than \(C+2\delta'\), uniformly over all disk choices. Thus \((a_n|b_n)_o\le C+2\delta'\). The product identity gives \(d(a_n,b_n)\ge2s_n-O(1)\). The actual pair \(x_n\in D_n,y_n\in rD_n\) gives \(d(D_n,rD_n)\le2s_n+d(o,r o)\). For a fixed actual plate rim \(e_i\), the same lower bound \(d(o,a_n)\ge s_n-2K\) and the upper witness \(x_n\) give \(d(D_n,e_i)=s_n+O(1)\).

Finally the two backward and forward ends of the same loxodromic orbit are distinct, so \((x_{-p}|x_q)_o\) is bounded for all \(p,q\ge0\) (if one index stays bounded, the product is bounded by the distance to its orbit vertex). Therefore \(s_{p+q}\ge s_p+s_q-O(1)\) by taking the product at \(x_p\), while the triangle inequality gives \(s_{p+q}\le s_p+s_q\). The stable limit \(\tau=\lim s_n/n\) exists by subadditivity. Iterating the lower inequality over multiples of each fixed \(n\) gives \(s_n\le n\tau+O(1)\), with the same fixed error, and subadditivity gives \(s_n\ge n\tau\). These prove the stated distance laws. The intersection lower bound is then [Hempel, Lemma 2.1](https://arxiv.org/pdf/math/9712220#page=8) for each genuine cross pair with positive contact, which holds for all sufficiently large \(n\).
