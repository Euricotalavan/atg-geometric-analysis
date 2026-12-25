# A primitive-homology rim in an actual genus-two handlebody has a solid-torus or an incompressible-torus handle addition

## 1. Statement

Let $R$ be a genuine orientable genus-two handlebody and $c\subset\partial R$ an actual simple closed curve with nonzero primitive class in $H_1(R;\mathbb Z)$. Attach a 2-handle along a regular annular neighborhood of $c$ in the given boundary, and call the resulting manifold $X=R[c]$. Then exactly one of the following occurs.

1. Some actual meridian of $R$ is disjoint from $c$. In this case $X$ is a solid torus.
2. Every actual meridian meets $c$ essentially, meaning its boundary cannot be isotoped disjoint from $c$. In this case $X$ is irreducible and its actual torus boundary is incompressible. In particular the peripheral group of $X$ is injected.

The conclusion is about the given attaching curve and the real 2-handle; primitiveness in homology alone does not assert a one-hit meridian in $R$.

## 2. Proof

Since the class of $c$ in $R$ is nonzero, $c$ is nonseparating in $\partial R$. Compressing $\partial R$ along that curve therefore gives one torus: this is the actual boundary of $X$.

Suppose first that there is an actual meridian disk $D$ disjoint from $c$. Choose its product neighborhood and the attaching annulus disjointly. Cutting along $D$ gives either a solid torus with two disk scars on its boundary, or two solid tori each with one disk scar. The attaching annulus lies on exactly one solid torus $V$, off the scars. The image of $H_1(V;\mathbb Z)$ in $H_1(R;\mathbb Z)$ is a rank-one direct summand. Indeed, restoring the cut 1-handle either adds one free loop to the single component or joins the two components by an edge. Thus the winding of the actual $c$ on $\partial V$ in $V$ is $+1$ or $-1$, since its class in $R$ is primitive and nonzero.

In the unspotted solid torus, an actual simple boundary curve of winding of absolute value one meets a meridian once up to isotopy. Attaching the indicated annulus 2-handle therefore turns $V$ into a ball by the standard 1/2-handle cancellation. One can see this without imposing a new marking on the scars: the attached manifold is the union of $V$ with the meridian 2-handle sector of a filling solid torus, before adding the remaining ball. The union of the two solid tori with meridians meeting once is the standard genus-one $S^3$; removing that remaining collared ball gives a ball by Schoenflies. The old scars remain disjoint disk spots on its boundary. Restoring the old 1-handle now either adds one handle to this ball or joins this ball to the other solid torus. In both cases the result is a solid torus. This is the original $X$, because the two actual operations have disjoint attaching regions.

If no actual meridian can miss $c$, the subsurface $\partial R\setminus c$ is incompressible in $R$. Indeed, an essential loop there is still essential in $\partial R$: a disk on $\partial R$ whose boundary misses $c$ cannot contain the essential closed curve $c$. A compressing disk for the punctured boundary would therefore be a meridian missing $c$. The genus-two handlebody is irreducible, its full boundary is compressible, the complement of $c$ is incompressible, and its compression along $c$ is a torus, not a sphere. [Culler–Gordon–Luecke–Shalen, Lemma 2.1.1, printed p. 267, physical PDF p. 32](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=32) applies to this actual handle addition. It gives irreducibility of $X$ and incompressibility of the resulting torus; the Loop Theorem gives the stated injection. In particular this second case cannot yield a solid torus.

No condition in the argument forces atoroidality, hyperbolicity, or a particular subsequent filling.
