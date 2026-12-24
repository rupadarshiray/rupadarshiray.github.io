---
created: 2026-11-30T20:45:23
modified: 2026-11-30T20:45:23
tags:
  - reading
title: Integrating over moduli
type: commons
unlisted: true
---

In the winter of '26, me and [[Naman-Narang|Naman]] plan to do a generative machine-assisted reading on some topics related to moduli space of Riemann/hyperbolic surfaces and the moduli space of flat connections.

## Chronology

### 1850-1900: Classical Foundations

- **1851-1857: Bernhard Riemann introduces Riemann surfaces and moduli.** Riemann establishes a geometric framework for complex analysis and recognizes that complex structures on a fixed topological surface depend on continuous parameters. His work initiates the study of moduli spaces of algebraic curves and establishes fundamental connections between topology, geometry and complex analysis.

- **1872: Felix Klein formulates the Erlangen Programme.** Klein proposes that geometries should be understood through their transformation groups and associated invariants, establishing a conceptual framework for the subsequent study of homogeneous spaces, geometric structures and representation varieties.

- **1880s: Henri Poincaré and Felix Klein develop the theory of Fuchsian groups.** The study of discrete subgroups of $\mathrm{PSL}_2(\mathbb R)$ establishes a relationship between hyperbolic geometry, automorphic functions and number theory. Hyperbolic surfaces acquire a concrete description as quotients of the hyperbolic plane.

- **1895: Henri Poincaré publishes *Analysis Situs*.** The introduction of fundamental groups and systematic methods in algebraic topology provides the language necessary for studying geometric structures through holonomy and representations of surface groups.

### 1900-1940: Uniformization, Spectra and Deformation Theory

- **1907: Henri Poincaré and Paul Koebe establish the uniformization theorem.** Every simply connected Riemann surface is conformally equivalent to the sphere, the complex plane or the unit disc. In particular, every compact Riemann surface of genus at least two possesses a unique compatible hyperbolic metric.

- **1911-1912: Hermann Weyl establishes spectral asymptotics.** Weyl demonstrates that the asymptotic distribution of Laplace eigenvalues reflects the volume of the underlying geometric space, initiating the systematic study of relationships between geometry and spectra.

- **1918: Emmy Noether establishes the relationship between symmetry and conservation laws.** Noether's theorem provides a conceptual foundation for Hamiltonian group actions and the modern theory of moment maps.

- **1920s-1930s: Élie Cartan develops the geometric theory of connections and curvature.** His work on Lie groups, moving frames, connections and homogeneous spaces supplies much of the differential-geometric language underlying modern gauge theory.

- **1936-1940: Oswald Teichmüller develops the deformation theory of Riemann surfaces.** Through quasiconformal mappings and holomorphic quadratic differentials, Teichmüller constructs a geometric framework for studying variations of complex structures on a fixed surface.

- **1939: Eberhard Hopf establishes the ergodicity of geodesic flows on compact negatively curved surfaces.** His use of stable and unstable foliations reveals the fundamental relationship between negative curvature and measurable dynamics.

### 1940-1960: Automorphic Forms, Gauge Theory and Equivariant Topology

- **1949: Hans Maass introduces nonholomorphic automorphic forms.** Maass studies automorphic eigenfunctions of the hyperbolic Laplacian, establishing a direct connection between the spectral geometry of arithmetic surfaces and analytic number theory.

- **1950s: Henri Cartan and Armand Borel develop equivariant cohomology.** Their constructions extend ordinary cohomology to spaces equipped with group actions, laying the topological foundations for equivariant characteristic classes and localization formulas.

- **1950s: Werner Fenchel and Jakob Nielsen develop length-twist coordinates.** By decomposing hyperbolic surfaces into pairs of pants, they obtain a concrete parametrization of Teichmüller space in terms of geodesic lengths and twisting parameters.

- **1954: Chen Ning Yang and Robert Mills introduce nonabelian gauge theory.** Their formulation interprets connections as gauge fields and curvature as field strength, leading to the Yang-Mills functional
  $$
  \mathrm{YM}(A)=\int_\Sigma |F_A|^2.
  $$
  This functional subsequently becomes a central object in the geometry of moduli spaces of bundles and connections.

- **1956: Atle Selberg establishes his trace formula.** The trace formula relates the spectral decomposition of automorphic kernels to the conjugacy classes of discrete groups. For hyperbolic surfaces, it establishes a fundamental correspondence between Laplace eigenvalues and the lengths of closed geodesics.

- **1950s-1970s: Bertram Kostant and Jean-Marie Souriau develop geometric quantization.** Their work on coadjoint orbits, Hamiltonian actions and moment maps establishes relationships between symplectic geometry, classical mechanics and unitary representations.

### 1960-1970: Moduli Spaces, Arithmetic and Spectral Gaps

- **1960s: Lars Ahlfors and Lipman Bers develop analytic Teichmüller theory.** Through the study of Beltrami equations and quasiconformal mappings, they establish complex-analytic structures on deformation spaces of Riemann surfaces and Kleinian groups.

- **1963: Michael Atiyah and Isadore Singer announce the index theorem.** The equality of analytic and topological indices establishes a general mechanism for recovering topological information from elliptic differential operators and characteristic classes.

- **1965: Mudumbai Narasimhan and Conjeeveram Seshadri establish the correspondence between stable bundles and unitary representations.** Their theorem identifies stable degree-zero holomorphic vector bundles over compact Riemann surfaces with irreducible unitary representations of their fundamental groups, connecting algebraic geometry with gauge theory and representation theory.

- **1965: Atle Selberg formulates the $1/4$-conjecture.** Motivated by the spectral threshold of the hyperbolic plane,
  $$
  \lambda_0(\mathbb H^2)=\frac14,
  $$
  Selberg conjectures that congruence quotients possess no positive discrete Laplace eigenvalues below $1/4$. He establishes the uniform lower bound
  $$
  \lambda\geq\frac{3}{16}.
  $$

- **1965: David Mumford develops geometric invariant theory.** Mumford establishes systematic methods for constructing algebraic quotients through stability and semistability, providing foundational techniques for constructing moduli spaces of curves and vector bundles.

- **1967: David Kazhdan introduces property (T).** The isolation of the trivial representation in the unitary dual provides a powerful representation-theoretic mechanism for obtaining uniform spectral gaps and, subsequently, constructing expander graphs.

- **1968-1970: Grigory Margulis develops ergodic methods for counting closed geodesics.** His work connects the asymptotic distribution of closed trajectories with entropy and invariant measures, establishing a dynamical approach to counting problems in negative curvature.

- **1969: Pierre Deligne and David Mumford construct the compactification of the moduli space of curves.** By adjoining stable nodal curves, they obtain the compactified moduli space $\overline{\mathcal M}_g$, providing the geometric setting in which modern intersection theory on moduli spaces develops.

### 1970-1980: Symplectic Reduction, Rigidity and Dynamics

- **1970: Jeff Cheeger relates isoperimetry to spectral gaps.** Cheeger's inequality,
  $$
  \lambda_1(X)\geq\frac{h(X)^2}{4},
  $$
  translates geometric information about the isoperimetric properties of a manifold into quantitative information about its Laplace spectrum.

- **1971: Daniel Ray and Isadore Singer introduce analytic torsion.** Their construction uses spectral invariants and zeta-regularized determinants to define an analytic counterpart of Reidemeister torsion, creating another connection between differential operators and topology.

- **1973: George Mostow develops strong rigidity.** Mostow's rigidity theorem demonstrates the absence of continuous hyperbolic deformations for closed hyperbolic manifolds in dimensions at least three, highlighting the exceptional flexibility of two-dimensional hyperbolic geometry.

- **1974: Jerrold Marsden and Alan Weinstein establish symplectic reduction.** Their construction associates a reduced symplectic space to a Hamiltonian group action through the quotient
  $$
  M/\!/G=\mu^{-1}(0)/G.
  $$
  This becomes a fundamental mechanism for interpreting moduli spaces as symplectic quotients.

- **1970s: Rufus Bowen and David Ruelle develop thermodynamic formalism.** Entropy, pressure and equilibrium measures provide a framework for studying hyperbolic dynamical systems and subsequently become important tools in the geometry of deformation spaces.

- **1976: Samuel Patterson constructs conformal measures on limit sets.** Patterson relates the orbit growth of Fuchsian groups to measures supported on their limit sets, establishing connections between critical exponents, hyperbolic geometry and spectral theory.

- **1978-1979: William Thurston transforms the study of surfaces and their mapping classes.** His introduction of measured laminations, measured foliations and the compactification of Teichmüller space provides new geometric and dynamical approaches to surface topology.

- **1979-1980s: Dennis Sullivan develops the dynamics of discrete groups at infinity.** Sullivan extends Patterson's measure-theoretic constructions and establishes deep relationships between the Hausdorff dimension of limit sets, critical exponents, ergodicity and the bottom of the Laplace spectrum.

### 1980-1990: The Symplectic Geometry of Moduli Spaces

- **1982: Hans Duistermaat and Gert Heckman establish their theorem on symplectic reduction.** They demonstrate that the cohomology classes of reduced symplectic forms vary linearly with regular moment-map parameters. This result later supplies the mechanism through which Mirzakhani relates Weil-Petersson volumes to intersection numbers.

- **1982: Nicole Berline and Michèle Vergne develop equivariant localization formulas.** Their work demonstrates that equivariant integrals over a manifold can be expressed through contributions from the fixed-point loci of a group action.

- **1982: Howard Masur and William Veech establish fundamental ergodic results for Teichmüller dynamics.** Their work on measured foliations, quadratic differentials and invariant measures provides the foundations for modern counting and equidistribution problems in moduli spaces.

- **1983: Michael Atiyah and Raoul Bott publish *The Yang-Mills Equations over Riemann Surfaces*.** They interpret the space of connections as an infinite-dimensional symplectic manifold on which the gauge group acts in a Hamiltonian fashion, with curvature as its moment map. Consequently, the moduli space of flat connections becomes a symplectic quotient. They use Yang-Mills Morse theory to investigate the topology of moduli spaces of vector bundles.

- **1983: David Mumford develops intersection theory on moduli spaces of curves.** His study of natural characteristic classes, Hodge bundles and tautological classes establishes the algebraic-geometric foundations for the later work of Witten, Kontsevich and Mirzakhani.

- **1983-1986: Scott Wolpert develops Weil-Petersson symplectic geometry.** Wolpert demonstrates that Fenchel-Nielsen coordinates are symplectic coordinates for the Weil-Petersson form,
  $$
  \omega_{\mathrm{WP}}
  =
  \sum_i d\ell_i\wedge d\tau_i,
  $$
  identifies geodesic length functions as Hamiltonians for twist flows, and relates the Weil-Petersson cohomology class to Mumford's tautological classes.

- **1984: Michael Atiyah and Raoul Bott publish *The Moment Map and Equivariant Cohomology*.** They establish a cohomological framework for equivariant localization, expressing integrals in terms of fixed-point components through the formula
  $$
  \int_M\alpha
  =
  \sum_{F\subset M^T}
  \int_F
  \frac{i_F^*\alpha}{e_T(N_F)}.
  $$
  The resulting Atiyah-Bott-Berline-Vergne localization formula becomes a fundamental computational tool in symplectic and enumerative geometry.

- **1984: William Goldman establishes the symplectic nature of surface-group representations.** Goldman constructs natural symplectic structures on suitable character varieties
  $$
  \mathcal X_G(\Sigma)
  =
  \operatorname{Hom}(\pi_1(\Sigma),G)/G
  $$
  using cup products and invariant bilinear forms. In the case of $\mathrm{PSL}_2(\mathbb R)$, this construction recovers Weil-Petersson geometry on the Teichmüller components, up to normalization.

- **1984: Peter Buser investigates optimal spectral gaps on large hyperbolic surfaces.** His work identifies $1/4$ as the asymptotic upper benchmark for the first positive Laplace eigenvalue of closed hyperbolic surfaces of increasing genus.

- **1985: Toshikazu Sunada develops a representation-theoretic method for constructing isospectral manifolds.** His construction demonstrates that the Laplace spectrum does not generally determine a manifold up to isometry, revealing limitations of spectral invariants in geometric classification.

- **1986: Noga Alon formulates his conjecture on eigenvalues of random regular graphs.** The conjecture predicts that the nontrivial eigenvalues of typical large regular graphs approach the spectral bounds determined by the infinite regular tree, providing a discrete analogue of the optimal spectral-gap problem for hyperbolic surfaces.

- **1986: William Goldman develops Poisson brackets and Hamiltonian flows on character varieties.** His formulas relate Poisson brackets of invariant functions to intersections of curves on the underlying surface, establishing a direct connection between surface topology and symplectic geometry.

- **1987: Nigel Hitchin introduces the self-duality equations on Riemann surfaces.** The resulting theory of Higgs bundles reveals hyperkähler structures on moduli spaces and establishes new relationships between gauge theory, complex geometry and representations of fundamental groups.

- **1987-1988: Simon Donaldson and Kevin Corlette develop harmonic-metric correspondences.** Their analytic methods associate harmonic metrics and geometric differential equations with flat connections and reductive representations, preparing the foundations of nonabelian Hodge theory.

- **1988: Alexander Lubotzky, Ralph Phillips and Peter Sarnak construct Ramanujan graphs.** Their arithmetic constructions use automorphic representation theory to produce regular graphs attaining optimal spectral bounds, establishing a remarkable bridge between number theory and combinatorial geometry.

- **1988: Erik Verlinde discovers a formula for the dimensions of spaces of conformal blocks.** The Verlinde formula subsequently becomes closely associated with the quantization of moduli spaces of flat connections and the computation of their symplectic volumes.

### 1990-2000: Witten, Localization and Intersection Theory

- **1990-1992: Carlos Simpson develops nonabelian Hodge theory.** Simpson establishes correspondences between semisimple local systems and suitable Higgs bundles, unifying the Betti, de Rham and Dolbeault descriptions of moduli spaces of representations.

- **1991: Edward Witten publishes *On Quantum Gauge Theories in Two Dimensions*.** Witten obtains an exact representation-theoretic solution of two-dimensional Yang-Mills theory. The partition function takes the form
  $$
  Z_g(t)=
  \sum_{\rho\in\widehat G}
  (\dim\rho)^{2-2g}e^{-tC_2(\rho)}.
  $$
  Its weak-coupling limit yields formulas for symplectic volumes of moduli spaces of flat connections. The work connects quantum field theory, compact Lie group representations, symplectic geometry and topological invariants of surfaces.

- **1991: Edward Witten publishes *Two-Dimensional Gravity and Intersection Theory on Moduli Space*.** Witten introduces a generating function for descendant intersection numbers
  $$
  \left\langle\tau_{d_1}\cdots\tau_{d_n}\right\rangle_g
  =
  \int_{\overline{\mathcal M}_{g,n}}
  \prod_{i=1}^n\psi_i^{d_i}
  $$
  and conjectures that its associated partition function is a tau-function of the KdV hierarchy. This establishes an unexpected connection between algebraic geometry, integrable systems and two-dimensional quantum gravity.

- **1991: Robbert Dijkgraaf, Herman Verlinde and Erik Verlinde develop Virasoro constraints for topological gravity.** Their differential constraints provide recursive relationships among descendant intersection numbers and an alternative formulation of the integrable structure underlying Witten's conjecture.

- **1991-1998: Greg McShane discovers identities for simple closed geodesics.** His identity for the once-punctured hyperbolic torus,
  $$
  \sum_{\gamma\text{ simple}}
  \frac{1}{1+e^{\ell_\gamma}}
  =
  \frac12,
  $$
  expresses a global geometric quantity as a sum indexed by simple closed geodesics. Generalizations of this identity subsequently become central to Mirzakhani's volume recursion.

- **1992: Edward Witten publishes *Two Dimensional Gauge Theories Revisited*.** Witten develops nonabelian localization using the squared norm of a moment map and applies this machinery to the Yang-Mills functional. His methods extend the computation of symplectic volumes to more general intersection pairings on moduli spaces of flat connections.

- **1992: Maxim Kontsevich proves Witten's conjecture.** Using Jenkins-Strebel differentials, metric ribbon graphs and the matrix Airy integral, Kontsevich translates intersection numbers on moduli spaces of curves into combinatorial expressions and establishes their relationship with the KdV hierarchy.

- **1992: Nigel Hitchin discovers higher-rank analogues of Teichmüller space.** Hitchin identifies distinguished components of character varieties associated with split real Lie groups, initiating the systematic development of higher Teichmüller theory.

- **1994: Zeév Rudnick and Peter Sarnak formulate the quantum unique ergodicity conjecture.** Their conjecture concerns the equidistribution of high-energy Laplace eigenfunctions on negatively curved manifolds and creates a major research interface between spectral geometry, arithmetic and dynamical systems.

- **1994-1995: Lisa Jeffrey and Frances Kirwan develop rigorous nonabelian localization formulas.** Their residue formulas provide systematic methods for calculating intersection pairings on symplectic quotients and mathematically develop techniques motivated by Witten's gauge-theoretic arguments.

- **1994-1995: Maxim Kontsevich and Yuri Manin develop Gromov-Witten theory.** Their work establishes a framework for enumerative invariants of stable maps, quantum cohomology and cohomological field theories, extending intersection theory beyond moduli spaces of curves.

- **1995: Wenzhi Luo, Zeév Rudnick and Peter Sarnak improve Selberg-type spectral estimates.** Their work applies methods from automorphic $L$-functions to restrict non-tempered representations, providing progress toward the Ramanujan and Selberg conjectures.

- **1997-1999: Ezra Getzler and Carel Faber investigate tautological relations.** Their work establishes explicit relationships among natural cohomology classes on moduli spaces of curves and formulates conjectural structural descriptions of tautological rings.

- **1999: Tom Graber and Rahul Pandharipande establish virtual localization.** They extend equivariant localization to spaces equipped with suitable obstruction theories and virtual fundamental classes, making it possible to compute Gromov-Witten invariants and moduli-space intersection numbers through decorated fixed-point graphs.

### 2000-2010: The Convergence of Hyperbolic and Enumerative Geometry

- **2000: Carel Faber and Rahul Pandharipande develop the theory of Hodge integrals through Gromov-Witten theory.** Their application of virtual localization establishes systematic computational methods for integrating characteristic classes of Hodge bundles over moduli spaces of curves.

- **2000-2001: Torsten Ekedahl, Sergei Lando, Michael Shapiro and Alek Vainshtein establish the ELSV formula.** Their theorem expresses Hurwitz numbers counting branched coverings of the sphere in terms of Hodge integrals on moduli spaces of curves, connecting enumerative geometry with permutation combinatorics.

- **2000: Andrei Okounkov relates Hurwitz numbers to integrable hierarchies.** His work demonstrates that generating functions arising from branched-cover enumeration satisfy integrable equations, establishing another route between representation theory, algebraic geometry and mathematical physics.

- **2002-2003: Henry Kim, Freydoon Shahidi and Peter Sarnak advance automorphic functoriality.** Their results on symmetric-power transfers and estimates toward temperedness produce the Kim-Sarnak bound
  $$
  \lambda\geq
  \frac{975}{4096}
  =
  \frac14-\left(\frac7{64}\right)^2.
  $$
  This substantially narrows the possible range of exceptional eigenvalues in Selberg's conjecture.

- **2003: Tamás Hausel and Michael Thaddeus investigate mirror symmetry for Higgs-bundle moduli.** Their work relates moduli spaces associated with Langlands-dual groups and connects Hitchin systems with mirror symmetry and arithmetic geometry.

- **2004-2006: Elon Lindenstrauss establishes arithmetic quantum unique ergodicity results.** Using measure rigidity and homogeneous dynamics, Lindenstrauss proves equidistribution results for Hecke eigenfunctions on arithmetic hyperbolic surfaces, demonstrating the power of dynamical methods in spectral problems.

- **2006: François Labourie introduces Anosov representations.** The dynamical characterization of higher-rank representations provides a framework for extending convex cocompactness, boundary maps and deformation theory beyond rank-one geometry.

- **2006: Vladimir Fock and Alexander Goncharov develop higher Teichmüller theory through positivity.** Their use of positive representations, cluster coordinates and Poisson structures establishes new algebraic and geometric descriptions of moduli spaces of local systems.

- **2006: Anton Kapustin and Edward Witten develop a gauge-theoretic approach to geometric Langlands.** Their interpretation of dualities in four-dimensional supersymmetric gauge theory connects geometric representation theory, Hitchin systems and mirror symmetry.

- **2007: Maryam Mirzakhani establishes recursive formulas for Weil-Petersson volumes.** By generalizing McShane's identity and integrating over mapping class group orbits of simple multicurves, she expresses volumes of moduli spaces of bordered hyperbolic surfaces in terms of lower-dimensional moduli spaces.

- **2007: Maryam Mirzakhani proves Witten's conjecture through hyperbolic geometry.** Applying Hamiltonian reduction and the Duistermaat-Heckman theorem to boundary rotations, she establishes the cohomological identity
  $$
  [\omega_{\mathrm{WP}}(L)]
  =
  2\pi^2\kappa_1
  +
  \frac12\sum_i L_i^2\psi_i.
  $$
  Consequently, Weil-Petersson volumes become generating polynomials for tautological intersection numbers:
  $$
  V_{g,n}(L)
  =
  \frac{1}{(3g-3+n)!}
  \int_{\overline{\mathcal M}_{g,n}}
  \left(
  2\pi^2\kappa_1+
  \frac12\sum_iL_i^2\psi_i
  \right)^{3g-3+n}.
  $$
  Her volume recursion recovers the Virasoro constraints and thereby establishes a new proof of the Witten-Kontsevich theorem.

- **2007: Maxim Kazarian and Sergei Lando establish an algebro-geometric proof of Witten's conjecture.** Their argument uses the ELSV formula and integrable structures governing Hurwitz numbers to recover the Witten-Kontsevich theorem through branched-cover enumeration.

- **2007: Bertrand Eynard and Nicolas Orantin introduce topological recursion.** Their formalism recursively constructs higher-genus invariants from spectral curves and provides a common framework for matrix models, enumerative geometry and, through appropriate transforms, Weil-Petersson volume recursion.

- **2008: Joel Friedman proves Alon's second-eigenvalue conjecture.** By developing refined trace estimates and controlling problematic local subgraphs known as tangles, Friedman establishes asymptotically optimal spectral gaps for random regular graphs. His techniques subsequently inspire analogous developments in random hyperbolic geometry.

- **2008: Maryam Mirzakhani establishes asymptotic counting results for simple closed geodesics.** Her work relates the polynomial growth of simple geodesics to measured laminations and the geometry of moduli spaces, contrasting sharply with the exponential growth of all closed geodesics.

### 2010-2020: Higher Structures, Dynamics and Asymptotic Geometry

- **2010: Carel Faber, Sergey Shadrin and Dimitri Zvonkine prove Witten's higher-spin conjecture.** They establish that intersection theory on moduli spaces of $r$-spin curves is governed by the corresponding Gelfand-Dickey integrable hierarchy, extending the original Witten-Kontsevich theorem.

- **2010-2012: Mark Andrea de Cataldo, Tamás Hausel and Luca Migliorini introduce the $P=W$ conjecture.** They propose that nonabelian Hodge theory identifies the perverse filtration arising from the Hitchin fibration with the weight filtration on character-variety cohomology, and establish the correspondence in rank two.

- **2011-2015: Maryam Mirzakhani and Peter Zograf investigate large-genus asymptotics of Weil-Petersson volumes.** Their estimates for volumes and volume ratios provide essential quantitative tools for studying the typical geometry of high-genus hyperbolic surfaces.

- **2012-2015: Alex Eskin, Maryam Mirzakhani and Amir Mohammadi establish measure and orbit-closure classification results.** Their work demonstrates that invariant measures and orbit closures in strata of translation surfaces possess remarkably rigid structures, revealing parallels between Teichmüller dynamics and homogeneous dynamics.

- **2012-2015: Aaron Pixton, Rahul Pandharipande and Dimitri Zvonkine develop tautological relations from $3$-spin theory.** Their work expresses relations among tautological classes through stable graphs and establishes a vast family of relations conjectured to generate all tautological relations in the appropriate setting.

- **2015: Martin Bridgeman, Richard Canary, François Labourie and Andrés Sambarino develop pressure metrics for Anosov representations.** Using thermodynamic formalism, they construct geometric structures on representation spaces that recover Weil-Petersson geometry on the Fuchsian locus, thereby connecting dynamics, deformation theory and rigidity.

- **2016-2017: Felix Janda derives tautological relations from equivariant Gromov-Witten theory.** His work establishes relationships between the equivariant theory of $\mathbb P^1$, higher-spin structures and relations in tautological rings, further demonstrating the power of localization in moduli-space geometry.

- **2016-2018: Semyon Dyatlov and Joshua Zahl develop fractal uncertainty principles for spectral problems.** Their methods exploit the fractal geometry of limit sets to establish resonance gaps for hyperbolic dynamical systems, connecting harmonic analysis with discrete groups and spectral theory.

- **2019: Maryam Mirzakhani and Bram Petri establish Poisson statistics for random hyperbolic surfaces.** Using Weil-Petersson integration, they show that suitable counts of short primitive closed geodesics exhibit asymptotically independent Poisson distributions as the genus tends to infinity.

- **2019: Phil Saad, Stephen Shenker and Douglas Stanford relate Jackiw-Teitelboim gravity to matrix integrals.** Their work identifies Weil-Petersson volumes as fundamental ingredients in gravitational partition functions, bringing Mirzakhani's volume theory into contemporary research on quantum gravity and random matrix theory.

### 2020-2026: Random Geometry and Modern Spectral Theory

- **2020-2021: Amol Aggarwal establishes large-genus asymptotics for intersection numbers and related geometric quantities.** These results provide refined estimates for moduli-space invariants and strengthen the quantitative foundations of probabilistic hyperbolic geometry.

- **2021-2022: Yunhui Wu and Yuhao Xue, and independently Michael Lipnowski and Alex Wright, investigate spectral gaps of Weil-Petersson random surfaces.** Their use of averaged trace formulas and large-genus geometry establishes high-probability spectral gaps approaching $3/16$, reproducing Selberg's classical threshold in a probabilistic geometric setting.

- **2021-2023: Will Hide and Michael Magee establish near-optimal spectral gaps through random covering spaces.** By combining hyperbolic geometry with random permutation representations and operator theory, they construct closed hyperbolic surfaces whose first positive Laplace eigenvalues approach $1/4$ as the genus increases.

- **2022: Michael Magee, Frédéric Naud and Doron Puder establish spectral-gap results for random covers of compact hyperbolic surfaces.** Their work combines surface-group representations with geometric trace methods to obtain high-probability relative spectral gaps approaching $3/16$.

- **2022-2024: Davesh Maulik and Junliang Shen, and independently Tamás Hausel, Anton Mellit, Alexandre Minets and Olivier Schiffmann, prove the $P=W$ conjecture in the standard coprime-degree $\mathrm{GL}_n$ setting.** These results establish a deep correspondence between filtrations arising from algebraic geometry and representation theory, culminating several decades of developments in nonabelian Hodge theory.

- **2023-2025: Nalini Anantharaman and Laura Monk develop Friedman-Ramanujan functions in random hyperbolic geometry.** They organize closed geodesics by local topological types and study large-genus expansions of averaged length statistics. Their methods adapt the cancellation and tangle-control mechanisms of random graph theory to hyperbolic surfaces.

- **2025: Nalini Anantharaman and Laura Monk establish asymptotically optimal spectral gaps for Weil-Petersson random surfaces.** By combining extensions of Mirzakhani's integration techniques, large-genus volume estimates and the Selberg trace formula, they establish that, for every $\varepsilon>0$,
  $$
  \lim_{g\to\infty}
  \mathbb P_{\mathrm{WP}}
  \left(
  \lambda_1(X)\geq\frac14-\varepsilon
  \right)=1.
  $$
  This result constitutes a probabilistic counterpart of Selberg's arithmetic conjecture and brings together techniques developed in symplectic geometry, intersection theory, hyperbolic geometry and spectral analysis.

- **2025: Michael Magee, Doron Puder and Ramon van Handel establish strong convergence of random permutation representations of surface groups.** Their work connects operator norms of random finite-dimensional representations with those of the regular representation, producing near-optimal relative spectral gaps for random covers of closed hyperbolic surfaces.

- **2025-2026: Quantitative refinements of random spectral-gap theorems emerge.** Researchers investigate polynomial convergence rates, refined trace estimates and stronger control of exceptional eigenvalues, moving beyond qualitative convergence toward the universal-cover spectral threshold.

- **2026: Samir Canning, Hannah Larson and Johannes Schmitt investigate the completeness of $3$-spin relations for compact-type moduli spaces.** Their work establishes new cases of completeness and examines the relationship between tautological relations and the Gorenstein property. These developments are reported in a recent preprint.

- **2026: Aaron Pixton reports a counterexample to Faber's Gorenstein conjecture for $\mathcal M_{25}$.** His preprint demonstrates that the conjectural pairing structure of the tautological ring of smooth curves does not persist in every genus, motivating a reconsideration of the expected structure of tautological rings.

### Contemporary Research Directions and Open Problems

- **Selberg's $1/4$-conjecture.** The exclusion of all positive discrete Laplace eigenvalues below $1/4$ on congruence surfaces remains a fundamental arithmetic problem. Its resolution would establish the corresponding archimedean temperedness assertion for automorphic representations and represents an important special case of the broader Ramanujan conjecture.

- **Optimal spectral gaps for closed hyperbolic surfaces.** Although near-optimal spectral gaps are now known to occur asymptotically, the precise behavior of
  $$
  \Lambda_g=\sup_{X\in\mathcal M_g}\lambda_1(X)
  $$
  and the geometry of maximizing surfaces remain important research problems.

- **Arithmetic versus probabilistic spectral geometry.** The recent success of random surface models raises the question of whether techniques based on geometric averaging, trace formulas and representation-theoretic convergence can be adapted to deterministic arithmetic families. Probabilistic spectral-gap results do not directly imply Selberg's conjecture.

- **Fine spectral statistics of random hyperbolic surfaces.** Understanding the fluctuations, distribution and correlations of Laplace eigenvalues near the universal-cover threshold constitutes a natural continuation of current spectral-gap results and may reveal deeper connections with random matrix theory.

- **Completeness of Pixton's tautological relations.** Determining whether the relations arising from $3$-spin theory generate all tautological relations remains a central problem in the intersection theory of moduli spaces of curves.

- **Structure of tautological rings.** Recent counterexamples to conjectural Gorenstein properties motivate the search for alternative structural descriptions of tautological rings, their socles and intersection pairings.

- **Non-tautological cohomology of moduli spaces.** Understanding cohomological information not generated by standard geometric constructions remains a major challenge beyond the intersection-theoretic framework developed by Mumford, Witten and Kontsevich.

- **Hyperbolic interpretations of higher-spin theories.** The success of Mirzakhani's geometric proof of Witten's conjecture motivates the search for analogous geometric interpretations and recursive constructions for higher-spin intersection theories.

- **Extensions of the $P=W$ correspondence.** Generalizations to broader classes of reductive groups, singular moduli spaces and non-coprime settings constitute an active direction in nonabelian Hodge theory.

- **Higher Teichmüller geometry and dynamics.** Extending classical rigidity, counting and equidistribution theorems to Anosov representations and higher-rank character varieties remains a substantial research programme.

- **Optimal resonance gaps for discrete groups.** The study of resonances for convex cocompact hyperbolic manifolds connects spectral theory with Patterson-Sullivan measures, fractal uncertainty principles and the dynamics of discrete groups.

- **Quantum unique ergodicity in nonarithmetic settings.** Understanding the asymptotic distribution of Laplace eigenfunctions on general negatively curved manifolds remains a central problem at the intersection of classical dynamics and quantum mechanics.

- **Spectral geometry of thin groups.** Obtaining effective and optimal spectral estimates for congruence families of infinite-index subgroups of arithmetic lattices connects expansion, orbit counting, fractal geometry and analytic number theory.

- **Random hyperbolic geometry in higher dimensions.** Developing probabilistic models of higher-dimensional hyperbolic manifolds with controllable geometric and spectral invariants remains challenging, particularly because Mostow rigidity prevents a direct analogue of the deformation-space approach available for surfaces.
