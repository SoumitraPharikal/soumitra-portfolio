---
title: "Statistical Mechanics (PHY306)"
courseCode: "PHY306"
subject: "Ensemble Theory, Quantum Statistics & Phase Transitions"
date: "Spring 2027, Semester VI"
typesetEngine: "XeLaTeX, LuaLaTeX, tcolorbox, TikZ"
pdfPath: "/notes/PHY306_Statistical_Mechanics_Compendium.pdf"
pageCount: 78
status: "available"
topicsCovered:
  - "Phase space geometry, Liouville's theorem, microcanonical ensemble, and the Gibbs paradox"
  - "Canonical and grand canonical partition functions, generalized equipartition, and thermodynamic fluctuations"
  - "Quantum statistical density matrices, indistinguishable particles, and MB/BE/FD distributions"
  - "Degenerate Fermi gas (Sommerfeld expansion, zero-point pressure) and Bose-Einstein condensation"
featured: true
order: 9
---

## Course Overview

A comprehensive, publication-grade LaTeX compendium for `PHY306: Statistical Mechanics`, covering classical and quantum ensemble theory, density matrix mechanics, ideal degenerate quantum gases, photon thermodynamics, and lattice vibrational modes in the Department of Physical Sciences at IISER Berhampur. Typeset in **XeLaTeX, LuaLaTeX, tcolorbox, TikZ** across 78 pages of complete theory, worked examples, practice problems, and solved past examination papers (quizzes, mid-sems, and end-sems).

---

## Representative Mathematical Formulations

### 1. Phase Space Dynamics & Liouville's Theorem

The microstate of an $N$-particle classical system evolves in $6N$-dimensional phase space $\Gamma$. The phase space probability density $\rho(q, p, t)$ satisfies the incompressibility condition along Hamiltonian trajectories:

$$\frac{d\rho}{dt} = \frac{\partial\rho}{\partial t} + \{\rho, H\} = 0, \qquad \frac{\partial\rho}{\partial t} = -\sum_{i=1}^{3N} \left[ \frac{\partial\rho}{\partial q_i}\dot{q}_i + \frac{\partial\rho}{\partial p_i}\dot{p}_i \right]$$

For stationary equilibrium ensembles, $\frac{\partial\rho}{\partial t} = 0 \implies \{\rho, H\} = 0$, requiring $\rho$ to depend on phase coordinates solely through the constants of motion (energy $H$).

---

### 2. Microcanonical Ensemble & The Sackur-Tetrode Equation

For an isolated system with macrostate $(E, V, N)$, the microcanonical phase volume of the energy shell is determined by integrating over the $3N$-dimensional momentum hypersphere:

$$\Omega(E, V, N) = \frac{1}{N! h^{3N}} \int_{E \le H(q,p) \le E + \Delta E} d^{3N}q\, d^{3N}p = \frac{V^N}{N! h^{3N}} \frac{(2\pi m E)^{3N/2}}{\Gamma(3N/2 + 1)}$$

Applying the Boltzmann entropy relation $S = k_B \ln \Omega$ and Stirling's approximation yields the resolution of the Gibbs paradox and the Sackur-Tetrode equation:

$$S(E, V, N) = N k_B \left[ \ln\left( \frac{V}{N} \left(\frac{4\pi m E}{3N h^2}\right)^{3/2} \right) + \frac{5}{2} \right]$$

From which the fundamental thermodynamic variables follow:

$$\frac{1}{T} = \left(\frac{\partial S}{\partial E}\right)_{V, N} \implies E = \frac{3}{2} N k_B T, \qquad \frac{P}{T} = \left(\frac{\partial S}{\partial V}\right)_{E, N} \implies P V = N k_B T$$

---

### 3. Canonical & Grand-Canonical Partition Functions

In contact with a thermal bath at inverse temperature $\beta = 1/(k_B T)$ and particle reservoir with chemical potential $\mu$:

$$Z(\beta, V, N) = \frac{1}{N! h^{3N}} \int e^{-\beta H(q,p)}\, d^{3N}q\, d^{3N}p, \qquad \mathcal{Z}(\beta, V, \mu) = \sum_{N=0}^\infty e^{\beta\mu N} Z(\beta, V, N) = \operatorname{Tr}\left[e^{-\beta(\hat{H} - \mu\hat{N})}\right]$$

Thermodynamic connection bridges partition functions with free energy and grand potential:

$$F(T, V, N) = -k_B T \ln Z, \qquad \Phi(T, V, \mu) = -k_B T \ln \mathcal{Z} = -P V$$

Microscopic fluctuations quantify physical response functions:

$$\sigma_E^2 = \langle E^2 \rangle - \langle E \rangle^2 = -\frac{\partial\langle E \rangle}{\partial\beta} = k_B T^2 C_V, \qquad \sigma_N^2 = \langle N^2 \rangle - \langle N \rangle^2 = k_B T \left(\frac{\partial\langle N \rangle}{\partial\mu}\right)_{T, V} = \frac{\langle N \rangle^2 k_B T \kappa_T}{V}$$

Demonstrating relative fluctuations scale as $1/\sqrt{N} \to 0$ in the thermodynamic limit.

---

### 4. Quantum Statistics: Unified Occupation & Density Matrix

The thermal equilibrium density matrix $\hat{\rho} = \frac{1}{\mathcal{Z}} e^{-\beta(\hat{H} - \mu\hat{N})}$ for indistinguishable non-interacting quantum particles yields the unified single-particle orbital occupation:

$$\langle n_k \rangle = \frac{1}{e^{\beta(\epsilon_k - \mu)} + \alpha}, \qquad \alpha = \begin{cases} 0 & \text{Maxwell-Boltzmann} \\ -1 & \text{Bose-Einstein} \\ +1 & \text{Fermi-Dirac} \end{cases}$$

With density of states for 3D non-relativistic particles of spin $s$:

$$g(\epsilon) = \frac{g_s V}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2} \sqrt{\epsilon}, \qquad g_s = 2s + 1$$

---

### 5. Degenerate Fermi Gas & The Sommerfeld Expansion

At low temperatures $T \ll T_F$, the Fermi surface is sharp with Fermi energy $\epsilon_F = \frac{\hbar^2}{2m}(3\pi^2 n)^{2/3}$. The Sommerfeld lemma evaluates thermal integrals:

$$\int_0^\infty \frac{\phi(\epsilon)\, d\epsilon}{e^{\beta(\epsilon - \mu)} + 1} = \int_0^\mu \phi(\epsilon)\, d\epsilon + \frac{\pi^2}{6}(k_B T)^2 \phi'(\mu) + \mathcal{O}(T^4)$$

Yielding the temperature dependence of the chemical potential and the electronic linear heat capacity:

$$\mu(T) = \epsilon_F \left[ 1 - \frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2 + \dots \right], \qquad C_V = \frac{\pi^2}{2} N k_B \left(\frac{T}{T_F}\right)$$

The quantum zero-point degeneracy pressure supports compact astrophysical remnants:

$$P_0 = \frac{2}{5} \frac{N}{V} \epsilon_F = \frac{(3\pi^2)^{2/3}\hbar^2}{5m}\left(\frac{N}{V}\right)^{5/3}$$

---

### 6. Ideal Bose Gas & Bose-Einstein Condensation (BEC)

Because chemical potential for bosons must satisfy $\mu \le 0$, saturation of the excited-state integral triggers macro-occupation of the $\mathbf{k} = 0$ ground state below critical temperature $T_c$:

$$T_c = \frac{h^2}{2\pi m k_B} \left( \frac{N}{V \zeta(3/2)} \right)^{2/3} \approx \frac{0.527\, h^2}{m k_B} \left(\frac{N}{V}\right)^{2/3}$$

The condensed fraction exhibits pure power-law order parameter behavior:

$$\frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^{3/2} \quad (T < T_c), \qquad P(T) = \zeta(5/2) \left(\frac{2\pi m}{h^2}\right)^{3/2} (k_B T)^{5/2} \quad \text{(independent of } V\text{)}$$

---

## Syllabus & Comprehensive Modular Breakdown

1. **Part I: Foundations of Statistical Mechanics**
   - Microscopic states, phase space trajectories, and statistical ensembles.
   - Derivation of Liouville's theorem and phase density conservation.
   - Ergodic hypothesis, microstate probability distributions, and macroscopic observables.

2. **Part II: The Microcanonical Ensemble**
   - Phase volume and density of states for isolated systems $(E, V, N)$.
   - Statistical entropy, temperature definition, and the first law of thermodynamics.
   - Ideal gas phase volume in $3N$ dimensions, Gibbs paradox, and Sackur-Tetrode formula.
   - Spin-1/2 paramagnet in an external magnetic field and 1D harmonic oscillator lattices.

3. **Part III: The Canonical Ensemble**
   - Boltzmann factor and canonical partition function $Z(T, V, N)$.
   - Thermodynamic potentials: Helmholtz free energy $F$, entropy, and internal energy.
   - Generalised equipartition theorem: $\langle x_i \partial H/\partial x_j \rangle = \delta_{ij} k_B T$.
   - Quantum harmonic oscillators, Planck radiation oscillators, and two-level systems.

4. **Part IV: The Grand-Canonical Ensemble**
   - Open systems with variable particle number: chemical potential $\mu$ and grand partition function $\mathcal{Z}(T, V, \mu)$.
   - Grand potential $\Phi = -PV$ and connection to isothermal compressibility $\kappa_T$.
   - Particle number fluctuations $\sigma_N^2 = \langle N \rangle k_B T \kappa_T / v$.

5. **Part V: Quantum Statistical Mechanics & The Density Matrix**
   - Pure state ensembles vs. statistical mixtures: density operator $\hat{\rho}$.
   - Von Neumann quantum Liouville equation $i\hbar \dot{\hat{\rho}} = [\hat{H}, \hat{\rho}]$.
   - Canonical and grand-canonical density operators for indistinguishable quantum particles.

6. **Part VI: Three Statistics (Maxwell-Boltzmann, Bose-Einstein, Fermi-Dirac)**
   - Symmetric and antisymmetric state counting for bosons and fermions.
   - Derivation of the three distributions via grand partition functions.
   - Free particle density of states in $d$ dimensions and classical correspondence limits.

7. **Part VII: The Ideal Fermi Gas & Magnetism**
   - Fermi surface, Fermi momentum $k_F$, and zero-temperature ground-state energy $E_0 = \frac{3}{5}N\epsilon_F$.
   - The Sommerfeld expansion technique and low-temperature linear heat capacity $C_V \propto T$.
   - Pauli spin paramagnetism and Landau orbital diamagnetism of the conduction electron gas.

8. **Part VIII: The Ideal Bose Gas & Black-Body Radiation**
   - Bose gas equation of state, chemical potential singularity at $\mu \to 0^-$, and Bose-Einstein condensation.
   - Condensate fraction $N_0/N = 1 - (T/T_c)^{3/2}$ and thermodynamic behavior below $T_c$.
   - Relativistic photon gas ($\mu = 0$): mode density, Planck spectral distribution, Stefan-Boltzmann law, and Wien displacement.

9. **Part IX: Lattice Vibrations & Specific Heat of Solids**
   - Classical Dulong-Petit specific heat law and its quantum cryogenic breakdown.
   - Einstein model of independent harmonic oscillators: optical phonon freeze-out.
   - Debye model of continuum acoustic waves: Debye frequency $\omega_D$, Debye temperature $\Theta_D$, and the cryogenic $T^3$ specific heat law.

10. **Part X: Supplementary Derivations & Scaling Relations**
    - Exact second-moment expansion of the Sommerfeld lemma.
    - Low-temperature heat capacity of the Bose gas below $T_c$: $C_V \propto T^{3/2}$.
    - General scaling argument for equation of state: $PV = \frac{2}{3}E$ (non-relativistic) vs. $PV = \frac{1}{3}E$ (ultra-relativistic).

11. **Part XI: Applications & Interacting Systems**
    - Microscopic interpretation of heat, work, and the Third Law of Thermodynamics.
    - Internal degrees of freedom: rotational and vibrational modes of diatomic gases.
    - Exactly solvable interacting model: 1D Ising chain via the transfer matrix method.

12. **Part XII-XV: Conceptual Review, Solved Past Papers & Mathematical Toolkit**
    - Viva-style conceptual review: common theoretical pitfalls and physical intuitions.
    - Complete step-by-step solutions for past quizzes, mid-semester, and end-semester examinations at IISER Berhampur.
    - Mathematical toolkit: Stirling series, Gaussian/Gamma integrals, Bose-Fermi integrals, and Legendre transforms.
