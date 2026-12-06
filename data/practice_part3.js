window.ECE_UNIT_PRACTICE = window.ECE_UNIT_PRACTICE || {};

Object.assign(window.ECE_UNIT_PRACTICE, {
  "emg-01": {
    lab: {
      toolId: "python",
      title: "3D Vector Field Curl & Divergence Visualizer",
      task: "Plot a radial electric-field proxy $\\mathbf{F} = (x, y)/r^2$ vs. a solenoidal magnetic-field proxy $\\mathbf{B} = (-y, x)/r^2$ using `matplotlib.pyplot.quiver` in Python and evaluate numerical curl/divergence.",
      verify: "Confirm $\\nabla \\times \\mathbf{E} \\approx 0$ away from origin while $\\nabla \\cdot \\mathbf{B} \\approx 0$ everywhere."
    },
    quiz: {
      question: "By Stokes' Theorem, the closed line integral $\\oint_C \\mathbf{B} \\cdot d\\mathbf{l}$ around boundary contour $C$ equals which surface integral over $S$?",
      options: ["$\\iint_S (\\nabla \\cdot \\mathbf{B})\\,dS$", "$\\iint_S (\\nabla \\times \\mathbf{B}) \\cdot d\\mathbf{S}$", "$\\iiint_V \\mathbf{B}\\,dV$", "$\\nabla(\\mathbf{B}\\cdot d\\mathbf{S})$"],
      answer: 1,
      explanation: "Stokes' Theorem relates circulation around a closed loop $C$ to the flux of the curl $\\nabla \\times \\mathbf{B}$ through any spanning surface $S$."
    }
  },
  "emg-02": {
    lab: {
      toolId: "python",
      title: "2D Laplace Finite-Difference Parallel-Plate Solver",
      task: "Solve $\\nabla^2 V = 0$ on a $60\\times 60$ grid in NumPy with top plate at $+5\\text{ V}$, bottom plate at $0\\text{ V}$, and grounded walls using 500 Gauss-Seidel/Jacobi relaxation iterations.",
      verify: "Plot equipotential contours and fringing electric field vectors (`-np.gradient(V)`) near the plate edges."
    },
    quiz: {
      question: "If you halve the dielectric thickness $d$ between parallel capacitor plates while inserting a dielectric with $\\varepsilon_r = 4$, by what factor does capacitance $C$ change?",
      options: ["$2\\times$", "$4\\times$", "$8\\times$", "$16\\times$"],
      answer: 2,
      explanation: "$C = \\varepsilon_0 \\varepsilon_r A / d$: multiplying $\\varepsilon_r$ by 4 and dividing $d$ by 2 yields $4 / 0.5 = 8\\times$ capacitance."
    }
  },
  "emg-03": {
    lab: {
      toolId: "python",
      title: "Biot-Savart Helmholtz Coil Magnetic Field Plot",
      task: "Numerically integrate the Biot-Savart law along two circular loops of radius $R$ separated by distance $d = R$ in Python and plot axial $B_z(z)$.",
      verify: "Confirm $dB_z/dz = 0$ and $d^2 B_z/dz^2 = 0$ at the midpoint, producing a flat uniform magnetic field zone."
    },
    quiz: {
      question: "According to Gauss's Law for Magnetism ($\\nabla \\cdot \\mathbf{B} = 0$), what is the total magnetic flux $\\Phi_B$ exiting any closed 3D surface?",
      options: ["Proportional to enclosed DC current", "Always identically zero", "Equal to enclosed charge over $\\varepsilon_0$", "Inversely proportional to surface area"],
      answer: 1,
      explanation: "Because magnetic monopoles do not exist, every magnetic field line entering a closed surface must also exit it, giving $\\oint_S \\mathbf{B}\\cdot d\\mathbf{S} = 0$."
    }
  },
  "emg-04": {
    lab: {
      toolId: "ltspice",
      title: "Mutual Inductance Transformer & Lenz Opposition",
      task: "Simulate two coupled inductors (`K1 L1 L2 0.95`) in LTspice driven by a sinusoidal current source on `L1` and inspect open-circuit vs. shorted-load induced voltage on `L2`.",
      verify: "Verify dot polarity matches $v_2 = M\\,di_1/dt$ and Lenz's law opposes flux changes when `L2` is loaded."
    },
    quiz: {
      question: "Why was Maxwell's addition of the displacement current term $\\varepsilon \\frac{\\partial \\mathbf{E}}{\\partial t}$ to Ampere's Law essential?",
      options: ["To explain superconducting DC wires", "To make Ampere's Law consistent with charge conservation across capacitor gaps and predict propagating electromagnetic waves", "To eliminate magnetic fields in free space", "To calculate resistor noise"],
      answer: 1,
      explanation: "Displacement current bridges open capacitor gaps and couples time-varying $\\mathbf{E}$ and $\\mathbf{B}$ fields into the electromagnetic wave equation."
    }
  },
  "emg-05": {
    lab: {
      toolId: "python",
      title: "Copper Skin Depth & Brewster Angle Calculator",
      task: "Plot copper skin depth $\\delta(f) = 1/\\sqrt{\\pi f \\mu \\sigma}$ from 60 Hz to 10 GHz in Python alongside Fresnel reflection coefficients $|\\Gamma_\\parallel(\\theta_i)|$ and $|\\Gamma_\\perp(\\theta_i)|$ for air-to-FR4 ($\\varepsilon_r = 4.2$).",
      verify: "Verify copper $\\delta \\approx 2.1\\,\\mu\\text{m}$ at 1 GHz and observe zero parallel-polarization reflection at Brewster's angle $\\theta_B = \\arctan(\\sqrt{4.2}) \\approx 64^\\circ$."
    },
    quiz: {
      question: "If copper skin depth at $1\\text{ MHz}$ is $\\approx 66\\,\\mu\\text{m}$, what is it at $100\\text{ MHz}$?",
      options: ["$6.6\\,\\mu\\text{m}$", "$16.5\\,\\mu\\text{m}$", "$33\\,\\mu\\text{m}$", "$660\\,\\mu\\text{m}$"],
      answer: 0,
      explanation: "Skin depth scales as $1/\\sqrt{f}$; increasing frequency by $100\\times$ shrinks skin depth by $\\sqrt{100} = 10\\times$ to $6.6\\,\\mu\\text{m}$."
    }
  },
  "emg-06": {
    lab: {
      toolId: "python",
      title: "WR-90 Rectangular Waveguide Cutoff & Dispersion",
      task: "Compute $TE_{10}, TE_{20}, TE_{01}$ cutoff frequencies for WR-90 X-band waveguide ($a = 22.86\\text{ mm}$, $b = 10.16\\text{ mm}$) in Python and plot phase velocity $v_p(f)$ vs. group velocity $v_g(f)$.",
      verify: "Confirm dominant $TE_{10}$ cutoff is $6.56\\text{ GHz}$ and $v_p \\cdot v_g = c^2$ above cutoff."
    },
    quiz: {
      question: "Can a hollow rectangular metallic waveguide support a pure TEM (Transverse Electromagnetic) propagation mode?",
      options: ["Yes, at all frequencies above DC", "No—a single-conductor hollow pipe cannot sustain a static-like transverse potential difference, so only TE and TM modes propagate", "Only for circular cross-sections", "Only below cutoff frequency"],
      answer: 1,
      explanation: "TEM waves require at least two disconnected conductors (like coax or microstrip) to support a non-zero $\\nabla \\times \\mathbf{E} = 0$ transverse potential."
    }
  },
  "emg-07": {
    lab: {
      toolId: "python",
      title: "Optical Fiber Numerical Aperture & Dispersion Budget",
      task: "Write a Python script calculating Numerical Aperture $\\text{NA} = \\sqrt{n_1^2 - n_2^2}$, acceptance cone angle, and $V$-number ($V = \\frac{2\\pi a}{\\lambda}\\text{NA}$) across wavelengths 850 nm, 1310 nm, and 1550 nm.",
      verify: "Verify single-mode condition $V < 2.405$ holds at 1310 nm and 1550 nm for standard $9\\,\\mu\\text{m}$ SMF-28 core."
    },
    quiz: {
      question: "What physical condition guarantees single-mode propagation in a step-index optical fiber?",
      options: ["Normalized frequency parameter $V < 2.405$", "Core refractive index less than cladding ($n_1 < n_2$)", "Fiber diameter larger than 1 mm", "Zero chromatic dispersion"],
      answer: 0,
      explanation: "Below the first root of the Bessel function $J_0$ ($V = 2.405$), all higher-order modes cut off, leaving only the fundamental $\\text{LP}_{01}$ mode."
    }
  },
  "emg-08": {
    lab: {
      toolId: "python",
      title: "Half-Wave Dipole vs. Short Dipole Pattern Plot",
      task: "Plot the normalized elevation radiation pattern $F(\\theta) = \\frac{\\cos(\\frac{\\pi}{2}\\cos\\theta)}{\\sin\\theta}$ of a half-wave dipole in Python `polar` coordinates and numerically integrate directivity.",
      verify: "Confirm peak directivity integrates to $D \\approx 1.64$ ($2.15\\text{ dBi}$) with deep nulls along the wire axis ($\\theta = 0^\\circ, 180^\\circ$)."
    },
    quiz: {
      question: "What are the theoretical input impedance and directivity of a lossless resonant half-wave ($\\lambda/2$) thin dipole in free space?",
      options: ["$50\\,\\Omega,\\; 0\\text{ dBi}$", "$73 + j42.5\\,\\Omega,\\; 2.15\\text{ dBi}$", "$377\\,\\Omega,\\; 6\\text{ dBi}$", "$36.5\\,\\Omega,\\; 5.15\\text{ dBi}$"],
      answer: 1,
      explanation: "A classic $\\lambda/2$ dipole has $Z_{\\text{in}} \\approx 73 + j42.5\\,\\Omega$ (or $\\approx 73\\,\\Omega$ when trimmed ~5% shorter to resonance) and $2.15\\text{ dBi}$ directivity."
    }
  },
  "emg-09": {
    lab: {
      toolId: "openems",
      title: "1D/2D Yee-Grid FDTD Courant Stability Simulation",
      task: "Write a 35-line 1D Yee-grid leapfrog FDTD solver in Python (or run an openEMS tutorial) propagating a Gaussian pulse toward a dielectric slab ($\varepsilon_r = 4$) with Courant number $S = c\\Delta t / \\Delta x$.",
      verify: "Observe partial reflection/transmission at the slab and verify numerical instability immediately explodes if $S > 1$."
    },
    quiz: {
      question: "In an explicit FDTD simulation on a uniform grid of step $\\Delta x$, why must the time step $\\Delta t$ satisfy the Courant-Friedrichs-Lewy (CFL) limit?",
      options: ["To reduce memory RAM usage", "So electromagnetic information does not jump more than one grid cell per time step, preventing exponential numerical instability", "To eliminate PML reflections", "To avoid Fourier transforms"],
      answer: 1,
      explanation: "In $d$ dimensions, $c\\Delta t \\le \\Delta x / \\sqrt{d}$ ensures the numerical domain of dependence encloses the physical wave cone."
    }
  },
  "emg-10": {
    lab: {
      toolId: "python",
      title: "Silicon Rib Waveguide Effective Index & Ring FSR",
      task: "Compute Free Spectral Range $\\text{FSR} = \\lambda^2 / (n_g L)$ in Python for a silicon-on-insulator microring resonator ($R = 10\\,\\mu\\text{m}$, $n_g = 4.2$) around $\\lambda = 1550\\text{ nm}$.",
      verify: "Verify $\\text{FSR} \\approx 9.1\\text{ nm}$ and inspect how radius scales resonance spacing."
    },
    quiz: {
      question: "Why does Silicon-on-Insulator (SOI) allow optical waveguides with tight $5\\,\\mu\\text{m}$ bend radii compared to glass optical fibers?",
      options: ["Silicon has zero absorption at 400 nm", "High refractive index contrast between Si core ($n \\approx 3.48$) and $\\text{SiO}_2$ cladding ($n \\approx 1.44$) strongly confines the optical mode", "SOI uses metallic mirrors on all sides", "Glass fibers have higher index than silicon"],
      answer: 1,
      explanation: "The large $\\Delta n > 2$ index contrast produces strong total internal reflection, keeping bending radiation loss negligible even at micron-scale radii."
    }
  },
  "com-01": {
    lab: {
      toolId: "python",
      title: "Raised-Cosine Pulse Shaping & Eye Diagram",
      task: "Generate random NRZ bits in Python, upsample by 8x, filter through a Raised-Cosine pulse shape ($\\alpha = 0.35$ vs. $\\alpha = 1.0$), add mild noise, and overlay 2-symbol windows to draw an Eye Diagram.",
      verify: "Confirm zero Inter-Symbol Interference (all traces pass cleanly through $\\pm 1$) at exact symbol sampling instants."
    },
    quiz: {
      question: "According to Nyquist's baseband signaling criterion, what is the minimum theoretical channel bandwidth $B$ required to transmit $R_s$ symbols/sec with zero ISI?",
      options: ["$B = R_s / 4$", "$B = R_s / 2$", "$B = R_s$", "$B = 2 R_s$"],
      answer: 1,
      explanation: "An ideal brick-wall sinc pulse requires minimum single-sided bandwidth $B = R_s / 2$ Hz (practical raised-cosine filters use $B = \\frac{1+\\alpha}{2} R_s$)."
    }
  },
  "com-02": {
    lab: {
      toolId: "gnuradio",
      title: "DSB-AM vs. FM Spectrum in GNU Radio / Python",
      task: "Modulate a 1 kHz audio tone onto a 20 kHz carrier in Python or GNU Radio Companion as both AM ($m = 0.8$) and FM ($\\beta = 2.4$), then plot FFT magnitude spectra.",
      verify: "Verify AM has only 2 sidebands at $20 \\pm 1\\text{ kHz}$ while FM produces Bessel-function sideband pairs matching Carson's bandwidth rule."
    },
    quiz: {
      question: "An FM broadcast signal has peak frequency deviation $\\Delta f = 75\\text{ kHz}$ and maximum baseband modulating frequency $f_m = 15\\text{ kHz}$. By Carson's Rule, what is its approximate occupied RF bandwidth?",
      options: ["$30\\text{ kHz}$", "$90\\text{ kHz}$", "$150\\text{ kHz}$", "$180\\text{ kHz}$"],
      answer: 3,
      explanation: "Carson's Rule: $B_{\\text{FM}} \\approx 2(\\Delta f + f_m) = 2(75 + 15) = 180\\text{ kHz}$."
    }
  },
  "com-03": {
    lab: {
      toolId: "gnuradio",
      title: "16-QAM I/Q Constellation & Gray Coding",
      task: "Generate 2,000 random 16-QAM complex symbols in Python or GNU Radio, add complex AWGN at SNR = 20 dB, and plot the real/imaginary (`I` vs. `Q`) constellation scatter plot.",
      verify: "Inspect the 4x4 grid of decision regions and measure Error Vector Magnitude (EVM %)."
    },
    quiz: {
      question: "A wireless modem switches from QPSK to 64-QAM at the same symbol rate $R_s$. How many times higher is the raw bit rate?",
      options: ["$2\\times$", "$3\\times$", "$4\\times$", "$16\\times$"],
      answer: 1,
      explanation: "QPSK carries $\\log_2(4) = 2$ bits/symbol, whereas 64-QAM carries $\\log_2(64) = 6$ bits/symbol — a $6/2 = 3\\times$ increase."
    }
  },
  "com-04": {
    lab: {
      toolId: "python",
      title: "BPSK Monte Carlo BER vs. Theoretical $Q(\\sqrt{2 E_b/N_0})$",
      task: "Run a Monte Carlo BPSK link simulation in Python across $E_b/N_0 = 0\\text{ to } 10\\text{ dB}$ ($10^5$ bits per point) and overlay `0.5 * scipy.special.erfc(np.sqrt(ebn0_lin))`.",
      verify: "Verify simulated BER tracks the analytical waterfall curve and reaches $\\approx 10^{-5}$ near $E_b/N_0 = 9.6\\text{ dB}$."
    },
    quiz: {
      question: "For a known pulse $s(t)$ corrupted by additive white Gaussian noise (AWGN), what linear receiver filter maximizes output SNR at sampling instant $T$?",
      options: ["A high-pass differentiator", "A matched filter whose impulse response is the time-reversed conjugate $h(t) = s^*(T - t)$", "A 1st-order RC low-pass with $RC = 10T$", "A median filter"],
      answer: 1,
      explanation: "By Cauchy-Schwarz, correlating with the matched template $s^*(T-t)$ achieves the theoretical maximum output SNR $= 2E_s/N_0$."
    }
  },
  "com-05": {
    lab: {
      toolId: "python",
      title: "Shannon Capacity Limit & Spectral Efficiency Plot",
      task: "Plot Shannon's spectral efficiency limit $C/B = \\log_2(1 + \\text{SNR})$ vs. $E_b/N_0$ (using $\\text{SNR} = (E_b/N_0)(C/B)$) in Python.",
      verify: "Confirm the curve hits the hard $-1.59\\text{ dB}$ Shannon limit as $C/B \\to 0$ (no error-free communication is possible below $E_b/N_0 = -1.59\\text{ dB}$)."
    },
    quiz: {
      question: "A 1 MHz AWGN channel has an SNR of 15 ($\\approx 11.76\\text{ dB}$). What is its theoretical Shannon channel capacity $C$?",
      options: ["$2\\text{ Mbps}$", "$4\\text{ Mbps}$", "$8\\text{ Mbps}$", "$15\\text{ Mbps}$"],
      answer: 1,
      explanation: "$C = B\\log_2(1 + \\text{SNR}) = 1\\text{ MHz} \\cdot \\log_2(1 + 15) = 1\\text{ MHz} \\cdot 4 = 4\\text{ Mbps}$."
    }
  },
  "com-06": {
    lab: {
      toolId: "python",
      title: "Hamming(7,4) Syndrome Encoder & Single-Bit Corrector",
      task: "Implement the $4\\times 7$ generator matrix $G$ and $3\\times 7$ parity-check matrix $H$ for a Hamming(7,4) block code in NumPy, inject random single-bit flips, and decode via syndrome $s = H r^T \\bmod 2$.",
      verify: "Verify 100% of single-bit errors across all 7 bit positions are pinpointed and corrected cleanly."
    },
    quiz: {
      question: "A linear block code has minimum Hamming distance $d_{\\min} = 5$. How many bit errors per codeword can it ALWAYS correct (hard-decision decoding)?",
      options: ["$1$ bit", "$2$ bits", "$4$ bits", "$5$ bits"],
      answer: 1,
      explanation: "Error-correction capability is $t = \\lfloor (d_{\\min} - 1)/2 \\rfloor = \\lfloor (5 - 1)/2 \\rfloor = 2$ bits."
    }
  },
  "com-07": {
    lab: {
      toolId: "python",
      title: "64-Subcarrier OFDM Modulator with Cyclic Prefix",
      task: "Map 48 QPSK data symbols + zeros into a 64-point IFFT in Python, prepend a 16-sample cyclic prefix, convolve with a 4-tap multipath channel, strip CP, and recover symbols via 64-point FFT + 1-tap FEQ.",
      verify: "Verify zero inter-symbol interference and clean constellation recovery after 1-tap frequency-domain division $Y_k / H_k$."
    },
    quiz: {
      question: "Why does an OFDM transmitter prepend a Cyclic Prefix (copying the tail of each symbol to the front)?",
      options: ["To double transmit power", "To convert linear multipath convolution into circular convolution so subcarriers stay orthogonal and equalize with one complex multiply per bin", "To replace carrier synchronization", "To compress the baseband signal"],
      answer: 1,
      explanation: "As long as the cyclic prefix exceeds channel delay spread, FFT subcarriers suffer zero inter-symbol or inter-carrier interference."
    }
  },
  "com-08": {
    lab: {
      toolId: "python",
      title: "DSSS Gold/PN Sequence Spreading & Despreading",
      task: "Multiply a 10-bit BPSK data stream by a 31-chip PN spreading code (`+1/-1`) in Python, bury it in $-10\\text{ dB}$ narrowband jamming/noise, and correlate with the synchronized PN code.",
      verify: "Confirm $10\\log_{10}(31) \\approx 14.9\\text{ dB}$ processing gain lifts the data bits cleanly above the noise floor."
    },
    quiz: {
      question: "A GPS L1 C/A signal broadcasts data at $50\\text{ bps}$ using a $1.023\\text{ Mcps}$ spreading code. What is the approximate spreading (processing) gain in dB?",
      options: ["$13\\text{ dB}$", "$23\\text{ dB}$", "$33\\text{ dB}$", "$43\\text{ dB}$"],
      answer: 3,
      explanation: "Processing gain $G_p = R_c / R_b = 1.023\\times 10^6 / 50 = 20460 \\implies 10\\log_{10}(20460) \\approx 43.1\\text{ dB}$."
    }
  },
  "com-09": {
    lab: {
      toolId: "python",
      title: "GEO Satellite Ku-Band Link Budget & Rain Fade",
      task: "Write a Python link budget for a $36,000\\text{ km}$ GEO satellite downlink at $12\\text{ GHz}$ (50 W HPA, 35 dBi Tx dish, 60 cm Rx dish, $T_{\\text{sys}} = 120\\text{ K}$) calculating $C/N_0$ and $E_b/N_0$.",
      verify: "Verify slant-range FSPL exceeds 205 dB and check margin under 4 dB rain attenuation."
    },
    quiz: {
      question: "Why is antenna gain-to-noise-temperature ratio ($G/T$, in dB/K) used as the standard figure of merit for satellite ground-station receivers?",
      options: ["It measures transmitter battery life", "Received $C/N_0$ is directly proportional to $G_r / T_{\\text{sys}}$, combining antenna capture and LNA/sky thermal noise in one metric", "It eliminates path loss", "It sets orbital altitude"],
      answer: 1,
      explanation: "Both higher dish gain $G_r$ and lower system noise temperature $T_{\\text{sys}}$ improve $C/N_0$ identically dB-for-dB."
    }
  },
  "com-10": {
    lab: {
      toolId: "python",
      title: "Costas Loop Carrier Phase Recovery Simulation",
      task: "Implement a discrete 2nd-order Costas phase-locked loop in Python tracking a BPSK signal that has a $0.5\\%$ sample-rate carrier frequency and phase offset.",
      verify: "Plot phase error $\\hat{\\theta}[n]$ converging to $0$ and Q-arm energy collapsing to noise floor."
    },
    quiz: {
      question: "How does a Costas Loop recover carrier phase from a suppressed-carrier BPSK signal that has zero discrete carrier spike in its spectrum?",
      options: ["By using a narrowband crystal filter at $f_c$", "By multiplying the in-phase ($I$) and quadrature ($Q$) baseband arms so the error signal $\\propto \\sin(2\\theta_e)$ becomes insensitive to $\\pm 1$ data flips", "By squaring the noise", "By transmitting an unmodulated pilot tone"],
      answer: 1,
      explanation: "Multiplying $I \\cdot Q$ squares out the $\\pm 1$ data modulation ($(\\pm 1)^2 = +1$), leaving a clean phase-error discriminant for the loop filter."
    }
  },
  "vls-01": {
    lab: {
      toolId: "python",
      title: "Silicon Intrinsic Carrier Concentration $n_i(T)$",
      task: "Plot silicon intrinsic carrier concentration $n_i(T)$ from $250\\text{ K}$ to $500\\text{ K}$ on a semilog axis in Python alongside majority/minority carrier concentrations ($n, p$) for $N_D = 10^{16}\\text{ cm}^{-3}$.",
      verify: "Verify $n_i(300\\text{ K}) \\approx 1.0\\times 10^{10}\\text{ cm}^{-3}$ and locate the temperature where intrinsic carriers overwhelm doping."
    },
    quiz: {
      question: "At thermal equilibrium ($300\\text{ K}$), an n-type silicon wafer ($n_i = 10^{10}\\text{ cm}^{-3}$) is doped with $N_D = 10^{17}\\text{ cm}^{-3}$ phosphorus atoms. What is the hole concentration $p$?",
      options: ["$10^{3}\\text{ cm}^{-3}$", "$10^{7}\\text{ cm}^{-3}$", "$10^{10}\\text{ cm}^{-3}$", "$10^{17}\\text{ cm}^{-3}$"],
      answer: 0,
      explanation: "By mass action $n \\cdot p = n_i^2$, so $p = (10^{10})^2 / 10^{17} = 10^{20} / 10^{17} = 10^3\\text{ cm}^{-3}$."
    }
  },
  "vls-02": {
    lab: {
      toolId: "python",
      title: "Abrupt PN Junction Depletion Width & Built-In Potential",
      task: "Write a Python calculator computing built-in potential $V_{bi}$, total depletion width $W(V_R)$, and junction capacitance $C_j(V_R)$ across reverse bias $V_R = 0\\text{ to } 10\\text{ V}$ for $N_A = 10^{17}, N_D = 10^{15}\\text{ cm}^{-3}$.",
      verify: "Confirm the depletion region extends ~100x deeper into the lightly doped n-side ($x_n \\gg x_p$)."
    },
    quiz: {
      question: "In an asymmetric $p^+\\text{–}n$ junction ($N_A \\gg N_D$), which side contains almost the entire depletion region width and experiences reverse breakdown limits?",
      options: ["The heavily doped $p^+$ side", "The lightly doped $n$ side", "Both sides equally", "Neither—depletion only forms in metal contacts"],
      answer: 1,
      explanation: "Charge neutrality ($N_A x_p = N_D x_n$) forces the depletion layer to expand primarily into the more lightly doped side."
    }
  },
  "vls-03": {
    lab: {
      toolId: "ngspice",
      title: "MOSFET $V_t$ Extraction & DIBL Sweep in Ngspice",
      task: "Run a BSIM/Level-1 NMOS $I_D\\text{-}V_{GS}$ sweep in Ngspice at $V_{DS} = 50\\text{ mV}$ and $V_{DS} = 1.8\\text{ V}$ (`plot id vs vgs`).",
      verify: "Extract linear threshold $V_t$, subthreshold slope (~60–90 mV/decade), and Drain-Induced Barrier Lowering shift."
    },
    quiz: {
      question: "What is Drain-Induced Barrier Lowering (DIBL) in a short-channel MOSFET?",
      options: ["Gate oxide breakdown at high $V_{GS}$", "High drain voltage lowers the source-to-channel energy barrier, reducing $V_t$ and raising off-state leakage", "Poly-silicon gate depletion", "Substrate latchup"],
      answer: 1,
      explanation: "When channel length $L$ shrinks, the drain depletion field reaches toward the source and assists inversion, lowering $V_t$ as $V_{DS}$ rises."
    }
  },
  "vls-04": {
    lab: {
      toolId: "ngspice",
      title: "CMOS Inverter VTC & FO4 Propagation Delay",
      task: "Simulate a CMOS inverter ($W_p / W_n = 2$) driving 4 identical inverters (FO4) in Ngspice `.tran` and `.dc vin 0 1.8 0.01`.",
      verify: "Measure switching threshold $V_M \\approx V_{DD}/2$, noise margins $\\text{NM}_H, \\text{NM}_L$, and symmetric $t_{pHL} \\approx t_{pLH}$."
    },
    quiz: {
      question: "In Logical Effort theory, why does a 3-input CMOS NAND gate have higher logical effort ($g = 5/3$) than a unit inverter ($g = 1$)?",
      options: ["It uses 3 parallel PMOS transistors only", "Three series NMOS pull-down transistors must each be scaled 3x wider to match inverter pull-down drive, increasing input gate capacitance", "NAND gates cannot drive capacitive loads", "It has static DC current"],
      answer: 1,
      explanation: "Stacking 3 NMOS devices in series requires 3x width per transistor (3 units NMOS + 2 units PMOS = 5 units input cap vs. 3 for an inverter, giving $g = 5/3$)."
    }
  },
  "vls-05": {
    lab: {
      toolId: "python",
      title: "Dynamic Switching vs. Subthreshold Leakage Scaling",
      task: "Plot $P_{\\text{dyn}} = \\alpha C V_{DD}^2 f$ alongside exponential leakage $P_{\\text{leak}} \\propto V_{DD}\\, e^{-V_t / (n V_T)}$ in Python as $V_{DD}$ scales from 1.2 V down to 0.5 V.",
      verify: "Find the minimum-energy operating voltage point where quadratic dynamic savings balance increasing leakage."
    },
    quiz: {
      question: "If you reduce a digital chip's supply voltage $V_{DD}$ by 20% (from 1.0 V to 0.8 V) at the same clock frequency $f$, by roughly what percentage does dynamic switching power $P_{\\text{dyn}} = \\alpha C V_{DD}^2 f$ drop?",
      options: ["$20\\%$", "$36\\%$", "$44\\%$", "$64\\%$"],
      answer: 1,
      explanation: "$0.8^2 = 0.64$, which is a $1 - 0.64 = 36\\%$ reduction in dynamic power."
    }
  },
  "vls-06": {
    lab: {
      toolId: "python",
      title: "Distributed RC Elmore Delay Ladder Solver",
      task: "Write a Python function computing Elmore delay $\\tau = \\sum_i R_i C_{\\text{down}, i}$ for an $N$-segment wire of total $R_w, C_w$ and verify convergence toward $\\frac{1}{2} R_w C_w$ as $N \\to \\infty$.",
      verify: "Verify inserting 1 repeater buffer at midpoint splits quadratic wire delay $L^2$ in half."
    },
    quiz: {
      question: "Without repeater buffers, how does the RC propagation delay of an unbuffered long metal interconnect wire scale with wire length $L$?",
      options: ["Linearly ($\\propto L$)", "Quadratically ($\\propto L^2$)", "Logarithmically ($\\propto \\ln L$)", "Independent of length"],
      answer: 1,
      explanation: "Both wire resistance $R \\propto L$ and capacitance $C \\propto L$ grow linearly, so distributed delay $0.38 R C$ grows quadratically as $L^2$."
    }
  },
  "vls-07": {
    lab: {
      toolId: "python",
      title: "Static Timing Analysis (STA) Setup & Hold Slack Checker",
      task: "Write a Python STA path analyzer given launch/capture clock delays, `t_cq`, `t_comb_min/max`, `t_setup`, `t_hold`, and clock period $T$.",
      verify: "Compute setup slack and hold slack for 5 paths and flag any negative hold violation (independent of clock frequency!)."
    },
    quiz: {
      question: "Which timing violation CANNOT be fixed after tape-out simply by lowering the chip's clock frequency?",
      options: ["Setup-time violation", "Hold-time violation", "Dynamic IR drop", "Maximum toggle rate"],
      answer: 1,
      explanation: "Hold checks compare launch and capture on the SAME clock edge ($t_{CQ} + t_{\\text{comb,min}} \\ge t_{\\text{hold}} + t_{\\text{skew}}$); clock period $T$ cancels out completely."
    }
  },
  "vls-08": {
    lab: {
      toolId: "ngspice",
      title: "6T SRAM Read Stability Butterfly Curve",
      task: "Build two cross-coupled CMOS inverters plus two NMOS access pass-gates in Ngspice, hold bitlines at $V_{DD}$, assert `WL = VDD`, and sweep `Q` vs. `QB`.",
      verify: "Measure the largest square fitting inside the eye of the butterfly curve (Read Static Noise Margin) and check $W_{\\text{pull-down}} > W_{\\text{access}}$."
    },
    quiz: {
      question: "In a standard 6T SRAM cell, why must the pull-down NMOS transistor be sized stronger (wider) than the access pass-gate NMOS?",
      options: ["To double write speed", "To keep the stored '0' node from rising above the opposite inverter's trip point during a read (preventing destructive read upset)", "To store 2 bits per cell", "To eliminate refresh cycles in DRAM"],
      answer: 1,
      explanation: "During a read, the precharged bitline pulls up on the '0' storage node through the access transistor; a stronger pull-down transistor holds it safely near ground."
    }
  },
  "vls-09": {
    lab: {
      toolId: "ngspice",
      title: "Transmission-Gate Master-Slave DFF Setup/Hold Sweep",
      task: "Simulate a CMOS transmission-gate D flip-flop in Ngspice and sweep data arrival time `t_data` closer to the rising clock edge.",
      verify: "Identify the exact setup time where clock-to-Q delay increases by 10% (and metastability onset)."
    },
    quiz: {
      question: "How does positive clock skew (capture flip-flop receives the clock edge LATER than the launch flip-flop) affect setup vs. hold timing?",
      options: ["Helps setup margin, hurts hold margin", "Hurts setup margin, helps hold margin", "Helps both equally", "Hurts both equally"],
      answer: 0,
      explanation: "A delayed capture clock gives combinational logic more time to arrive (easier setup) but makes it easier for a fast path to race through before the delayed capture edge closes (harder hold)."
    }
  },
  "vls-10": {
    lab: {
      toolId: "edaplayground",
      title: "4-Bit LFSR Built-In Self-Test (BIST) Generator",
      task: "Write a maximal-length 4-bit Fibonacci/Galois LFSR (`x^4 + x^3 + 1`) in Verilog in EDA Playground and verify it cycles through all $2^4 - 1 = 15$ non-zero pseudo-random patterns.",
      verify: "Confirm zero lock-up state when reset to `4'b0001` and verify deterministic signature repeatability."
    },
    quiz: {
      question: "How does Scan-Chain insertion make manufacturing fault testing of sequential ASICs tractable?",
      options: ["It removes all flip-flops from the design", "By adding a mux in front of every flip-flop (`SE` scan-enable) so all internal state registers shift serially like one long shift register during test", "It runs 100x faster than functional clocks", "It repairs broken metal traces automatically"],
      answer: 1,
      explanation: "Scan chains convert hard-to-control sequential circuits into fully controllable and observable combinational ATPG test problems."
    }
  },
  "lab-01": {
    lab: {
      toolId: "python",
      title: "dB / dBm / Complex Impedance Helper Script",
      task: "Write a reusable Python CLI/helper converting between linear power ratios, voltage ratios, dBm (`10*log10(P_mW)`), and polar/rectangular phasors.",
      verify: "Verify $1\\text{ W} = +30\\text{ dBm}$, $0\\text{ dBm} = 0.2236\\text{ Vrms}$ in $50\\,\\Omega$, and $(3 + j4)\\,\\Omega = 5\\angle 53.13^\\circ\\,\\Omega$."
    },
    quiz: {
      question: "What power in watts corresponds to $+20\\text{ dBm}$?",
      options: ["$0.01\\text{ W}$", "$0.1\\text{ W}$", "$1.0\\text{ W}$", "$20\\text{ W}$"],
      answer: 1,
      explanation: "$P(\\text{mW}) = 10^{20/10} = 100\\text{ mW} = 0.1\\text{ W}$."
    }
  },
  "lab-02": {
    lab: {
      toolId: "python",
      title: "Matrix Nodal Solver & RLC ODE Time Response",
      task: "Solve a 3-node resistive circuit via `np.linalg.solve(G, I)` and an underdamped series RLC ODE via `scipy.integrate.solve_ivp` in Python.",
      verify: "Confirm numerical ODE peak matches analytical overshoot formula $\\exp(-\\pi\\zeta / \\sqrt{1 - \\zeta^2})$."
    },
    quiz: {
      question: "For an unforced series RLC circuit with $R = 20\\,\\Omega$, $L = 10\\text{ mH}$, and $C = 1\\,\\mu\\text{F}$, what is the resonant frequency $\\omega_0 = 1/\\sqrt{LC}$?",
      options: ["$1000\\text{ rad/s}$", "$5000\\text{ rad/s}$", "$10000\\text{ rad/s}$", "$20000\\text{ rad/s}$"],
      answer: 2,
      explanation: "$\\omega_0 = 1/\\sqrt{0.01 \\times 10^{-6}} = 1/\\sqrt{10^{-8}} = 10^4\\text{ rad/s}$ ($\approx 1.59\\text{ kHz}$)."
    }
  },
  "lab-03": {
    lab: {
      toolId: "python",
      title: "Thermal Johnson Noise & 1/f PSD Verification",
      task: "Compute RMS thermal noise $v_n = \\sqrt{4 k_B T R B}$ in Python across $R = 100\\,\\Omega$ to $10\\text{ M}\\Omega$ and simulate 100,000 Gaussian samples to plot Welch Power Spectral Density.",
      verify: "Confirm a $10\\text{ k}\\Omega$ resistor at 300 K produces $\\approx 12.8\\text{ nV}/\\sqrt{\\text{Hz}}$ flat white noise density."
    },
    quiz: {
      question: "If two uncorrelated white noise sources with RMS voltages $3\\text{ mV}$ and $4\\text{ mV}$ add together at an amplifier input, what is the total RMS noise voltage?",
      options: ["$3.5\\text{ mV}$", "$5.0\\text{ mV}$", "$7.0\\text{ mV}$", "$12.0\\text{ mV}$"],
      answer: 1,
      explanation: "Uncorrelated noise powers add in quadrature: $v_{\\text{tot}} = \\sqrt{3^2 + 4^2} = 5.0\\text{ mV}$."
    }
  },
  "lab-04": {
    lab: {
      toolId: "ltspice",
      title: "10x Scope Probe Compensation & Ground-Lead Inductance",
      task: "Model a 10x oscilloscope probe ($9\\text{ M}\\Omega \\parallel C_{\\text{comp}}$ driving $1\\text{ M}\\Omega \\parallel 15\\text{ pF}$ + coax cap) and a 15 cm ground lead (~150 nH) in LTspice driven by a 1 ns edge square wave.",
      verify: "Observe over/under-compensated square wave distortion when `C_comp` is mistuned and severe 30 MHz ringing from the long ground alligator clip."
    },
    quiz: {
      question: "Why is connecting a standard bench oscilloscope's ground alligator clip directly across an AC mains or floating high-side node dangerous?",
      options: ["Scope probes attenuate DC by 10x", "Most bench scope BNC shells are tied directly to earth ground; clipping to a non-ground potential creates a dead short through the scope", "It reduces sample rate", "10x probes cannot measure above 5 V"],
      answer: 1,
      explanation: "Earth-referenced oscilloscope grounds will short-circuit any live/floating node directly to protective earth, risking equipment damage and arc flash."
    }
  },
  "lab-05": {
    lab: {
      toolId: "falstad",
      title: "2-Wire vs. 4-Wire Kelvin Milliohm Measurement",
      task: "Simulate a $50\\text{ m}\\Omega$ current-sense shunt resistor fed through two $0.5\\,\\Omega$ test leads in Falstad CircuitJS: measure voltage directly across the source (2-wire) vs. separate high-Z sense taps (4-wire).",
      verify: "Confirm 2-wire reads $1.05\\,\\Omega$ (21x error!) while 4-wire Kelvin sensing measures exactly $50\\text{ m}\\Omega$."
    },
    quiz: {
      question: "How does a 4-wire Kelvin measurement accurately measure sub-ohm resistances without test-lead error?",
      options: ["By using 1000 V test pulses", "Force leads carry test current while separate high-impedance Sense leads draw near-zero current, so lead IR drop vanishes from the voltmeter", "By cooling the probes", "By multiplying the reading by 4"],
      answer: 1,
      explanation: "Because practically zero current flows in the voltmeter sense wires ($I_{\\text{sense}} \\approx 0$), $I_{\\text{sense}} R_{\\text{lead}} \\approx 0$, isolating only the DUT voltage drop."
    }
  },
  "lab-06": {
    lab: {
      toolId: "ltspice",
      title: "DC, AC, Transient & Parametric `.step` Mastery",
      task: "Run an RLC circuit in LTspice using `.step param R list 10 50 200` and `.meas TRAN vpeak MAX V(out)` to extract Q-damped peaks automatically in the SPICE Error Log.",
      verify: "Confirm all three stepped waveforms plot together and `.meas` logs exact peak voltages and times."
    },
    quiz: {
      question: "When running an AC small-signal sweep (`.ac`) on a nonlinear op-amp or transistor circuit in SPICE, what must the simulator compute first?",
      options: ["A 1-second transient waveform", "The DC operating point (`.op`) to linearize all nonlinear devices around their bias point", "An FFT of thermal noise", "Parasitic PCB capacitance"],
      answer: 1,
      explanation: "AC analysis solves a linearized small-signal model evaluated strictly at the DC bias operating point."
    }
  },
  "lab-07": {
    lab: {
      toolId: "kicad",
      title: "SMD Footprint Pad Geometry & Thermal Relief Inspection",
      task: "Open KiCad's Footprint Editor on `R_0603_1608Metric` and a QFN-32 thermal-pad footprint; inspect courtyard clearances, paste aperture reduction (for center thermal pad), and solder-mask expansion.",
      verify: "Confirm the QFN center thermal pad uses segmented paste windows (~50%–70% coverage) so excess solder doesn't float the IC pins."
    },
    quiz: {
      question: "Why is solder paste stenciled onto a large QFN exposed center thermal pad as a segmented grid (50%–70% coverage) rather than one 100% solid square?",
      options: ["To save money on solder paste", "Excess molten solder causes surface-tension floating ('pillowing'), lifting outer perimeter I/O pins off their pads", "Flux cannot activate on squares", "To increase thermal resistance"],
      answer: 1,
      explanation: "Too much solder under the large center belly acts like a buoyant cushion during reflow, breaking solder joints on the fine-pitch outer pins."
    }
  },
  "lab-08": {
    lab: {
      toolId: "git",
      title: "Reproducible Python Plot + Git Clean Commit Workflow",
      task: "Create a small folder with a Python Bode-plot script (`bode.py`), a `requirements.txt`, and a `.gitignore` excluding `__pycache__/` and `.venv/`, then initialize and commit with Git.",
      verify: "Confirm `git status` is clean and the script reproduces identical PNG plots from a fresh run."
    },
    quiz: {
      question: "Why should generated build outputs (`build/`, `.pio/`, `__pycache__/`, Gerber zips) typically be listed in `.gitignore` instead of committed directly to source control?",
      options: ["Git cannot store binary files at all", "Generated artifacts bloat repo history, cause constant merge conflicts, and should be reproduced deterministically from source scripts/schematics", "`.gitignore` speeds up CPU execution", "KiCad refuses to open repos with `.gitignore`"],
      answer: 1,
      explanation: "Source-only repositories stay small, diff cleanly, and avoid stale build outputs masquerading as current code."
    }
  },
  "lab-09": {
    lab: {
      toolId: "python",
      title: "1,000-Run Monte Carlo Voltage Divider Tolerance",
      task: "Simulate a $10\\text{ V}$ voltage divider ($R_1 = 10\\text{ k}\\Omega \\pm 5\\%$, $R_2 = 10\\text{ k}\\Omega \\pm 5\\%$) across 10,000 random samples in NumPy (uniform and Gaussian) and plot the output voltage histogram.",
      verify: "Compare worst-case bounds ($4.74\\text{ V} \\text{ to } 5.26\\text{ V}$) against $3\\sigma$ RSS statistical bounds."
    },
    quiz: {
      question: "If a voltage divider uses two independent $1\\%$ Gaussian resistors ($\\sigma_1, \\sigma_2$) instead of worst-case corners, how do their random errors combine statistically?",
      options: ["Linearly ($|e_1| + |e_2|$)", "Root-Sum-of-Squares ($\\sqrt{\\sigma_1^2 + \\sigma_2^2}$)", "They cancel completely to zero", "By multiplication"],
      answer: 1,
      explanation: "Independent random variances add ($\\sigma_{\\text{tot}}^2 = \\sigma_1^2 + \\sigma_2^2$), so RSS tolerance is tighter than worst-case algebraic addition."
    }
  },
  "lab-10": {
    lab: {
      toolId: "python",
      title: "Component Derating & Datasheet Design Review Audit",
      task: "Build a quick Python check table auditing 4 BOM parts (MLCC cap voltage, resistor wattage, LDO junction temp, ESD rating) against standard 50%–80% engineering derating rules.",
      verify: "Flag any component exceeding 80% of its Absolute Maximum Rating before sending a board to fab."
    },
    quiz: {
      question: "In a component datasheet, what is the difference between 'Recommended Operating Conditions' and 'Absolute Maximum Ratings'?",
      options: ["They are identical limits", "Recommended conditions guarantee datasheet performance and long-term reliability; Absolute Maximum Ratings are stress limits where permanent damage may occur", "Absolute Maximum only applies at $-40^\\circ\\text{C}$", "Recommended conditions only apply to prototypes"],
      answer: 1,
      explanation: "Designing right up against Absolute Maximum Ratings provides zero margin for transients, tolerances, or aging and voids guaranteed specs."
    }
  }
});
