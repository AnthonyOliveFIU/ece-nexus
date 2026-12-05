window.ECE_REPOSITORIES = window.ECE_REPOSITORIES || [];

window.ECE_REPOSITORIES.push(
{
  "id": "emag",
  "code": "EMG",
  "name": "Electromagnetics & Photonics",
  "color": "#db2777",
  "description": "Vector calculus, Maxwell's equations, electrostatics, magnetostatics, plane waves, skin depth, waveguides, antenna radiation, computational EM, and photonics.",
  "units": [
    {
      "id": "emg-01",
      "code": "EMG-01",
      "title": "Vector Calculus: Grad, Div, Curl, Gauss & Stokes",
      "level": "Foundation",
      "summary": "Master cylindrical and spherical coordinates alongside the differential and integral theorems behind Maxwell's equations.",
      "tip": "Remember the intuitive meanings: **Divergence** measures outward flux from a point source, while **Curl** measures tiny paddle-wheel rotation around a point.",
      "tags": [
        "vector calculus",
        "divergence",
        "curl",
        "gradient",
        "Stokes",
        "Gauss"
      ],
      "concepts": [
        "Cartesian, cylindrical ($\\rho, \\phi, z$), and spherical ($r, \\theta, \\phi$) coordinate transforms",
        "Physical intuition of Gradient, Divergence, and Curl",
        "Divergence Theorem (volume $\\leftrightarrow$ closed surface) and Stokes' Theorem (surface $\\leftrightarrow$ closed loop)"
      ],
      "formulas": [
        {
          "title": "Divergence Theorem & Stokes' Theorem",
          "latex": "\\iiint_V (\\nabla \\cdot \\mathbf{A})\\,dV = \\oiint_S \\mathbf{A} \\cdot d\\mathbf{S}, \\qquad \\iint_S (\\nabla \\times \\mathbf{A})\\cdot d\\mathbf{S} = \\oint_C \\mathbf{A} \\cdot d\\mathbf{l}",
          "note": "Converts directly between the differential and integral forms of Maxwell's equations."
        }
      ],
      "videos": [
        {
          "title": "Divergence and curl:  The language of Maxwell's equations, fluid flow, and more",
          "creator": "3Blue1Brown",
          "channelUrl": "https://www.youtube.com/@3blue1brown",
          "url": "https://www.youtube.com/watch?v=rB83DpBJQsE"
        },
        {
          "title": "Deep Dive - Grid-Forming Inverters: Protection and Integration Challenges",
          "creator": "High Voltage AI Podcast",
          "channelUrl": "https://www.youtube.com/@HighVoltageAI",
          "url": "https://www.youtube.com/watch?v=2pwvm9p-78Y"
        }
      ],
      "resources": [
        {
          "title": "Paul's Online Math Notes — Calculus III (Vector Fields)",
          "source": "Lamar University",
          "url": "https://tutorial.math.lamar.edu"
        }
      ]
    },
    {
      "id": "emg-02",
      "code": "EMG-02",
      "title": "Electrostatics, Gauss's Law & Capacitance",
      "level": "Foundation",
      "summary": "Compute electric field $\\mathbf{E}$, electric flux density $\\mathbf{D}$, scalar potential $V$, dielectric boundary conditions, and capacitance of real geometries.",
      "tip": "To compute capacitance of any geometry: assume $+Q$ and $-Q$ on the conductors, find $\\mathbf{E}$ via Gauss's Law, integrate $\\mathbf{E}\\cdot d\\mathbf{l}$ for $V$, and divide $C = Q / V$.",
      "tags": [
        "electrostatics",
        "Gauss law",
        "capacitance",
        "dielectric",
        "electric field"
      ],
      "concepts": [
        "Coulomb's Law, electric field $\\mathbf{E}$, and displacement $\\mathbf{D} = \\varepsilon\\mathbf{E}$",
        "Gauss's Law symmetry problems (coaxial cable, spherical shell, parallel plates)",
        "Poisson's ($\\nabla^2 V = -\\rho_v / \\varepsilon$) and Laplace's ($\\nabla^2 V = 0$) equations",
        "Dielectric breakdown strength and electrostatic energy density"
      ],
      "formulas": [
        {
          "title": "Gauss's Law & Coaxial Capacitance per Unit Length",
          "latex": "\\nabla \\cdot \\mathbf{D} = \\rho_v, \\qquad \\mathbf{E} = -\\nabla V, \\qquad C'_{\\text{coax}} = \\frac{2\\pi\\varepsilon}{\\ln(b/a)}",
          "note": "Where a is inner conductor radius and b is outer shield inner radius."
        }
      ],
      "videos": [
        {
          "title": "Physics 44  Magnetic Field Generated (22 of 28) Ampere's Law: Symmetry",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=x4oj_I2HVpA"
        },
        {
          "title": "Physics 44  Magnetic Field Generated (25 of 28) Ampere's Law: Constant",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=jO9ino4NfJQ"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW RES.6-002 — Electromagnetic Field Theory",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/res-6-002-electromagnetic-field-theory-a-problem-solving-approach-spring-2008/"
        }
      ]
    },
    {
      "id": "emg-03",
      "code": "EMG-03",
      "title": "Magnetostatics, Ampere's Law & Inductance",
      "level": "Foundation",
      "summary": "Relate currents to magnetic flux density $\\mathbf{B}$ and magnetic field intensity $\\mathbf{H}$ via Biot–Savart and Ampere's Law; design inductors and magnetic circuits.",
      "tip": "In power inductors, almost all the magnetic energy is stored in the tiny **air gap**, NOT in the high-$\\mu$ ferrite core—that's why gapped cores prevent saturation at high DC current.",
      "tags": [
        "magnetostatics",
        "Ampere",
        "Biot-Savart",
        "inductance",
        "ferrite",
        "reluctance"
      ],
      "concepts": [
        "Biot–Savart Law and Ampere's Circuital Law ($\\oint \\mathbf{H} \\cdot d\\mathbf{l} = I_{\\text{enc}}$)",
        "Magnetic materials, $B$–$H$ hysteresis loops, and core saturation",
        "Magnetic circuits: MMF ($NI$), reluctance $\\mathcal{R} = \\ell / (\\mu A)$, and air gaps",
        "Self-inductance $L = N\\Phi / I$ and mutual inductance $M$"
      ],
      "formulas": [
        {
          "title": "Ampere's Law & Magnetic Energy Density",
          "latex": "\\nabla \\times \\mathbf{H} = \\mathbf{J}, \\qquad \\mathbf{B} = \\mu\\mathbf{H}, \\qquad w_m = \\frac{1}{2}\\mathbf{B}\\cdot\\mathbf{H} = \\frac{B^2}{2\\mu}",
          "note": "Because μ_air << μ_core, an air gap carries vastly higher energy density for the same B."
        }
      ],
      "videos": [
        {
          "title": "Physics 44  Magnetic Field Generated (22 of 28) Ampere's Law: Symmetry",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=x4oj_I2HVpA"
        },
        {
          "title": "Physics 44  Magnetic Field Generated (25 of 28) Ampere's Law: Constant",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=jO9ino4NfJQ"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.013 — Electromagnetics and Applications",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/"
        }
      ]
    },
    {
      "id": "emg-04",
      "code": "EMG-04",
      "title": "Faraday's Law, Displacement Current & Maxwell's Equations",
      "level": "Intermediate",
      "summary": "Unite electricity and magnetism through Maxwell's four coupled equations, electromagnetic induction, boundary conditions, and Poynting power flow.",
      "tip": "Energy does NOT travel down the inside of a copper wire—it flows through the **electric and magnetic fields in the dielectric surrounding the conductors**, given by $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$.",
      "tags": [
        "Maxwell",
        "Faraday",
        "Lenz",
        "displacement current",
        "EMF",
        "Poynting"
      ],
      "concepts": [
        "Faraday's Law of Induction (transformer EMF vs. motional $\\mathbf{v} \\times \\mathbf{B}$ EMF)",
        "Maxwell's displacement current term ($\\partial\\mathbf{D}/\\partial t$) completing Ampere's Law",
        "Tangential and normal boundary conditions at conductor/dielectric interfaces",
        "Poynting Vector $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$ for electromagnetic power density"
      ],
      "formulas": [
        {
          "title": "Maxwell's Curl Equations & Poynting Vector",
          "latex": "\\nabla \\times \\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}, \\qquad \\nabla \\times \\mathbf{H} = \\mathbf{J} + \\frac{\\partial\\mathbf{D}}{\\partial t}, \\qquad \\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}",
          "note": "Poynting vector S has units of W/m² and points in the direction of wave propagation."
        }
      ],
      "videos": [
        {
          "title": "Divergence and curl:  The language of Maxwell's equations, fluid flow, and more",
          "creator": "3Blue1Brown",
          "channelUrl": "https://www.youtube.com/@3blue1brown",
          "url": "https://www.youtube.com/watch?v=rB83DpBJQsE"
        },
        {
          "title": "Lec 1 | MIT 6.013 Electromagnetics and Applications, Fall 20",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=xx8fH-r3Luk"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.013 — Electromagnetics",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/"
        }
      ]
    },
    {
      "id": "emg-05",
      "code": "EMG-05",
      "title": "Plane Waves, Skin Depth & Fresnel Reflections",
      "level": "Intermediate",
      "summary": "Solve the electromagnetic wave equation in dielectrics and conductors, calculate copper skin depth $\\delta$, and analyze polarization and oblique Fresnel reflections.",
      "tip": "At $1\\text{ MHz}$, copper's skin depth is only $66\\,\\mu\\text{m}$—at $1\\text{ GHz}$ it shrinks to $2.1\\,\\mu\\text{m}$, so surface roughness and plating (like ENIG nickel) significantly affect RF loss.",
      "tags": [
        "plane waves",
        "skin depth",
        "polarization",
        "Snell",
        "Brewster",
        "eta0"
      ],
      "concepts": [
        "Helmholtz wave equation and free-space intrinsic impedance $\\eta_0 \\approx 377\\,\\Omega$",
        "Linear, circular (RHCP/LHCP), and elliptical wave polarization",
        "Attenuation in lossy media and Skin Depth ($\\delta$) in conductors",
        "Snell's Law, Total Internal Reflection, and Brewster's zero-reflection angle"
      ],
      "formulas": [
        {
          "title": "Free-Space Impedance & Conductor Skin Depth",
          "latex": "\\eta_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 376.73\\;\\Omega, \\qquad \\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}}",
          "note": "Current density decays exponentially by 1/e (≈ 37%) at depth δ beneath the conductor surface."
        }
      ],
      "videos": [
        {
          "title": "How Do Plane Waves Travel and Reflect? Skin Depth, Snell's Law and the Brewster Angle",
          "creator": "School Contents",
          "channelUrl": "https://www.youtube.com/@schoolcontents1222",
          "url": "https://www.youtube.com/watch?v=1t7cIuxwiuw"
        },
        {
          "title": "SKIN DEPTH (DEPTH OF PENETRATION)",
          "creator": "Prof. Barapate's Tutorials",
          "channelUrl": "https://www.youtube.com/@profbarapatestutorials",
          "url": "https://www.youtube.com/watch?v=3jOAC6PvFj0"
        }
      ],
      "resources": [
        {
          "title": "Microwaves101 — Skin Depth & Plane Waves",
          "source": "Microwaves101",
          "url": "https://www.microwaves101.com"
        }
      ]
    },
    {
      "id": "emg-06",
      "code": "EMG-06",
      "title": "Waveguides, Cutoff Frequencies & Cavity Resonators",
      "level": "Advanced",
      "summary": "Analyze $\\text{TE}_{mn}$ and $\\text{TM}_{mn}$ guided modes inside metallic waveguides, cutoff frequencies, dispersion ($v_p$ vs. $v_g$), and resonant cavities.",
      "tip": "Waveguides naturally act as sharp high-pass filters—operate between $1.25\\,f_{c10}$ and $1.9\\,f_{c10}$ so only the clean dominant $\\text{TE}_{10}$ mode propagates.",
      "tags": [
        "waveguide",
        "TE10",
        "cutoff",
        "cavity resonator",
        "group velocity"
      ],
      "concepts": [
        "Why hollow single-conductor waveguides cannot support TEM modes",
        "Rectangular waveguide $\\text{TE}_{mn}$ and $\\text{TM}_{mn}$ cutoff frequencies",
        "Dominant $\\text{TE}_{10}$ mode field pattern and wave impedance",
        "Phase velocity ($v_p > c$) vs. signal group velocity ($v_g < c$)"
      ],
      "formulas": [
        {
          "title": "Rectangular Waveguide Cutoff & Dispersion Relation",
          "latex": "f_{c,mn} = \\frac{c}{2\\sqrt{\\varepsilon_r}}\\sqrt{\\left(\\frac{m}{a}\\right)^2 + \\left(\\frac{n}{b}\\right)^2}, \\qquad v_p\\,v_g = \\frac{c^2}{\\varepsilon_r}",
          "note": "For standard rectangular waveguides (a ≈ 2b), TE_10 has the lowest cutoff frequency f_c10 = c / (2a√ε_r)."
        }
      ],
      "videos": [
        {
          "title": "TE10 Mode in a Rectangular Waveguide",
          "creator": "Dhanesh G. Kurup",
          "channelUrl": "https://www.youtube.com/@DhaneshGKurup",
          "url": "https://www.youtube.com/watch?v=cR7h-3opyro"
        },
        {
          "title": "Lecture 28: TE10 and TM Mode: Rectangular Waveguide",
          "creator": "Visualize RF & Microwave",
          "channelUrl": "https://www.youtube.com/@visualize_rf_microwaves",
          "url": "https://www.youtube.com/watch?v=IhUOTRIw-CE"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.630 — Electromagnetics",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-630-electromagnetics-fall-2006/"
        }
      ]
    },
    {
      "id": "emg-07",
      "code": "EMG-07",
      "title": "Optical Fibers, Dispersion & Lasers / Photonics",
      "level": "Intermediate",
      "summary": "Understand total internal reflection in glass fibers, Numerical Aperture (NA), single-mode vs. multi-mode dispersion, laser diodes, and photodetectors.",
      "tip": "Single-mode fiber uses a tiny $\\sim 9\\,\\mu\\text{m}$ core to eliminate modal dispersion completely—allowing $100+\\text{ Gbps}$ coherent links over tens of kilometers at $1550\\text{ nm}$.",
      "tags": [
        "fiber optics",
        "photonics",
        "laser",
        "numerical aperture",
        "dispersion",
        "WDM"
      ],
      "concepts": [
        "Step-index vs. graded-index fibers and Numerical Aperture (NA)",
        "Single-mode ($V < 2.405$) vs. Multi-mode fiber ($V$-number)",
        "Low-loss silica attenuation windows ($850\\text{ nm}, 1310\\text{ nm}, 1550\\text{ nm}$) and dispersion",
        "Laser diodes (population inversion, Fabry–Pérot cavity) and PIN/APD receivers"
      ],
      "formulas": [
        {
          "title": "Fiber Numerical Aperture & Single-Mode V-Number",
          "latex": "\\text{NA} = \\sin\\theta_{\\max} = \\sqrt{n_{\\text{core}}^2 - n_{\\text{clad}}^2}, \\qquad V = \\frac{2\\pi a}{\\lambda}\\,\\text{NA} < 2.405",
          "note": "When V < 2.405, only the fundamental HE_11 mode propagates."
        }
      ],
      "videos": [
        {
          "title": "Acceptance Angle | Numerical Aperture | optical fiber | Fiber Optics | Part 2",
          "creator": "Physics Learning With Dr. Shaw",
          "channelUrl": "https://www.youtube.com/@PhysicsLearningwithDrShaw",
          "url": "https://www.youtube.com/watch?v=M6R6YrVBx5U"
        },
        {
          "title": "Numerical Aperture of Optical Fibre | Derivation | Engineering Physics | HERO OF THE DERIVATIONS.",
          "creator": "Hero of the derivations",
          "channelUrl": "https://www.youtube.com/@heroofthederivations7305",
          "url": "https://www.youtube.com/watch?v=D0iibZBPTms"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — Fiber Optic Technology",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/connectivity/fibre-optics/"
        }
      ]
    },
    {
      "id": "emg-08",
      "code": "EMG-08",
      "title": "Antenna Radiation Integrals, Dipoles & Array Theory",
      "level": "Advanced",
      "summary": "Derive radiated far-fields from the magnetic vector potential $\\mathbf{A}$, analyze Hertzian and half-wave dipoles, and apply Pattern Multiplication to arrays.",
      "tip": "A half-wave dipole has a classic radiation resistance of $73.1\\,\\Omega$ and directivity of $2.15\\text{ dBi}$—folding it into a folded dipole multiplies impedance by $4$ ($\\approx 292\\,\\Omega$).",
      "tags": [
        "antenna theory",
        "vector potential",
        "dipole",
        "array factor",
        "directivity"
      ],
      "concepts": [
        "Retarded magnetic vector potential $\\mathbf{A}(\\mathbf{r})$ from current density $\\mathbf{J}$",
        "Hertzian short dipole vs. half-wave $\\lambda/2$ dipole radiation pattern",
        "Radiation resistance $R_r$, loss resistance $R_L$, and radiation efficiency $e$",
        "Pattern Multiplication: Total Pattern $=$ Element Pattern $\\times$ Array Factor"
      ],
      "formulas": [
        {
          "title": "Half-Wave Dipole Input Impedance & Uniform Array Factor",
          "latex": "Z_{\\lambda/2} \\approx 73.1 + j42.5\\;\\Omega, \\qquad \\text{AF}(\\psi) = \\frac{\\sin\\!\\left(\\frac{N\\psi}{2}\\right)}{N\\sin\\!\\left(\\frac{\\psi}{2}\\right)}, \\quad \\psi = kd\\cos\\theta + \\beta",
          "note": "Trimming a dipole slightly shorter (~0.48 λ) cancels the +j42.5 Ω inductive reactance."
        }
      ],
      "videos": [
        {
          "title": "Demystifying 5G – Antenna array calibration using the R&S SMW200A and R&S FSW",
          "creator": "Rohde & Schwarz",
          "channelUrl": "https://www.youtube.com/@Rohde-Schwarz",
          "url": "https://www.youtube.com/watch?v=pwgJ8nKWh2g"
        },
        {
          "title": "Lec 1 | MIT 6.013 Electromagnetics and Applications, Fall 20",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=xx8fH-r3Luk"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — Antenna Theory & Dipoles",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/antennas-propagation/"
        }
      ]
    },
    {
      "id": "emg-09",
      "code": "EMG-09",
      "title": "Computational Electromagnetics (FDTD & FEM)",
      "level": "Advanced",
      "summary": "Understand how tools like Ansys HFSS, CST, and openEMS solve Maxwell's equations numerically using Yee-cell FDTD time-stepping and Finite Element meshes.",
      "tip": "Always verify **mesh convergence** and respect the FDTD Courant–Friedrichs–Lewy (CFL) stability limit—an unstable time step makes fields explode exponentially.",
      "tags": [
        "FDTD",
        "FEM",
        "HFSS",
        "openEMS",
        "Yee cell",
        "PML",
        "CFL"
      ],
      "concepts": [
        "Finite-Difference Time-Domain (FDTD) Yee staggered $\\mathbf{E}$/$\\mathbf{H}$ grid",
        "Courant–Friedrichs–Lewy (CFL) time-step stability limit and $\\lambda / 20$ mesh rule",
        "Finite Element Method (FEM) tetrahedral meshes in frequency-domain solvers (HFSS)",
        "Absorbing boundaries: Perfectly Matched Layers (PML) vs. PEC/PMC symmetry planes"
      ],
      "formulas": [
        {
          "title": "3D FDTD Courant (CFL) Stability Condition",
          "latex": "\\Delta t \\le \\frac{1}{c\\sqrt{\\frac{1}{\\Delta x^2} + \\frac{1}{\\Delta y^2} + \\frac{1}{\\Delta z^2}}}",
          "note": "Grid cell size Δx should be ≤ λ_min / 20 in the highest-permittivity dielectric."
        }
      ],
      "videos": [
        {
          "title": "Lec 1 | MIT 6.013 Electromagnetics and Applications, Fall 20",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=xx8fH-r3Luk"
        },
        {
          "title": "MMCC II #21 - The Yee / FDTD algorithm",
          "creator": "wdflannery",
          "channelUrl": "https://www.youtube.com/@wdflannery",
          "url": "https://www.youtube.com/watch?v=NaGXYYkua9g"
        }
      ],
      "resources": [
        {
          "title": "openEMS — Free & Open Electromagnetic Field Solver",
          "source": "openems.de",
          "url": "https://www.openems.de"
        }
      ]
    },
    {
      "id": "emg-10",
      "code": "EMG-10",
      "title": "Integrated Silicon Photonics & Waveguide Devices",
      "level": "Advanced",
      "summary": "Explore on-chip optical interconnects using Silicon-on-Insulator (SOI) waveguides, directional couplers, Mach–Zehnder modulators, and micro-ring resonators.",
      "tip": "Because silicon ($n \\approx 3.48$) inside silica ($n \\approx 1.44$) has huge index contrast, waveguides shrink to $\\sim 450\\times 220\\text{ nm}$—allowing ultra-tight bends right on a CMOS die.",
      "tags": [
        "silicon photonics",
        "SOI",
        "MZI",
        "ring resonator",
        "optical interconnect"
      ],
      "concepts": [
        "High-index-contrast Silicon-on-Insulator (SOI) strip & rib waveguides",
        "Evanescent directional couplers and Y-splitters",
        "Mach–Zehnder Interferometer (MZI) electro-optic modulators",
        "Micro-ring resonator add-drop filters and Free Spectral Range (FSR)"
      ],
      "formulas": [
        {
          "title": "Micro-Ring Resonance & Free Spectral Range",
          "latex": "m\\,\\lambda_{\\text{res}} = n_{\\text{eff}}\\,L, \\qquad \\text{FSR} \\approx \\frac{\\lambda^2}{n_g\\,L}",
          "note": "Where L = 2πR is ring circumference and n_g is group index."
        }
      ],
      "videos": [
        {
          "title": "TE10 Mode in a Rectangular Waveguide",
          "creator": "Dhanesh G. Kurup",
          "channelUrl": "https://www.youtube.com/@DhaneshGKurup",
          "url": "https://www.youtube.com/watch?v=cR7h-3opyro"
        },
        {
          "title": "Lecture 28: TE10 and TM Mode: Rectangular Waveguide",
          "creator": "Visualize RF & Microwave",
          "channelUrl": "https://www.youtube.com/@visualize_rf_microwaves",
          "url": "https://www.youtube.com/watch?v=IhUOTRIw-CE"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW — Optics & Photonics Courses",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu"
        }
      ]
    }
  ]
},
{
  "id": "comms",
  "code": "COM",
  "name": "Communications & Information Theory",
  "color": "#0d9488",
  "description": "Baseband signaling, AM/FM, I/Q & QAM constellations, AWGN & BER, Shannon capacity, FEC coding, OFDM & MIMO, spread spectrum, and synchronization.",
  "units": [
    {
      "id": "com-01",
      "code": "COM-01",
      "title": "Baseband Signaling, Eye Diagrams & Nyquist ISI",
      "level": "Foundation",
      "summary": "Transmit digital symbols across bandlimited links without Intersymbol Interference (ISI) using Raised-Cosine pulse shaping and eye-diagram diagnostics.",
      "tip": "In practice, split pulse shaping evenly between transmitter and receiver using **Root-Raised-Cosine (RRC)** filters—cascading TX RRC and RX RRC forms a complete ISI-free Raised-Cosine matched filter.",
      "tags": [
        "baseband",
        "ISI",
        "eye diagram",
        "raised cosine",
        "NRZ",
        "PAM4"
      ],
      "concepts": [
        "Line codes: NRZ, Manchester, 8b/10b DC balance, and PAM-4",
        "Nyquist zero-ISI criterion and Raised-Cosine / Root-Raised-Cosine (RRC) roll-off ($\\alpha$)",
        "Reading eye diagrams: eye height (noise margin), eye width (jitter margin), and crossing symmetry"
      ],
      "formulas": [
        {
          "title": "Nyquist Zero-ISI Bandwidth & Symbol Rate",
          "latex": "B_{\\text{RF}} = \\frac{R_s}{2}\\,(1 + \\alpha) \\implies R_{s,\\max} = \\frac{2\\,B}{1 + \\alpha}",
          "note": "Roll-off α ∈ [0, 1] trades extra bandwidth for faster time-domain sidelobe decay."
        }
      ],
      "videos": [
        {
          "title": "Three phase electric power and phasor diagrams explained",
          "creator": "Physics Videos by Eugene Khutoryansky",
          "channelUrl": "https://www.youtube.com/@EugeneKhutoryansky",
          "url": "https://www.youtube.com/watch?v=EzDs6jPrpFw"
        },
        {
          "title": "Understanding Phasor Diagrams",
          "creator": "Rohde & Schwarz",
          "channelUrl": "https://www.youtube.com/@Rohde-Schwarz",
          "url": "https://www.youtube.com/watch?v=jQx7EFcGaz8"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.450 — Principles of Digital Communications",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"
        }
      ]
    },
    {
      "id": "com-02",
      "code": "COM-02",
      "title": "Analog Modulation: AM, DSB-SC, SSB & FM",
      "level": "Foundation",
      "summary": "Understand carrier modulation, spectral sidebands, envelope detection, Single-Sideband efficiency, and Carson's FM bandwidth rule.",
      "tip": "FM improves output SNR dramatically compared to AM when modulation index $\\beta > 1$, trading wider RF bandwidth for immunity to amplitude noise.",
      "tags": [
        "AM",
        "FM",
        "SSB",
        "Carson rule",
        "modulation index"
      ],
      "concepts": [
        "Conventional AM ($m \\le 1$ envelope detection) vs. suppressed-carrier DSB-SC",
        "Single-Sideband (SSB) halving transmission bandwidth and saving carrier power",
        "Frequency & Phase Modulation (FM/PM), Bessel sidebands, and modulation index $\\beta$",
        "Pre-emphasis and de-emphasis filters for FM high-frequency noise reduction"
      ],
      "formulas": [
        {
          "title": "Carson's Rule for FM Bandwidth",
          "latex": "\\text{BW}_{\\text{FM}} \\approx 2\\left(\\Delta f + f_{m,\\max}\\right) = 2(\\beta + 1)\\,f_{m,\\max}",
          "note": "Where β = Δf / f_m,max is the FM modulation index."
        }
      ],
      "videos": [
        {
          "title": "How LoRa Modulation really works - long range communication using chirps",
          "creator": "Visual Electric",
          "channelUrl": "https://www.youtube.com/@VisualElectric_",
          "url": "https://www.youtube.com/watch?v=jHWepP1ZWTk"
        },
        {
          "title": "#419: Back to Basics: Comprehensive Guide to using an Analog VOM (volt-ohm-milliammeter)",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=r7s9omZaWic"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — Radio Modulation Types",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/radio/modulation/"
        }
      ]
    },
    {
      "id": "com-03",
      "code": "COM-03",
      "title": "Digital Modulation: I/Q, BPSK, QPSK, QAM & Constellations",
      "level": "Intermediate",
      "summary": "Represent complex passband RF signals as In-phase ($I$) and Quadrature ($Q$) vectors, design Gray-coded constellations, and measure Error Vector Magnitude (EVM).",
      "tip": "Always apply **Gray coding** to QAM constellations so adjacent symbol errors flip only **one bit** instead of multiple bits.",
      "tags": [
        "IQ",
        "BPSK",
        "QPSK",
        "QAM",
        "constellation",
        "EVM",
        "Gray code"
      ],
      "concepts": [
        "Complex baseband $I/Q$ modulation: $s(t) = I(t)\\cos(\\omega_c t) - Q(t)\\sin(\\omega_c t)$",
        "Constellation geometry for BPSK, QPSK, 8-PSK, 16-QAM, 64-QAM, and 256-QAM",
        "Gray-code bit mapping and peak-to-average power ratio (PAPR)",
        "Error Vector Magnitude (EVM) diagnostics for PA compression and phase noise"
      ],
      "formulas": [
        {
          "title": "M-ary Spectral Bit Rate & EVM",
          "latex": "R_b = R_s \\log_2(M), \\qquad \\text{EVM}_{\\text{rms}} = \\sqrt{\\frac{\\frac{1}{N}\\sum |S_{\\text{rx}} - S_{\\text{ideal}}|^2}{P_{\\text{avg}}}}",
          "note": "For 256-QAM, EVM typically needs to stay below ~3% (better than -30 dB)."
        }
      ],
      "videos": [
        {
          "title": "Visualising Digital Modulation: ASK, FSK, BPSK, DPSK, QPSK and QAM",
          "creator": "Iain Explains Signals, Systems, and Digital Comms",
          "channelUrl": "https://www.youtube.com/@iain_explains",
          "url": "https://www.youtube.com/watch?v=8e4Sf6rL3zk"
        },
        {
          "title": "Digital Modulation Explained: BPSK, QPSK, QAM & Constellation Diagrams",
          "creator": "udoko100",
          "channelUrl": "https://www.youtube.com/@udoko100",
          "url": "https://www.youtube.com/watch?v=7nzqvvVkVkg"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.450 — Digital Modulation",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"
        }
      ]
    },
    {
      "id": "com-04",
      "code": "COM-04",
      "title": "AWGN Channels, Matched Filters, Eb/N0 & BER Curves",
      "level": "Intermediate",
      "summary": "Derive optimal symbol detection in Additive White Gaussian Noise using matched filters and evaluate Bit Error Rate (BER) vs. $E_b/N_0$ curves.",
      "tip": "$E_b / N_0$ is normalized SNR **per bit**, allowing fair comparison across different modulations and bit rates—whereas raw $\\text{SNR}$ depends on receiver filter bandwidth.",
      "tags": [
        "AWGN",
        "BER",
        "Eb/N0",
        "matched filter",
        "Q-function",
        "SNR"
      ],
      "concepts": [
        "AWGN two-sided noise spectral density ($N_0 / 2$) and relating $\\text{SNR}$ to $E_b/N_0$",
        "Matched filter optimality ($h(t) = s(T - t)$ maximizing peak pulse SNR)",
        "Computing symbol and bit error probabilities via the Gaussian $Q$-function",
        "Power efficiency vs. bandwidth efficiency tradeoff"
      ],
      "formulas": [
        {
          "title": "BPSK / QPSK Bit Error Rate & SNR Relation",
          "latex": "P_b = Q\\!\\left(\\sqrt{\\frac{2 E_b}{N_0}}\\right), \\qquad \\text{SNR} = \\frac{E_b}{N_0}\\cdot\\frac{R_b}{B}",
          "note": "Uncoded BPSK requires Eb/N0 ≈ 9.6 dB for BER = 10⁻⁵."
        }
      ],
      "videos": [
        {
          "title": "#274: Smith Chart Basics: Impedance and Admittance curves and conversion",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=gw1TYWwfvGk"
        },
        {
          "title": "Lecture 12, Filtering | MIT RES.6.007 Signals and Systems, Spring 2011",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=P5Ce9tbK86M"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.450 — Detection in Gaussian Noise",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"
        }
      ]
    },
    {
      "id": "com-05",
      "code": "COM-05",
      "title": "Information Theory & Shannon Channel Capacity",
      "level": "Intermediate",
      "summary": "Understand Shannon entropy, lossless source compression limits, and the Shannon–Hartley channel capacity theorem with its ultimate $-1.59\\text{ dB}$ limit.",
      "tip": "Doubling bandwidth $B$ gives far more capacity than doubling transmit power $P$ in the power-limited regime, because $C$ scales linearly with $B$ but only logarithmically with $\\text{SNR}$.",
      "tags": [
        "Shannon",
        "entropy",
        "channel capacity",
        "information theory",
        "Huffman"
      ],
      "concepts": [
        "Self-information and Shannon Entropy $H(X)$ in bits per symbol",
        "Source coding theorem (Huffman, arithmetic, LZ compression bounded by $H(X)$)",
        "Shannon–Hartley capacity $C = B \\log_2(1 + \\text{SNR})$",
        "Ultimate Shannon limit ($E_b / N_0 \\ge \\ln 2 = -1.59\\text{ dB}$)"
      ],
      "formulas": [
        {
          "title": "Shannon Entropy & Channel Capacity",
          "latex": "H(X) = -\\sum_i p_i \\log_2(p_i), \\qquad C = B\\log_2\\!\\left(1 + \\frac{S}{N_0 B}\\right) \\; [\\text{bps}]",
          "note": "At C = R_b as B → ∞, minimum required Eb/N0 approaches ln(2) ≈ 0.693 (-1.59 dB)."
        }
      ],
      "videos": [
        {
          "title": "Understanding Zephyr RTOS – Tutorial Series by Shawn Hymel on DigiKey YT Channel",
          "creator": "GONELA MANU PRAKASH",
          "channelUrl": "https://www.youtube.com/@gonelamanuprakash4487",
          "url": "https://www.youtube.com/watch?v=eW7njrct6KA"
        },
        {
          "title": "Shannon Nyquist Sampling Theorem",
          "creator": "Steve Brunton",
          "channelUrl": "https://www.youtube.com/@Eigensteve",
          "url": "https://www.youtube.com/watch?v=FcXZ28BX-xE"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.450 — Information Theory Basics",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"
        }
      ]
    },
    {
      "id": "com-06",
      "code": "COM-06",
      "title": "Error-Correcting Codes: Hamming, Viterbi & LDPC",
      "level": "Advanced",
      "summary": "Approach the Shannon capacity limit with Forward Error Correction (FEC): block codes, CRC detection, Viterbi convolutional decoding, Reed–Solomon, and LDPC.",
      "tip": "Use **soft-decision** LLR decoding instead of hard-decision 0/1 bit slicing whenever your demodulator supports it—soft decisions immediately buy roughly $+2\\text{ dB}$ of coding gain for free.",
      "tags": [
        "FEC",
        "Hamming",
        "CRC",
        "Viterbi",
        "LDPC",
        "coding gain"
      ],
      "concepts": [
        "Minimum Hamming distance $d_{\\min}$: detecting $d_{\\min}-1$ errors vs. correcting $\\lfloor (d_{\\min}-1)/2 \\rfloor$",
        "CRC polynomial division implemented cleanly in hardware LFSRs",
        "Linear block codes ($G$, parity-check $H$) and Reed–Solomon burst correction",
        "Convolutional trellis codes (Viterbi algorithm), LDPC, and 5G Polar codes"
      ],
      "formulas": [
        {
          "title": "Code Rate & Error-Correction Capability",
          "latex": "R_c = \\frac{k}{n}, \\qquad t_{\\text{correct}} = \\left\\lfloor \\frac{d_{\\min} - 1}{2} \\right\\rfloor",
          "note": "Redundancy (n - k parity bits) enables coding gains of 5–9 dB over uncoded links."
        }
      ],
      "videos": [
        {
          "title": "But what are Hamming codes? The origin of error correction",
          "creator": "3Blue1Brown",
          "channelUrl": "https://www.youtube.com/@3blue1brown",
          "url": "https://www.youtube.com/watch?v=X8jsijhllIA"
        },
        {
          "title": "130N. MOS Differential-to-Single-Ended Conversion. Gain Enhancement",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=oNwSJNugZfM"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.450 — Channel Coding",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/"
        }
      ]
    },
    {
      "id": "com-07",
      "code": "COM-07",
      "title": "OFDM, MIMO Wireless & Software-Defined Radio (SDR)",
      "level": "Advanced",
      "summary": "Understand how Wi-Fi, 4G LTE, and 5G NR conquer multipath fading with IFFT-based OFDM, Cyclic Prefix, MIMO spatial multiplexing, and hands-on SDR.",
      "tip": "OFDM's big weakness is high **PAPR** (Peak-to-Average Power Ratio)—you must back off your RF Power Amplifier several dB below $P_{1\\text{dB}}$ to avoid spectral regrowth.",
      "tags": [
        "OFDM",
        "MIMO",
        "cyclic prefix",
        "SDR",
        "5G",
        "Wi-Fi",
        "LoRa"
      ],
      "concepts": [
        "Multipath delay spread, coherence bandwidth, and frequency-selective fading",
        "Orthogonal subcarriers synthesized via IFFT/FFT and Cyclic Prefix (CP) guard intervals",
        "MIMO diversity, beamforming, and $N \\times N$ spatial multiplexing",
        "Hands-on Software-Defined Radio pipelines (RTL-SDR, HackRF, PlutoSDR, GNU Radio)"
      ],
      "formulas": [
        {
          "title": "OFDM Cyclic Prefix & Subcarrier Orthogonality",
          "latex": "T_{\\text{CP}} \\ge \\tau_{\\max}, \\qquad \\Delta f_{\\text{sub}} = \\frac{1}{T_{\\text{symbol}}}",
          "note": "The Cyclic Prefix turns linear channel convolution into circular convolution—allowing simple 1-tap FFT equalization."
        }
      ],
      "videos": [
        {
          "title": "Rohde & Schwarz SMW and FSW custom OFDM signal generation and analysis",
          "creator": "KF7JO",
          "channelUrl": "https://www.youtube.com/@KF7JO",
          "url": "https://www.youtube.com/watch?v=MQFv2wO6PrM"
        },
        {
          "title": "#83: Basics of RF Mixers in Radio Receivers / Mixer Tutorial / Frequency Conversion",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=Mm7WfVzr1ao"
        }
      ],
      "resources": [
        {
          "title": "GNU Radio Official Tutorials",
          "source": "wiki.gnuradio.org",
          "url": "https://wiki.gnuradio.org/index.php/Tutorials"
        }
      ]
    },
    {
      "id": "com-08",
      "code": "COM-08",
      "title": "Spread Spectrum (DSSS/FHSS), CDMA & GPS Signals",
      "level": "Intermediate",
      "summary": "Spread narrowband data across wide bandwidth for anti-jamming, low probability of intercept, CDMA multi-user sharing, and GPS ranging.",
      "tip": "GPS signals arrive around $-130\\text{ dBm}$—well below the thermal noise floor! Only correlating against the known 1023-chip Gold code lifts the signal out of noise by $\\sim 30\\text{ dB}$ of processing gain.",
      "tags": [
        "spread spectrum",
        "DSSS",
        "FHSS",
        "CDMA",
        "GPS",
        "LoRa",
        "processing gain"
      ],
      "concepts": [
        "Direct-Sequence (DSSS) chip sequences (PN, Gold, Walsh–Hadamard orthogonal codes)",
        "Frequency-Hopping (FHSS) in Bluetooth and ISM telemetry",
        "Processing Gain $G_p = W_{\\text{spread}} / R_b$ and jamming margin",
        "GPS L1 C/A code correlation and pseudorange time-of-arrival navigation"
      ],
      "formulas": [
        {
          "title": "Spread Spectrum Processing Gain",
          "latex": "G_p = \\frac{W_{\\text{RF}}}{R_b} = \\frac{T_b}{T_{\\text{chip}}}, \\qquad G_{p,\\text{dB}} = 10\\log_{10}\\!\\left(\\frac{W_{\\text{RF}}}{R_b}\\right)",
          "note": "Processing gain raises effective SNR after despreading without increasing transmit power."
        }
      ],
      "videos": [
        {
          "title": "Rohde & Schwarz SMW and FSW custom OFDM signal generation and analysis",
          "creator": "KF7JO",
          "channelUrl": "https://www.youtube.com/@KF7JO",
          "url": "https://www.youtube.com/watch?v=MQFv2wO6PrM"
        },
        {
          "title": "Lecture 12, Filtering | MIT RES.6.007 Signals and Systems, Spring 2011",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=P5Ce9tbK86M"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — Spread Spectrum Modulation",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/radio/modulation/spread-spectrum-basics.php"
        }
      ]
    },
    {
      "id": "com-09",
      "code": "COM-09",
      "title": "Satellite, Deep-Space & Optical Link Engineering",
      "level": "Advanced",
      "summary": "Design long-haul satellite and optical wireless budgets accounting for rain fade, atmospheric absorption, antenna noise temperature $T_a$, and $G/T$ figure of merit.",
      "tip": "Satellite receivers specify **$G / T$** (Antenna Gain divided by System Noise Temperature in $\\text{dB/K}$) rather than Noise Figure alone, because pointing a dish at cold sky ($\\sim 10\\text{ K}$) vs. warm Earth ($290\\text{ K}$) dominates noise.",
      "tags": [
        "satellite",
        "G/T",
        "EIRP",
        "link budget",
        "rain fade",
        "noise temperature"
      ],
      "concepts": [
        "EIRP, isotropic free-space loss at GEO ($35,786\\text{ km}$) vs. LEO ($\\sim 550\\text{ km}$)",
        "Equivalent noise temperature $T_e = T_0(F - 1)$ and sky noise temperature",
        "Receiver Figure of Merit $G / T\\;[\\text{dB/K}]$ and carrier-to-noise-density $C / N_0$",
        "Ku/Ka-band rain attenuation, Doppler tracking, and polarization alignment"
      ],
      "formulas": [
        {
          "title": "Satellite Carrier-to-Noise Density Ratio (C/N0)",
          "latex": "\\left(\\frac{C}{N_0}\\right)_{\\text{dB-Hz}} = \\text{EIRP}_{\\text{dBW}} - L_{\\text{path}} + \\left(\\frac{G}{T}\\right)_{\\text{dB/K}} - k_{\\text{dBW/K/Hz}}",
          "note": "Where Boltzmann's constant k = -228.6 dBW/K/Hz."
        }
      ],
      "videos": [
        {
          "title": "Numerical Aperture of Optical Fibre | Derivation | Engineering Physics | HERO OF THE DERIVATIONS.",
          "creator": "Hero of the derivations",
          "channelUrl": "https://www.youtube.com/@heroofthederivations7305",
          "url": "https://www.youtube.com/watch?v=D0iibZBPTms"
        },
        {
          "title": "Solar Charge Controllers Explained: PWM vs MPPT (Engineering Breakdown)",
          "creator": "Modern-Day Edison",
          "channelUrl": "https://www.youtube.com/@TheModernDayEdison",
          "url": "https://www.youtube.com/watch?v=WO3qqpThkxs"
        }
      ],
      "resources": [
        {
          "title": "RF Cafe — Satellite & Noise Temperature Reference",
          "source": "RF Cafe",
          "url": "https://www.rfcafe.com"
        }
      ]
    },
    {
      "id": "com-10",
      "code": "COM-10",
      "title": "Synchronization, Carrier Recovery & Equalization",
      "level": "Advanced",
      "summary": "Recover symbol timing, carrier frequency/phase offsets, and compensate multipath channel distortion in real digital receivers.",
      "tip": "A Costas Loop recovers carrier phase cleanly for suppressed-carrier BPSK/QPSK without needing a separate pilot carrier.",
      "tags": [
        "synchronization",
        "Costas loop",
        "Gardner",
        "equalizer",
        "DFE",
        "timing recovery"
      ],
      "concepts": [
        "Carrier frequency offset (CFO) and Costas Loop / phase-error detectors",
        "Symbol timing recovery (Gardner, Mueller–Müller, early-late gate)",
        "Linear zero-forcing vs. MMSE equalizers and Decision Feedback Equalizers (DFE)",
        "Channel estimation with known preamble/pilot symbols (Zadoff–Chu / Barker)"
      ],
      "formulas": [
        {
          "title": "Zero-Forcing vs. MMSE Frequency-Domain Equalizer",
          "latex": "W_{\\text{ZF}}[k] = \\frac{1}{H[k]}, \\qquad W_{\\text{MMSE}}[k] = \\frac{H^*[k]}{|H[k]|^2 + \\frac{1}{\\text{SNR}}}",
          "note": "Zero-forcing blows up noise wherever channel |H[k]| has a deep spectral null; MMSE regularizes it."
        }
      ],
      "videos": [
        {
          "title": "Costas Loop Demodulator",
          "creator": "All Electronics Channel",
          "channelUrl": "https://www.youtube.com/@AllElectronicsChannel",
          "url": "https://www.youtube.com/watch?v=Zwj63BWtRok"
        },
        {
          "title": "Digital Communication Costas Loop for BPSK",
          "creator": "Adam Panagos",
          "channelUrl": "https://www.youtube.com/@AdamPanagos",
          "url": "https://www.youtube.com/watch?v=nBUs5V8adj4"
        }
      ],
      "resources": [
        {
          "title": "GNU Radio — Synchronization & Digital Receivers",
          "source": "wiki.gnuradio.org",
          "url": "https://wiki.gnuradio.org/index.php/Tutorials"
        }
      ]
    }
  ]
},
{
  "id": "vlsi",
  "code": "VLS",
  "name": "Semiconductor Devices & VLSI",
  "color": "#9333ea",
  "description": "Crystal lattices & doping, PN junctions, MOS electrostatics, CMOS gates & logical effort, dynamic power & FinFET/GAA, layout/Elmore, RTL-to-GDSII, SRAM/Flash, clocking, and DFT.",
  "units": [
    {
      "id": "vls-01",
      "code": "VLS-01",
      "title": "Crystal Structure, Energy Bands & Doping",
      "level": "Foundation",
      "summary": "Connect quantum silicon covalent bonds, conduction/valence energy bands, Fermi–Dirac statistics, and donor/acceptor doping to carrier densities.",
      "tip": "At room temperature ($300\\text{ K}$), thermal energy is $kT \\approx 25.85\\text{ meV}$, while silicon's bandgap is $1.12\\text{ eV}$—meaning intrinsic silicon has very few free carriers until doped.",
      "tags": [
        "silicon",
        "bandgap",
        "Fermi level",
        "doping",
        "n-type",
        "p-type"
      ],
      "concepts": [
        "Silicon diamond cubic lattice and energy bandgap ($E_g \\approx 1.12\\text{ eV}$)",
        "Intrinsic carrier concentration $n_i$ and the Mass-Action Law ($n p = n_i^2$)",
        "Donor ($N_D$, Group V) vs. Acceptor ($N_A$, Group III) doping",
        "Fermi level $E_F$ position relative to $E_c, E_v$, and intrinsic $E_i$"
      ],
      "formulas": [
        {
          "title": "Mass-Action Law & Charge Neutrality",
          "latex": "n\\cdot p = n_i^2 \\; \\left(n_i \\approx 1.0\\times 10^{10}\\;\\text{cm}^{-3}\\text{ at } 300\\;\\text{K}\\right), \\qquad n \\approx N_D \\; (N_D \\gg n_i)",
          "note": "Raising minority-carrier recombination temperature increases n_i exponentially."
        }
      ],
      "videos": [
        {
          "title": "pn junction introduction - semiconductors - energy band diagam explained",
          "creator": "Computer&Electronics",
          "channelUrl": "https://www.youtube.com/@Computer-and-Electronics",
          "url": "https://www.youtube.com/watch?v=sljg6u_d6ds"
        },
        {
          "title": "MOS Capacitor / MOSCAP (Basics, Structure & Energy Band Diagram) Explained",
          "creator": "Engineering Funda",
          "channelUrl": "https://www.youtube.com/@EngineeringFunda",
          "url": "https://www.youtube.com/watch?v=_bJxnjmU1P0"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Solid-State Physics",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/semiconductors/chpt-2/electrons-and-holes/"
        }
      ]
    },
    {
      "id": "vls-02",
      "code": "VLS-02",
      "title": "Carrier Transport (Drift/Diffusion) & PN Junctions",
      "level": "Intermediate",
      "summary": "Derive drift and diffusion current densities, built-in potential $V_{\\text{bi}}$, space-charge depletion width, and reverse-bias junction capacitance.",
      "tip": "A reverse-biased PN junction acts as a voltage-controlled **varactor** capacitor because widening the depletion region ($W \\propto \\sqrt{V_{\\text{bi}} + V_R}$) decreases capacitance ($C_j = \\varepsilon A / W$).",
      "tags": [
        "drift",
        "diffusion",
        "PN junction",
        "depletion",
        "Einstein relation"
      ],
      "concepts": [
        "Carrier drift ($\\mu_n, \\mu_p$, velocity saturation) vs. concentration-gradient diffusion ($D_n, D_p$)",
        "Einstein relation $D / \\mu = kT / q = V_T$",
        "Built-in potential $V_{\\text{bi}}$ and one-sided step-junction depletion width",
        "Junction depletion capacitance ($C_j$) vs. forward-bias diffusion capacitance ($C_d$)"
      ],
      "formulas": [
        {
          "title": "Built-In Potential & Einstein Relation",
          "latex": "V_{\\text{bi}} = V_T \\ln\\!\\left(\\frac{N_A N_D}{n_i^2}\\right), \\qquad \\frac{D_n}{\\mu_n} = \\frac{D_p}{\\mu_p} = \\frac{kT}{q} = V_T",
          "note": "At 300 K, V_T ≈ 25.85 mV."
        }
      ],
      "videos": [
        {
          "title": "PN Junction Diode Construction, Doping, Depletion Zone, & Bias Conditions Explained | LynxE Learning",
          "creator": "LynxE - Your New Learning Experience ",
          "channelUrl": "https://www.youtube.com/@lynxelearning",
          "url": "https://www.youtube.com/watch?v=7s2kNcm_6u8"
        },
        {
          "title": "PN Junction Depletion Width",
          "creator": "Jordan Edmunds Chetty",
          "channelUrl": "https://www.youtube.com/@JordanEdmundsEECS",
          "url": "https://www.youtube.com/watch?v=jL5BJpeWltE"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.012 — Microelectronic Devices",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/"
        }
      ]
    },
    {
      "id": "vls-03",
      "code": "VLS-03",
      "title": "MOS Capacitor, Threshold Voltage & Short-Channel Effects",
      "level": "Intermediate",
      "summary": "Analyze Accumulation, Depletion, and Strong Inversion in a MOS stack, along with body effect, DIBL, velocity saturation, and subthreshold leakage.",
      "tip": "The fundamental Boltzmann thermodynamic limit means no classical planar MOSFET can turn off steeper than **$60\\text{ mV/decade}$** at room temperature—which caps how low $V_{DD}$ can scale without massive leakage.",
      "tags": [
        "MOS",
        "threshold voltage",
        "body effect",
        "DIBL",
        "leakage"
      ],
      "concepts": [
        "MOS surface regimes: Accumulation, Depletion, and Strong Inversion ($\\phi_s = 2\\phi_F$)",
        "Threshold voltage $V_{\\text{th}}$ and Body Effect ($V_{SB} > 0$ raises $V_{\\text{th}}$)",
        "Short-channel effects: DIBL (Drain-Induced Barrier Lowering) and velocity saturation",
        "Subthreshold exponential leakage current and the $60\\text{ mV/dec}$ swing limit"
      ],
      "formulas": [
        {
          "title": "Ideal Subthreshold Swing Lower Bound (300 K)",
          "latex": "S = \\left(\\frac{d(\\log_{10} I_D)}{d V_{GS}}\\right)^{-1} \\ge \\ln(10)\\,\\frac{kT}{q} \\approx 60\\;\\text{mV/decade}",
          "note": "Real transistors have S ≈ 70–95 mV/decade due to depletion capacitance divider n > 1."
        }
      ],
      "videos": [
        {
          "title": "108N. MOS Capacitor: Energy band diagram, accumulation, depletion, and inversion, threshold voltage",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=VvvuZiNUJOc"
        },
        {
          "title": "109. Basic Solid-State Devices: MOS-capacitor (Cont.), MOSFET, Threshold Calculation",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=KkPUxmhD3C4"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.012 — MOSFET Device Physics",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/"
        }
      ]
    },
    {
      "id": "vls-04",
      "code": "VLS-04",
      "title": "CMOS Inverter, Static Logic & Logical Effort",
      "level": "Intermediate",
      "summary": "Design complementary pull-up (PMOS) and pull-down (NMOS) logic networks, compute noise margins, and size multi-stage paths using Logical Effort.",
      "tip": "In CMOS logic, delay is minimized when every stage in a path bears **equal stage effort** ($f = g \\cdot h \\approx 4$, corresponding to the classic $4\\text{ FO4}$ rule of thumb).",
      "tags": [
        "CMOS",
        "inverter",
        "logical effort",
        "noise margin",
        "VTC"
      ],
      "concepts": [
        "CMOS Inverter VTC, switching threshold $V_M$, and Noise Margins ($\\text{NM}_H, \\text{NM}_L$)",
        "Sizing PMOS $\\sim 2\\text{–}2.5\\times$ wider than NMOS to equalize drive resistance",
        "Static CMOS NAND/NOR gates vs. transmission-gate multiplexers",
        "Method of Logical Effort ($g, p, h, B$) for optimal buffer and gate sizing"
      ],
      "formulas": [
        {
          "title": "Method of Logical Effort Stage Delay",
          "latex": "d = g\\,h + p, \\qquad D_{\\min} = N\\left(G\\,B\\,H\\right)^{1/N} + \\sum p_i",
          "note": "Normalized to τ: Inverter g = 1, 2-input NAND g = 4/3, 2-input NOR g = 5/3."
        }
      ],
      "videos": [
        {
          "title": "CMOS Inverter Explained from Scratch | Complete VLSI Tutorial for Students",
          "creator": "StudyBeLike",
          "channelUrl": "https://www.youtube.com/@StudyBeLike-2004",
          "url": "https://www.youtube.com/watch?v=dkmnGXx4_E4"
        },
        {
          "title": "CMOS Logic Gates Explained | Logic Gate Implementation using CMOS logic",
          "creator": "ALL ABOUT ELECTRONICS",
          "channelUrl": "https://www.youtube.com/@ALLABOUTELECTRONICS",
          "url": "https://www.youtube.com/watch?v=f3zRz0d9XA8"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — CMOS Gate Circuits",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/digital/chpt-3/cmos-gate-circuitry/"
        }
      ]
    },
    {
      "id": "vls-05",
      "code": "VLS-05",
      "title": "Dynamic Power, Leakage, FinFET & GAA Nanosheets",
      "level": "Advanced",
      "summary": "Manage chip power density: switching power ($\\alpha C V_{DD}^2 f$), clock/power gating, DVFS, multi-$V_{\\text{th}}$ cells, and 3D FinFET / GAA nanosheets.",
      "tip": "Lowering supply voltage $V_{DD}$ cuts dynamic power **quadratically** ($V_{DD}^2$), which is why Dynamic Voltage and Frequency Scaling (DVFS) is the single strongest lever in modern SoCs.",
      "tags": [
        "dynamic power",
        "leakage",
        "DVFS",
        "FinFET",
        "GAA",
        "clock gating"
      ],
      "concepts": [
        "Dynamic switching power ($\\alpha C_L V_{DD}^2 f_{\\text{clk}}$) and activity factor $\\alpha$",
        "Short-circuit crowbar current and static subthreshold/gate leakage",
        "Architectural power reduction: Clock Gating, Power Gating (MTCMOS), DVFS, Multi-$V_{\\text{th}}$",
        "Transistor scaling from Planar $\\to$ Tri-Gate FinFET $\\to$ Gate-All-Around (GAA) Nanosheets"
      ],
      "formulas": [
        {
          "title": "Total CMOS Power Dissipation",
          "latex": "P_{\\text{total}} = \\alpha\\,C_L\\,V_{DD}^2\\,f_{\\text{clk}} + P_{\\text{short-circuit}} + I_{\\text{leak}}\\,V_{DD}",
          "note": "Clock networks often consume 30%–45% of total chip dynamic power—making clock gating essential."
        }
      ],
      "videos": [
        {
          "title": "Phasor Diagrams & Impedance in 3-Phase Systems From First Principles | FE Electrical & PE Power Exam",
          "creator": "Study for FE",
          "channelUrl": "https://www.youtube.com/@studyforfe",
          "url": "https://www.youtube.com/watch?v=CTLzQxmYuZw"
        },
        {
          "title": "Three phase electric power and phasor diagrams explained",
          "creator": "Physics Videos by Eugene Khutoryansky",
          "channelUrl": "https://www.youtube.com/@EugeneKhutoryansky",
          "url": "https://www.youtube.com/watch?v=EzDs6jPrpFw"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.004 — CMOS Power & Performance",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/"
        }
      ]
    },
    {
      "id": "vls-06",
      "code": "VLS-06",
      "title": "Layout, Stick Diagrams, Elmore Delay & DRC/LVS",
      "level": "Advanced",
      "summary": "Map CMOS schematics to physical poly/diffusion/metal masks, estimate interconnect delay with Elmore's RC model, and pass DRC/LVS signoff.",
      "tip": "Always insert buffers/repeaters along long global metal routes—an unbuffered wire's RC delay grows **quadratically** ($L^2$), while buffered segments grow only **linearly** ($L$).",
      "tags": [
        "stick diagram",
        "Elmore delay",
        "DRC",
        "LVS",
        "Euler path",
        "parasitic"
      ],
      "concepts": [
        "Stick diagrams and Euler paths for unbroken diffusion strips",
        "Interconnect resistance, fringe/coupling capacitance (Miller crosstalk), and Elmore delay",
        "Repeater insertion reducing quadratic $O(L^2)$ wire delay to linear $O(L)$",
        "DRC (Design Rule Check), LVS (Layout vs. Schematic), and antenna-effect diodes"
      ],
      "formulas": [
        {
          "title": "Elmore RC Delay Estimate for Uniform Wire",
          "latex": "\\tau_{\\text{wire}} \\approx \\frac{1}{2}\\,r\\,c\\,L^2",
          "note": "Where r and c are wire resistance and capacitance per unit length."
        }
      ],
      "videos": [
        {
          "title": "Three phase electric power and phasor diagrams explained",
          "creator": "Physics Videos by Eugene Khutoryansky",
          "channelUrl": "https://www.youtube.com/@EugeneKhutoryansky",
          "url": "https://www.youtube.com/watch?v=EzDs6jPrpFw"
        },
        {
          "title": "CMOS Inverter Complete Breakdown | Circuit to Layout to Fabrication",
          "creator": "EC Academy",
          "channelUrl": "https://www.youtube.com/@ECAcademy",
          "url": "https://www.youtube.com/watch?v=kv1isw1R0E0"
        }
      ],
      "resources": [
        {
          "title": "OpenLane / SkyWater Open PDK Docs",
          "source": "OpenLane Docs",
          "url": "https://openlane.readthedocs.io"
        }
      ]
    },
    {
      "id": "vls-07",
      "code": "VLS-07",
      "title": "ASIC RTL-to-GDSII Flow & Static Timing Analysis",
      "level": "Advanced",
      "summary": "Walk through a complete digital chip tapeout flow: RTL synthesis, floorplanning, Clock Tree Synthesis (CTS), routing, PVT corners, and GDSII.",
      "tip": "Worst-case **setup** timing occurs at Slow-Slow / Low-Voltage / High-Temp (`SS/LV/HT`), whereas worst-case **hold** timing occurs at Fast-Fast / High-Voltage / Low-Temp (`FF/HV/LT`)!",
      "tags": [
        "RTL-to-GDSII",
        "ASIC",
        "CTS",
        "STA",
        "PVT",
        "OpenLane"
      ],
      "concepts": [
        "Logic synthesis (RTL $\\to$ Gate-level Netlist) constrained by `.sdc` files",
        "Floorplanning, power-grid PDN rings/straps, and macro placement",
        "Clock Tree Synthesis (CTS) balancing skew and minimizing insertion delay",
        "Multi-Corner Multi-Mode (MCMM) PVT signoff and final GDSII tapeout"
      ],
      "formulas": [
        {
          "title": "PVT Corner Signoff Rule",
          "latex": "\\text{Setup Worst: (SS, Low } V_{DD},\\text{ High } T) \\qquad | \\qquad \\text{Hold Worst: (FF, High } V_{DD},\\text{ Low } T)",
          "note": "Note: at ultra-advanced FinFET nodes (<16 nm), temperature inversion can make low temperature slower for setup!"
        }
      ],
      "videos": [
        {
          "title": "178N. Noise behavior of basic stages, input-referred noise vs. frequency, Friis formula",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=BWMYLqorUBg"
        },
        {
          "title": "Per Unit Analysis - how does it work? (with examples) || Basics of Power Systems Analysis",
          "creator": "Visual Electric",
          "channelUrl": "https://www.youtube.com/@VisualElectric_",
          "url": "https://www.youtube.com/watch?v=A4LMBZ18o3w"
        }
      ],
      "resources": [
        {
          "title": "OpenLane Automated RTL-to-GDSII Flow",
          "source": "OpenLane Docs",
          "url": "https://openlane.readthedocs.io"
        }
      ]
    },
    {
      "id": "vls-08",
      "code": "VLS-08",
      "title": "SRAM, DRAM & Non-Volatile Flash Memory Design",
      "level": "Advanced",
      "summary": "Design 6T SRAM bitcells with read/write stability margins, 1T1C DRAM refresh sensing, and NAND/NOR Flash floating-gate / charge-trap cells.",
      "tip": "In a 6T SRAM cell, read stability requires the pull-down NMOS to overpower the access pass-gate (Cell Ratio > ~1.2), whereas writeability requires the access transistor to overpower the pull-up PMOS!",
      "tags": [
        "SRAM",
        "DRAM",
        "Flash",
        "6T cell",
        "sense amplifier",
        "SNM"
      ],
      "concepts": [
        "6T SRAM bitcell operation, Static Noise Margin (SNM), and Cell Ratio vs. Pull-up Ratio",
        "Precharge circuits, differential sense amplifiers, and 8T dual-port SRAM",
        "1T1C DRAM destructive read, charge sharing, and periodic refresh",
        "NOR vs. 3D NAND Flash (Fowler–Nordheim tunneling and MLC/TLC/QLC levels)"
      ],
      "formulas": [
        {
          "title": "1T1C DRAM Bitline Read Voltage Swing",
          "latex": "\\Delta V_{\\text{BL}} = \\frac{C_{\\text{cell}}}{C_{\\text{cell}} + C_{\\text{BL}}}\\left(V_{\\text{cell}} - \\frac{V_{DD}}{2}\\right)",
          "note": "Because C_BL >> C_cell, ΔV_BL is tiny (tens of mV), requiring sensitive cross-coupled sense amps."
        }
      ],
      "videos": [
        {
          "title": "Reading a DRAM Cell Destroys It | 1T1C Bitcell and Sense Amplifier Explained",
          "creator": "Abhijit Pethe",
          "channelUrl": "https://www.youtube.com/@Abhijit_Pethe",
          "url": "https://www.youtube.com/watch?v=iM-iE-nbPIs"
        },
        {
          "title": "Computer Architecture - Lecture 32: Virtual Memory (Fall 2024)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=m0pQ075Brn4"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.004 / 6.823 — Memory Arrays",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu"
        }
      ]
    },
    {
      "id": "vls-09",
      "code": "VLS-09",
      "title": "Clocking, Skew, Jitter & Latch/Flip-Flop Design",
      "level": "Advanced",
      "summary": "Understand pulse latches, master-slave flip-flops, clock distribution trees (H-tree), useful skew, time borrowing, and jitter budgets.",
      "tip": "Clock **skew** is deterministic spatial delay difference between two registers (which can help OR hurt setup), whereas clock **jitter** is random cycle-to-cycle variation (which ALWAYS hurts setup!).",
      "tags": [
        "clocking",
        "skew",
        "jitter",
        "H-tree",
        "time borrowing",
        "flip-flop"
      ],
      "concepts": [
        "Master-slave D flip-flops vs. transparent latches and time borrowing",
        "H-tree, spine, and resonant clock-grid distribution networks",
        "Deterministic clock skew vs. random RMS/peak-to-peak cycle jitter",
        "On-Chip Variation (OCV) derating and useful-skew optimization"
      ],
      "formulas": [
        {
          "title": "Setup & Hold with Clock Uncertainty (Skew + Jitter)",
          "latex": "T_{\\text{clk}} - t_{\\text{jitter}} \\ge t_{c2q} + t_{\\text{comb,max}} + t_{\\text{setup}} - t_{\\text{skew}}",
          "note": "Notice hold time is independent of T_clk and jitter if both flops share the same clock edge, unless clock paths diverge."
        }
      ],
      "videos": [
        {
          "title": "STM32H7 ADC + DMA + Timer Firmware Tutorial - Phil's Lab #138",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=_K3GvQkyarg"
        },
        {
          "title": "Clock Skew and Clock Jitter",
          "creator": "Jairam Gouda",
          "channelUrl": "https://www.youtube.com/@jairamgouda",
          "url": "https://www.youtube.com/watch?v=zdf0Z1YCUMA"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.004 — Sequential Timing",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/"
        }
      ]
    },
    {
      "id": "vls-10",
      "code": "VLS-10",
      "title": "Design for Testability (DFT), Scan Chains & BIST",
      "level": "Advanced",
      "summary": "Ensure fabricated chips can be tested in milliseconds on ATE testers using scan-chain flip-flops, ATPG stuck-at/transition fault coverage, and Memory BIST.",
      "tip": "Without scan chains, testing internal state of a billion-transistor ASIC from external pins alone is practically impossible—scan turns sequential testing into combinational testing.",
      "tags": [
        "DFT",
        "scan chain",
        "ATPG",
        "BIST",
        "stuck-at",
        "JTAG"
      ],
      "concepts": [
        "Stuck-at-0/1 and at-speed transition-delay fault models",
        "Muxed-D scan flip-flops stitched into shift chains (`ScanIn` / `ScanOut` / `ScanEn`)",
        "Automatic Test Pattern Generation (ATPG) and scan compression",
        "Memory Built-In Self-Test (MBIST) and IEEE 1149.1 JTAG boundary scan"
      ],
      "formulas": [
        {
          "title": "Defect Level from Yield & Fault Coverage (Williams–Brown)",
          "latex": "\\text{DL} = 1 - Y^{(1 - \\text{FC})}",
          "note": "To ship < 100 defective parts per million (DPPM) at 90% yield, fault coverage (FC) must exceed ~99.9%."
        }
      ],
      "videos": [
        {
          "title": "Scan Architecture Deep Dive: Chains, Clock Domains & Test Modes | DFT Lesson 5 | Bharat IC",
          "creator": "Bharat IC",
          "channelUrl": "https://www.youtube.com/@Bharat_IC",
          "url": "https://www.youtube.com/watch?v=ZL7V5DKH_gc"
        },
        {
          "title": "Scan Insertion in DFT Explained | Scan Cell Types, Scan Chain & ATPG | VLSI DFT | DFT Interview",
          "creator": "DFT CONCEPT",
          "channelUrl": "https://www.youtube.com/@dftconcept2952",
          "url": "https://www.youtube.com/watch?v=QYUCO3-Ji_U"
        }
      ],
      "resources": [
        {
          "title": "OpenLane — DFT & Verification Docs",
          "source": "OpenLane Docs",
          "url": "https://openlane.readthedocs.io"
        }
      ]
    }
  ]
},
{
  "id": "mathlab",
  "code": "LAB",
  "name": "Engineering Math, Test & Instrumentation",
  "color": "#64748b",
  "description": "Complex & dB math, ODEs & linear algebra, probability & random processes, oscilloscopes & safety, DMMs/Kelvin/PSUs, LTspice, SMD soldering, Python/SciPy, SPC, and design reviews.",
  "units": [
    {
      "id": "lab-01",
      "code": "LAB-01",
      "title": "Complex Numbers, Euler's Formula & Decibel Math",
      "level": "Foundation",
      "summary": "Become fluent in polar/rectangular conversions, complex conjugates, Euler identities, and decibels ($\\text{dB}, \\text{dBm}, \\text{dBW}$) used across every ECE field.",
      "tip": "Memorize the **Rule of 3 and 10**: $+3\\text{ dB} = 2\\times$ power, $+10\\text{ dB} = 10\\times$ power, $+6\\text{ dB} = 2\\times$ voltage, and $+20\\text{ dB} = 10\\times$ voltage.",
      "tags": [
        "complex numbers",
        "Euler",
        "decibels",
        "dBm",
        "polar",
        "rectangular"
      ],
      "concepts": [
        "Rectangular ($a + jb$) $\\leftrightarrow$ Polar ($r\\angle\\theta$) arithmetic",
        "Complex conjugate multiplication ($z \\cdot z^* = |z|^2$)",
        "Power decibels ($10\\log_{10}$) vs. amplitude/voltage decibels ($20\\log_{10}$)",
        "Converting between $\\text{dBm}$ ($1\\text{ mW}$ ref), $\\text{dBW}$, and $\\text{V}_{\\text{rms}}$ in $50\\,\\Omega$"
      ],
      "formulas": [
        {
          "title": "Power & Voltage Decibels (dB / dBm)",
          "latex": "G_{\\text{dB}} = 10\\log_{10}\\!\\left(\\frac{P_2}{P_1}\\right) = 20\\log_{10}\\!\\left(\\frac{V_2}{V_1}\\right), \\qquad P_{\\text{dBm}} = 10\\log_{10}\\!\\left(\\frac{P}{1\\;\\text{mW}}\\right)",
          "note": "0 dBm into a 50 Ω load equals 1 mW, or 0.2236 V_rms (0.632 V_pp)."
        }
      ],
      "videos": [
        {
          "title": "178N. Noise behavior of basic stages, input-referred noise vs. frequency, Friis formula",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=BWMYLqorUBg"
        },
        {
          "title": "#136: What is a dB, dBm, dBu, dBc, etc. on a Spectrum Analyzer?",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=1mulRI-EZ80"
        }
      ],
      "resources": [
        {
          "title": "Paul's Online Math Notes — Algebra & Complex Numbers",
          "source": "Lamar University",
          "url": "https://tutorial.math.lamar.edu"
        }
      ]
    },
    {
      "id": "lab-02",
      "code": "LAB-02",
      "title": "Differential Equations & Linear Algebra for ECE",
      "level": "Foundation",
      "summary": "Solve 1st- and 2nd-order RLC/mechanical ODEs, use eigenvalues/eigenvectors to analyze system modes, and apply least squares and SVD.",
      "tip": "Eigenvalues of a state matrix $A$ are just the natural frequencies (poles) of the system—if any eigenvalue has a positive real part, that mode grows exponentially!",
      "tags": [
        "ODE",
        "linear algebra",
        "eigenvalues",
        "matrices",
        "SVD",
        "least squares"
      ],
      "concepts": [
        "Natural + Forced response of 1st-order RC/RL and 2nd-order RLC ODEs",
        "Matrix inversion, rank, nullspace, and Gaussian elimination for circuit nodal analysis",
        "Eigenvalues and eigenvectors ($A\\mathbf{v} = \\lambda\\mathbf{v}$)",
        "Orthogonal projections, least-squares fitting, and Singular Value Decomposition (SVD)"
      ],
      "formulas": [
        {
          "title": "Eigenvalue Equation & Least Squares Solution",
          "latex": "A\\mathbf{v} = \\lambda\\mathbf{v} \\iff \\det(A - \\lambda I) = 0, \\qquad \\hat{\\mathbf{x}} = \\left(A^T A\\right)^{-1} A^T \\mathbf{b}",
          "note": "Least squares underpins sensor calibration, system identification, and linear regression."
        }
      ],
      "videos": [
        {
          "title": "Divergence and curl:  The language of Maxwell's equations, fluid flow, and more",
          "creator": "3Blue1Brown",
          "channelUrl": "https://www.youtube.com/@3blue1brown",
          "url": "https://www.youtube.com/watch?v=rB83DpBJQsE"
        },
        {
          "title": "But what is a Fourier series?  From heat flow to drawing with circles | DE4",
          "creator": "3Blue1Brown",
          "channelUrl": "https://www.youtube.com/@3blue1brown",
          "url": "https://www.youtube.com/watch?v=r6sGWTCMz2k"
        }
      ],
      "resources": [
        {
          "title": "Paul's Online Math Notes — Differential Equations",
          "source": "Lamar University",
          "url": "https://tutorial.math.lamar.edu"
        }
      ]
    },
    {
      "id": "lab-03",
      "code": "LAB-03",
      "title": "Probability, Random Processes & Noise Statistics",
      "level": "Intermediate",
      "summary": "Model thermal noise, bit errors, sensor uncertainty, and queuing using PDFs, Gaussian/Poisson distributions, covariance, and Power Spectral Density.",
      "tip": "Uncorrelated random noise voltages add in **power (variance)**, NOT linear voltage: two independent $1\\,\\mu\\text{V}_{\\text{rms}}$ noise sources sum to $\\sqrt{1^2 + 1^2} = 1.414\\,\\mu\\text{V}_{\\text{rms}}$.",
      "tags": [
        "probability",
        "Gaussian",
        "noise",
        "random processes",
        "PSD",
        "Bayes"
      ],
      "concepts": [
        "Bayes' theorem, conditional probability, PMF/PDF/CDF",
        "Gaussian, Uniform, Exponential, and Poisson distributions",
        "Expectation, variance, correlation, and multivariate covariance matrices",
        "Wide-Sense Stationary (WSS) processes, autocorrelation, and Wiener–Khinchin PSD"
      ],
      "formulas": [
        {
          "title": "Variance & Wiener–Khinchin Theorem",
          "latex": "\\operatorname{Var}(X) = E[X^2] - (E[X])^2, \\qquad S_{XX}(f) = \\int_{-\\infty}^{\\infty} R_{XX}(\\tau)\\,e^{-j2\\pi f\\tau}\\,d\\tau",
          "note": "The Power Spectral Density S_XX(f) is the Fourier Transform of the autocorrelation R_XX(τ)."
        }
      ],
      "videos": [
        {
          "title": "Lecture 12, Filtering | MIT RES.6.007 Signals and Systems, Spring 2011",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=P5Ce9tbK86M"
        },
        {
          "title": "Lec 1 | MIT 6.013 Electromagnetics and Applications, Fall 20",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=xx8fH-r3Luk"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.041SC — Probabilistic Systems Analysis",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/"
        }
      ]
    },
    {
      "id": "lab-04",
      "code": "LAB-04",
      "title": "Oscilloscopes, Probes, Ground Leads & Safety",
      "level": "Foundation",
      "summary": "Prevent destroyed scopes and ringing artifacts: master 1x vs. 10x probes, short ground springs, triggering, and scope bandwidth vs. rise time.",
      "tip": "**NEVER** clip a standard scope's ground alligator lead onto mains-referenced or high-side switching nodes—the probe ground clip connects straight to Earth ground and will cause a violent short circuit.",
      "tags": [
        "oscilloscope",
        "probes",
        "triggering",
        "ground clip",
        "mains safety"
      ],
      "concepts": [
        "Earth-grounded scope safety vs. high-voltage differential probes",
        "10x probe compensation, capacitive loading, and replacing long ground clips with spring tips",
        "Bandwidth rule ($\\text{BW} \\ge 5\\times$ signal frequency or $0.35 / t_{\\text{rise}}$)",
        "Edge, pulse-width, and I2C/SPI protocol triggering + single-shot capture"
      ],
      "formulas": [
        {
          "title": "Scope Rise Time & Cascaded Measurement Bandwidth",
          "latex": "t_{r,\\text{scope}} \\approx \\frac{0.35}{\\text{BW}_{\\text{scope}}}, \\qquad t_{r,\\text{meas}} = \\sqrt{t_{r,\\text{sig}}^2 + t_{r,\\text{scope}}^2 + t_{r,\\text{probe}}^2}",
          "note": "Long 15 cm alligator ground leads add ~150 nH of inductance, causing fake 50–100 MHz ringing."
        }
      ],
      "videos": [
        {
          "title": "EEVblog 1445 - How to Simulate an Oscilloscope Probe in LTSPICE",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=kWSCVq7FgAE"
        },
        {
          "title": "#9: Basic 1X and 10X Oscilloscope Probe tutorial",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=SX4HGNWBe5M"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Oscilloscope Measurement Guides",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/technical-articles/"
        }
      ]
    },
    {
      "id": "lab-05",
      "code": "LAB-05",
      "title": "Multimeters, Bench PSUs, 4-Wire Kelvin & Loads",
      "level": "Foundation",
      "summary": "Measure micro-amps and milliohms accurately without burden-voltage or test-lead errors, and power prototypes safely with current-limited supplies.",
      "tip": "When measuring milliamp sleep current on a $3.3\\text{ V}$ MCU, a cheap DMM's $\\mu\\text{A}$ range fuse + shunt can drop over $1\\text{ V}$ of **burden voltage**, brownout-resetting your MCU!",
      "tags": [
        "DMM",
        "burden voltage",
        "4-wire",
        "Kelvin",
        "bench PSU",
        "electronic load"
      ],
      "concepts": [
        "DMM safety CAT ratings (CAT II / III / IV) and high-rupture-capacity (HRC) fuses",
        "Ammeter burden voltage errors in low-voltage embedded systems",
        "4-wire (Kelvin) resistance measurement eliminating test-lead resistance",
        "Constant Current (CC) vs. Constant Voltage (CV) PSU limiting and remote sense"
      ],
      "formulas": [
        {
          "title": "4-Wire Kelvin Resistance Measurement",
          "latex": "R_{\\text{DUT}} = \\frac{V_{\\text{sense}}}{I_{\\text{force}}}",
          "note": "Because the sense leads draw virtually zero current, test-lead resistance drops out completely."
        }
      ],
      "videos": [
        {
          "title": "EEVblog 1604 - BEWARE! Multimeter Burden Voltage",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=GRRvGj8OT_A"
        },
        {
          "title": "EEVblog #2 - Burden Voltage, HP Multimeter review",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=u2yRR4G3yTA"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Meter Impact on Circuits",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/direct-current/chpt-8/voltmeter-impact-measured-circuit/"
        }
      ]
    },
    {
      "id": "lab-06",
      "code": "LAB-06",
      "title": "SPICE & LTspice Simulation Mastery",
      "level": "Foundation",
      "summary": "Validate circuits before ordering PCBs: DC operating point (`.op`), AC Bode sweeps (`.ac`), Transient (`.tran`), Monte Carlo tolerances, and vendor subcircuits.",
      "tip": "Always run a `.op` check first before trusting an `.ac` Bode plot—an `.ac` analysis linearizes around the DC bias point, so a saturated op-amp will silently give nonsense AC gain.",
      "tags": [
        "LTspice",
        "SPICE",
        "simulation",
        "AC sweep",
        "transient",
        "Monte Carlo"
      ],
      "concepts": [
        "Core analyses: `.op` (DC bias), `.dc` (sweep), `.ac` (Bode), `.tran` (time), `.noise`",
        "Modeling realistic capacitor ESR/ESL and inductor DCR",
        "Parametric `.step` sweeps and Monte Carlo worst-case tolerance analysis",
        "Importing vendor `.lib` / `.subckt` models cleanly"
      ],
      "formulas": [
        {
          "title": "Essential LTspice Directives",
          "latex": "\\texttt{.tran 10m} \\quad | \\quad \\texttt{.ac dec 100 1 10Meg} \\quad | \\quad \\texttt{.step param R list 1k 4.7k 10k}",
          "note": "Add a 10–100 MΩ path to ground on floating nodes to prevent singular matrix errors."
        }
      ],
      "videos": [
        {
          "title": "EEVblog 1445 - How to Simulate an Oscilloscope Probe in LTSPICE",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=kWSCVq7FgAE"
        },
        {
          "title": "EEVblog #516 - LTSPICE Tutorial - DC Operating Point Analysis",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=FEGT5dUpdrc"
        }
      ],
      "resources": [
        {
          "title": "Analog Devices — LTspice Simulator & Tutorials",
          "source": "Analog Devices",
          "url": "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html"
        }
      ]
    },
    {
      "id": "lab-07",
      "code": "LAB-07",
      "title": "Soldering, SMD Rework, Hot Air & Crimping",
      "level": "Foundation",
      "summary": "Assemble and rework 0402 passives, QFN/LGA chips, and fine-pitch MCUs cleanly using tacky flux, chisel tips, solder paste stencils, and hot air.",
      "tip": "The golden rule of fine-pitch SMD drag soldering: if solder bridges form between IC pins, **add MORE flux**—flux lowers surface tension so molten solder snaps cleanly onto the pads.",
      "tags": [
        "soldering",
        "SMD",
        "rework",
        "flux",
        "hot air",
        "QFN"
      ],
      "concepts": [
        "Tip selection (chisel/bevel transfers heat far better than fine conical needle tips)",
        "Leaded (`63/37` eutectic) vs. Lead-free (`SAC305`) temperature profiles",
        "Drag-soldering fine-pitch LQFP/TSSOP packages with tacky no-clean flux",
        "Hot-air QFN rework, stencil paste reflow, and JST/Molex crimping"
      ],
      "formulas": [
        {
          "title": "Typical Iron & Hot-Air Temperatures",
          "latex": "\\text{Leaded (Sn63/Pb37)}: \\sim 320\\text{–}340\\,^\\circ\\text{C}, \\qquad \\text{Lead-Free (SAC305)}: \\sim 350\\text{–}375\\,^\\circ\\text{C}",
          "note": "Preheat large ground planes gently so you don't lift thin copper pads."
        }
      ],
      "videos": [
        {
          "title": "EEVblog #183 - Soldering Tutorial Part 2",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=fYz5nIHH0iY"
        },
        {
          "title": "EEVblog #600 - OpAmps Tutorial - What is an Operational Amplifier?",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=7FYHt5XviKc"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Soldering & Assembly Guides",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/technical-articles/"
        }
      ]
    },
    {
      "id": "lab-08",
      "code": "LAB-08",
      "title": "Python (NumPy/SciPy), MATLAB & Git for Engineers",
      "level": "Foundation",
      "summary": "Automate bench gear via PyVISA/SCPI, synthesize digital filters and Bode plots in NumPy/SciPy, and version-control firmware and KiCad boards with Git.",
      "tip": "Keep binary build folders (`.pio`, `build/`, KiCad backup folders) out of Git with a clean `.gitignore` so schematic and code diffs stay readable.",
      "tags": [
        "Python",
        "NumPy",
        "SciPy",
        "MATLAB",
        "PyVISA",
        "Git"
      ],
      "concepts": [
        "Vectorized NumPy arrays and SciPy `signal` / `control` filter synthesis",
        "Plotting Bode, pole-zero, and captured oscilloscope CSV waveforms in Matplotlib",
        "Automating instruments (scopes, PSUs, VNAs) over USB/LAN using SCPI + PyVISA",
        "Git branching, hardware diffs, and reproducible PlatformIO/CMake builds"
      ],
      "formulas": [
        {
          "title": "Essential SciPy Analysis Calls",
          "latex": "\\texttt{scipy.signal.freqz(b, a)} \\; (\\text{Digital Bode}) \\qquad | \\qquad \\texttt{scipy.signal.bode((num, den))} \\; (\\text{Analog Bode})",
          "note": "Use numpy.fft.rfft() for real-valued sensor/scope time series."
        }
      ],
      "videos": [
        {
          "title": "Space Engineering Podcast 1 | Brian Douglas, Spacecraft Engineering, ADCS, Controls Systems",
          "creator": "Alfonso Gonzalez - Astrodynamics & SE Podcast",
          "channelUrl": "https://www.youtube.com/@alfonsogonzalez-astrodynam2207",
          "url": "https://www.youtube.com/watch?v=wkQww6pHFrI"
        },
        {
          "title": "Solar Charge Controllers Explained: PWM vs MPPT (Engineering Breakdown)",
          "creator": "Modern-Day Edison",
          "channelUrl": "https://www.youtube.com/@TheModernDayEdison",
          "url": "https://www.youtube.com/watch?v=WO3qqpThkxs"
        }
      ],
      "resources": [
        {
          "title": "SciPy Signal Processing Documentation",
          "source": "docs.scipy.org",
          "url": "https://docs.scipy.org/doc/scipy/reference/signal.html"
        }
      ]
    },
    {
      "id": "lab-09",
      "code": "LAB-09",
      "title": "Tolerance Analysis, Six Sigma & Reliability (MTBF)",
      "level": "Intermediate",
      "summary": "Ensure hardware designs survive manufacturing tolerances and real-world thermal/electrical stress using RSS statistical budgets, $C_{pk}$, and Arrhenius derating.",
      "tip": "Worst-Case Analysis (WCA) sums absolute tolerances linearly, whereas Root-Sum-of-Squares (RSS) models independent Gaussian variations—use WCA for safety-critical limits and RSS for high-volume yield.",
      "tags": [
        "tolerance",
        "RSS",
        "Six Sigma",
        "Cpk",
        "MTBF",
        "reliability"
      ],
      "concepts": [
        "Worst-Case Analysis (WCA) vs. Root-Sum-of-Squares (RSS) and Monte Carlo",
        "Process capability indices $C_p$ and $C_{pk}$ ($C_{pk} \\ge 1.33$ target)",
        "Bathtub failure curve, MTBF, and FIT (Failures In Time per $10^9$ hours)",
        "Arrhenius temperature acceleration factor ($10\\,^\\circ\\text{C}$ rule for electrolytic capacitors)"
      ],
      "formulas": [
        {
          "title": "Process Capability (Cpk) & RSS Tolerance",
          "latex": "C_{pk} = \\min\\!\\left(\\frac{\\text{USL} - \\mu}{3\\sigma},\\; \\frac{\\mu - \\text{LSL}}{3\\sigma}\\right), \\qquad \\sigma_{\\text{total}} = \\sqrt{\\sum_i \\left(\\frac{\\partial f}{\\partial x_i}\\sigma_i\\right)^2}",
          "note": "A centered Six Sigma process achieves C_pk = 2.0 (3.4 defects per million)."
        }
      ],
      "videos": [
        {
          "title": "Process Capability Explained Simply (Six Sigma Cp & Cpk Tutorial)",
          "creator": "PM Expert",
          "channelUrl": "https://www.youtube.com/@pankajsh10",
          "url": "https://www.youtube.com/watch?v=8EILocIeb1M"
        },
        {
          "title": "Introduction to Process Capability (Lean Six Sigma)",
          "creator": "Cody Baldwin",
          "channelUrl": "https://www.youtube.com/@codymbaldwin",
          "url": "https://www.youtube.com/watch?v=P_vsOIV6IRA"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.041 — Applied Statistics & Reliability",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/"
        }
      ]
    },
    {
      "id": "lab-10",
      "code": "LAB-10",
      "title": "Datasheets, Schematics & Engineering Design Reviews",
      "level": "Foundation",
      "summary": "Read 100-page semiconductor datasheets critically—spotting marketing traps on page 1 vs. real electrical/thermal limits inside the tables—and run structured PDR/CDR reviews.",
      "tip": "Never design around page-1 marketing bullet points! Always verify **Absolute Maximum Ratings**, **Recommended Operating Conditions**, test conditions on typical curves, and the **Layout Guidelines** section at the back.",
      "tags": [
        "datasheets",
        "design review",
        "PDR",
        "CDR",
        "errata",
        "absolute max"
      ],
      "concepts": [
        "Decoding datasheet sections: Abs Max vs. Recommended, EC tables, Typical Curves, Errata",
        "Spotting hidden conditions (e.g., $R_{\\text{DS(on)}}$ at $25\\,^\\circ\\text{C}$ vs. $125\\,^\\circ\\text{C}$, pulse vs. DC)",
        "Checking Silicon Errata sheets before committing an MCU/FPGA to a PCB",
        "Running structured Preliminary (PDR) and Critical (CDR) Design Reviews"
      ],
      "formulas": [
        {
          "title": "Silicon Errata Check Rule",
          "latex": "\\text{Before Schematic Freeze: } \\text{Datasheet} + \\text{Silicon Errata} + \\text{Reference Manual}",
          "note": "Errata documents reveal hardware peripheral bugs (e.g., broken I2C flags or ADC offsets) that aren't in the main datasheet."
        }
      ],
      "videos": [
        {
          "title": "How To Read A Datasheet - Phil's Lab #123",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=1EXXqWweTkI"
        },
        {
          "title": "EEVblog #2 - Burden Voltage, HP Multimeter review",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=u2yRR4G3yTA"
        }
      ],
      "resources": [
        {
          "title": "Texas Instruments — Reading & Understanding Datasheets",
          "source": "TI Technical Literature",
          "url": "https://www.ti.com/lit/"
        }
      ]
    }
  ]
}
);
