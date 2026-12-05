window.ECE_REPOSITORIES = window.ECE_REPOSITORIES || [];

window.ECE_REPOSITORIES.push(
{
  "id": "analog",
  "code": "ANA",
  "name": "Analog Circuits & Microelectronics",
  "color": "#e11d48",
  "description": "Network theorems, diodes, op-amp topologies & non-idealities, BJTs, MOSFETs, differential pairs, Bode stability, active filters, and data converters.",
  "units": [
    {
      "id": "ana-01",
      "code": "ANA-01",
      "title": "Nodal/Mesh Analysis, Thevenin & Norton Equivalents",
      "level": "Foundation",
      "summary": "Reduce complex linear networks to clean source-impedance equivalents and solve circuits systematically using KCL, KVL, superposition, and nodal equations.",
      "tip": "When finding Thevenin resistance ($R_{\\text{th}}$) of a circuit containing dependent sources, NEVER just zero the independent sources and combine resistors—apply a $1\\text{ V}$ or $1\\text{ A}$ test source at the port.",
      "tags": [
        "KCL",
        "KVL",
        "Thevenin",
        "Norton",
        "nodal analysis",
        "superposition"
      ],
      "concepts": [
        "KCL node equations and supernodes across floating voltage sources",
        "Mesh current analysis and supermeshes around current sources",
        "Finding $V_{\\text{th}}$ (open-circuit) and $R_{\\text{th}}$ (independent source zeroing or test source)",
        "Source transformation and Maximum Power Transfer ($R_L = R_{\\text{th}}$)"
      ],
      "formulas": [
        {
          "title": "Thevenin & Norton Port Equivalence",
          "latex": "V_{\\text{th}} = V_{\\text{oc}}, \\qquad I_N = I_{\\text{sc}}, \\qquad R_{\\text{th}} = \\frac{V_{\\text{oc}}}{I_{\\text{sc}}}",
          "note": "Any linear two-terminal network behaves identically to a single voltage source in series with R_th."
        },
        {
          "title": "Maximum Power Transfer (DC)",
          "latex": "P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} \\qquad (\\text{when } R_L = R_{\\text{th}})",
          "note": "At maximum power transfer, efficiency is 50%—power utilities run R_L >> R_th for high efficiency."
        }
      ],
      "videos": [
        {
          "title": "Electrical Engineering: Ch 4: Circuit Theorems (15 of 35) Thevenin's Theorem Defined",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=Mv7WETB8KG0"
        },
        {
          "title": "Electrical Engineering: Ch 4: Circuit Theorems (18 of 32) Norton's Theorem",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=CwJGp7M0JEA"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — DC Network Theorems",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/direct-current/"
        },
        {
          "title": "MIT OCW 6.002 — Circuits and Electronics",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
        }
      ]
    },
    {
      "id": "ana-02",
      "code": "ANA-02",
      "title": "Diodes, Rectifiers, Zeners & ESD Clamping",
      "level": "Foundation",
      "summary": "Analyze nonlinear PN junction diodes, bridge rectifiers with smoothing capacitors, Zener references, low-drop Schottky diodes, and TVS/ESD clamps.",
      "tip": "Watch Schottky diode reverse leakage current at elevated PCB temperatures—a Schottky diode rated for $100\\,\\mu\\text{A}$ at $25\\,^\\circ\\text{C}$ can leak tens of milliamps at $100\\,^\\circ\\text{C}$.",
      "tags": [
        "diode",
        "rectifier",
        "Zener",
        "Schottky",
        "TVS",
        "Shockley"
      ],
      "concepts": [
        "Shockley exponential $I$–$V$ equation and piecewise linear drops ($\\approx 0.7\\text{ V}$ Si, $\\approx 0.3\\text{ V}$ Schottky)",
        "Half-wave, full-wave bridge rectifiers, and smoothing capacitor ripple sizing",
        "Zener breakdown voltage regulation and series current-limiting resistor sizing",
        "Flyback diodes across inductive coils and bidirectional TVS/ESD clamps"
      ],
      "formulas": [
        {
          "title": "Shockley Diode Equation",
          "latex": "I_D = I_S\\left(e^{\\frac{V_D}{n V_T}} - 1\\right), \\qquad V_T = \\frac{kT}{q} \\approx 25.85\\;\\text{mV} \\; (300\\;\\text{K})",
          "note": "Ideality factor n is typically between 1 and 2."
        },
        {
          "title": "Full-Wave Bridge Rectifier Ripple",
          "latex": "V_{\\text{ripple,pp}} \\approx \\frac{I_{\\text{load}}}{2\\,f_{\\text{line}}\\,C}",
          "note": "Peak diode surge current during charging pulses is much higher than average DC load current."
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
          "title": "#167: How a Diode Ring Mixer works | Mixer operation theory and measurement",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=junuEwmQVQ8"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Diodes & Rectifiers",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/semiconductors/chpt-3/introduction-to-diodes-and-rectifiers/"
        }
      ]
    },
    {
      "id": "ana-03",
      "code": "ANA-03",
      "title": "Op-Amp Topologies: Inverting, Diff, INA & TIA",
      "level": "Foundation",
      "summary": "Design precision analog signal-conditioning stages using negative feedback: gain stages, differential & instrumentation amps, and photodiode transimpedance amplifiers.",
      "tip": "Never connect a single-supply op-amp's non-inverting input to a floating AC source without a DC bias path to $V_{\\text{ref}}$—input bias current will saturate the stage against a rail.",
      "tags": [
        "op-amp",
        "inverting",
        "differential",
        "instrumentation amp",
        "TIA"
      ],
      "concepts": [
        "Virtual short ($V_+ \\approx V_-$) and zero input current golden rules under negative feedback",
        "Inverting, non-inverting, unity-gain buffer, summing, and difference amplifiers",
        "Three-op-amp Instrumentation Amplifier (high $Z_{\\text{in}}$ and high CMRR)",
        "Transimpedance Amplifier (TIA) converting photodiode/sensor current to voltage",
        "Integrators, differentiators, and precision active rectifiers"
      ],
      "formulas": [
        {
          "title": "Inverting & Non-Inverting Voltage Gain",
          "latex": "A_{v,\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}}, \\qquad A_{v,\\text{non-inv}} = 1 + \\frac{R_f}{R_g}",
          "note": "Notice the non-inverting input impedance is ultra-high, while inverting input impedance equals R_in."
        },
        {
          "title": "Transimpedance Amplifier (TIA) Output",
          "latex": "V_{\\text{out}} = -I_{\\text{in}}\\,R_f",
          "note": "Add a small feedback capacitor C_f in parallel with R_f to stabilize against photodiode junction capacitance."
        }
      ],
      "videos": [
        {
          "title": "130N. MOS Differential-to-Single-Ended Conversion. Gain Enhancement",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=oNwSJNugZfM"
        },
        {
          "title": "127N. (Pt. 1) Differential Amplifiers: MOS, BJT, and ATD",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=BG_Ny9Prx5s"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Operational Amplifiers",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/semiconductors/chpt-8/introduction-operational-amplifiers/"
        },
        {
          "title": "Texas Instruments — Op Amps for Everyone",
          "source": "TI Literature",
          "url": "https://www.ti.com/lit/"
        }
      ]
    },
    {
      "id": "ana-04",
      "code": "ANA-04",
      "title": "Op-Amp Non-Idealities: GBW, Slew Rate, Offset & Noise",
      "level": "Intermediate",
      "summary": "Prevent real-world analog failures caused by Gain-Bandwidth Product (GBW), slew-rate distortion, input offset voltage ($V_{\\text{os}}$), bias current, and noise.",
      "tip": "Bandwidth depends on **Noise Gain** ($1 + R_f / R_g$), NOT signal gain! A unity-gain inverter ($A_v = -1$) has Noise Gain $= 2$, so it only gets half the op-amp's GBW.",
      "tags": [
        "GBW",
        "slew rate",
        "Vos",
        "CMRR",
        "PSRR",
        "noise"
      ],
      "concepts": [
        "Gain-Bandwidth Product (GBW) vs. closed-loop $-3\\text{ dB}$ bandwidth",
        "Slew Rate ($\\text{V}/\\mu\\text{s}$) and full-power large-signal bandwidth limits",
        "Input Offset Voltage ($V_{\\text{os}}$) and Input Bias Current ($I_b$) error budgets",
        "Rail-to-rail input crossover distortion and output swing limits under load",
        "CMRR, PSRR, broadband thermal noise ($e_n$), and $1/f$ flicker corner"
      ],
      "formulas": [
        {
          "title": "Closed-Loop Bandwidth & Full-Power Slew Limit",
          "latex": "f_{-3\\text{dB}} = \\frac{\\text{GBW}}{1 + R_f / R_g}, \\qquad f_{\\max,\\text{FPBW}} = \\frac{\\text{Slew Rate}}{2\\pi V_{\\text{peak}}}",
          "note": "A fast small-signal op-amp will still distort large sine waves into triangles if Slew Rate is exceeded."
        }
      ],
      "videos": [
        {
          "title": "167. Noise: Noise in simple amplifiers, Input Referred voltage and Current Noise",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=SrZPZOHBmkM"
        },
        {
          "title": "137N. MOS Op-Amp Design Examples",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=OFOgNsqet8Y"
        }
      ],
      "resources": [
        {
          "title": "Analog Devices — Op-Amp Tutorials (MT-032 to MT-060)",
          "source": "Analog Devices",
          "url": "https://www.analog.com/en/resources/design-notes/tutorials/mt-010.html"
        }
      ]
    },
    {
      "id": "ana-05",
      "code": "ANA-05",
      "title": "BJT Physics, Biasing & Small-Signal Amplifiers",
      "level": "Intermediate",
      "summary": "Analyze NPN and PNP bipolar transistors across cutoff, forward-active, and saturation; master hybrid-$\\pi$ small-signal models and CE, CC, and CB stages.",
      "tip": "A BJT's transconductance depends ONLY on collector current: $g_m \\approx I_C / 25.85\\text{ mV}$, meaning $1\\text{ mA}$ of collector current gives roughly $39\\text{ mA/V}$ regardless of transistor size.",
      "tags": [
        "BJT",
        "NPN",
        "PNP",
        "hybrid-pi",
        "common emitter",
        "emitter follower"
      ],
      "concepts": [
        "Cutoff, Forward-Active ($I_C = \\beta I_B$), and Saturation ($V_{CE(\\text{sat})} \\approx 0.2\\text{ V}$)",
        "Voltage-divider biasing with emitter degeneration for $\\beta$-insensitivity",
        "Hybrid-$\\pi$ small-signal model ($g_m, r_\\pi, r_o$)",
        "Common-Emitter (voltage gain), Emitter Follower (low-$Z_{\\text{out}}$ buffer), and Common-Base (wideband)"
      ],
      "formulas": [
        {
          "title": "BJT Hybrid-π Small-Signal Parameters",
          "latex": "g_m = \\frac{I_C}{V_T}, \\qquad r_\\pi = \\frac{\\beta}{g_m}, \\qquad r_o = \\frac{V_A}{I_C}",
          "note": "Where V_A is the Early voltage (typically 50 V – 150 V)."
        },
        {
          "title": "Degenerated Common-Emitter Gain",
          "latex": "A_v \\approx -\\frac{R_C \\parallel R_L}{\\frac{1}{g_m} + R_E}",
          "note": "Adding R_E stabilizes gain against temperature and β variation."
        }
      ],
      "videos": [
        {
          "title": "127N. (Pt. 1) Differential Amplifiers: MOS, BJT, and ATD",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=BG_Ny9Prx5s"
        },
        {
          "title": "123N. (Pt. 1) MOS amplifier stages: Source degeneration, input and output impedances",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=Nebz-5-8i6I"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.012 — Microelectronic Devices and Circuits",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/"
        }
      ]
    },
    {
      "id": "ana-06",
      "code": "ANA-06",
      "title": "MOSFET Physics, Switches & Analog Gain Stages",
      "level": "Intermediate",
      "summary": "Design with NMOS and PMOS transistors both as power switches ($R_{\\text{DS(on)}}$, gate charge $Q_g$) and analog amplifiers (Common-Source, Source Follower, Cascode).",
      "tip": "Watch the difference between a MOSFET's $V_{\\text{GS(th)}}$ (threshold where it barely begins to conduct $\\sim 250\\,\\mu\\text{A}$) and the $V_{\\text{GS}}$ specified for rated $R_{\\text{DS(on)}}$ (usually $4.5\\text{ V}$ or $10\\text{ V}$).",
      "tags": [
        "MOSFET",
        "NMOS",
        "PMOS",
        "Rds_on",
        "common source",
        "cascode",
        "gate drive"
      ],
      "concepts": [
        "Triode (ohmic switch) vs. Saturation (constant-current amplifier) vs. Subthreshold regions",
        "Square-law equations, overdrive voltage $V_{\\text{ov}} = V_{GS} - V_{\\text{th}}$, and channel-length modulation",
        "Common-Source, Source Follower, Common-Gate, and Telescopic Cascode stages",
        "Power MOSFET switching: gate charge $Q_g$, Miller plateau, and high-side bootstrap drivers"
      ],
      "formulas": [
        {
          "title": "MOSFET Saturation Current & Transconductance",
          "latex": "I_D = \\frac{1}{2}\\mu_n C_{\\text{ox}}\\frac{W}{L}(V_{GS} - V_{\\text{th}})^2(1 + \\lambda V_{DS}), \\qquad g_m = \\frac{2 I_D}{V_{\\text{ov}}}",
          "note": "Notice that for a fixed current I_D, smaller V_ov (wider W/L) yields higher transconductance efficiency g_m/I_D."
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
          "title": "123N. (Pt. 1) MOS amplifier stages: Source degeneration, input and output impedances",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=Nebz-5-8i6I"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Field-Effect Transistors",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/semiconductors/chpt-5/insulated-gate-field-effect-transistors-mosfet/"
        }
      ]
    },
    {
      "id": "ana-07",
      "code": "ANA-07",
      "title": "Differential Pairs, Current Mirrors & IC Building Blocks",
      "level": "Advanced",
      "summary": "Understand the core circuits inside every op-amp and RFIC: current mirrors, differential pair half-circuits, active loads, and two-stage op-amps.",
      "tip": "Never use minimum-length ($L_{\\min}$) transistors for analog current mirrors—longer channels suppress channel-length modulation ($\\lambda \\propto 1/L$) and drastically improve current matching.",
      "tags": [
        "differential pair",
        "current mirror",
        "CMRR",
        "bandgap",
        "IC design"
      ],
      "concepts": [
        "Simple, cascode, and Widlar current mirrors and output resistance $R_{\\text{out}}$",
        "Differential pair large-signal current steering and small-signal half-circuit analysis",
        "Differential-mode gain ($A_{\\text{dm}}$), common-mode rejection ($\\text{CMRR}$), and tail impedance",
        "Active current-mirror loads and two-stage Miller-compensated op-amp topology"
      ],
      "formulas": [
        {
          "title": "Active-Load Differential Gain & CMRR",
          "latex": "A_{\\text{dm}} = g_{m1}\\left(r_{o2} \\parallel r_{o4}\\right), \\qquad \\text{CMRR}_{\\text{dB}} = 20\\log_{10}\\left|\\frac{A_{\\text{dm}}}{A_{\\text{cm}}}\\right|",
          "note": "High tail current-source impedance pushes common-mode gain A_cm near zero."
        }
      ],
      "videos": [
        {
          "title": "167. Noise: Noise in simple amplifiers, Input Referred voltage and Current Noise",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=SrZPZOHBmkM"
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
          "title": "MIT OCW 6.012 — Microelectronic Circuits",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/"
        }
      ]
    },
    {
      "id": "ana-08",
      "code": "ANA-08",
      "title": "Frequency Response, Bode Plots & Feedback Stability",
      "level": "Advanced",
      "summary": "Estimate amplifier bandwidth via open-circuit time constants and the Miller effect, and stabilize op-amp loops driving capacitive loads.",
      "tip": "Driving a coaxial cable or large capacitive load directly from an op-amp output adds an extra pole that eats Phase Margin—insert a small $10\\text{–}50\\,\\Omega$ isolation resistor $R_{\\text{iso}}$ inside or outside the loop.",
      "tags": [
        "Bode plot",
        "Miller effect",
        "phase margin",
        "feedback",
        "compensation"
      ],
      "concepts": [
        "Asymptotic Bode magnitude ($-20\\text{ dB/dec}$ per pole) and phase ($-45^\\circ/\\text{dec}$) plots",
        "Miller capacitance multiplication ($C_{\\text{in}} = C_f(1 - A_v)$) across $C_{gd}$ / $C_\\mu$",
        "Open-Circuit Time Constants (OCTC) for dominant-pole bandwidth estimation",
        "Loop gain $T(s) = A\\beta$, Phase Margin, ringing, and capacitive-load compensation"
      ],
      "formulas": [
        {
          "title": "Miller Input Capacitance & OCTC Bandwidth Estimate",
          "latex": "C_{\\text{in,Miller}} = C_f(1 - A_v), \\qquad \\omega_{p1} \\approx \\frac{1}{\\sum_{i} R_{i0}\\,C_i}",
          "note": "R_i0 is the resistance seen by capacitor C_i with all other capacitors open-circuited."
        }
      ],
      "videos": [
        {
          "title": "Bode Plots by Hand: Complex Poles or Zeros",
          "creator": "Brian Douglas",
          "channelUrl": "https://www.youtube.com/@BrianBDouglas",
          "url": "https://www.youtube.com/watch?v=4d4WJdU61Js"
        },
        {
          "title": "Bode Plots by Hand: Real Constants",
          "creator": "Brian Douglas",
          "channelUrl": "https://www.youtube.com/@BrianBDouglas",
          "url": "https://www.youtube.com/watch?v=CSAp9ooQRT0"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Tutorials — Bode Plots & Frequency Response",
          "source": "Electronics-Tutorials",
          "url": "https://www.electronics-tutorials.ws/filter/filter_1.html"
        }
      ]
    },
    {
      "id": "ana-09",
      "code": "ANA-09",
      "title": "Active Filters, Oscillators & LDO Regulators",
      "level": "Intermediate",
      "summary": "Synthesize Sallen-Key and Multiple-Feedback Butterworth/Bessel filters, Wien-bridge/Colpitts/555 oscillators, and clean low-noise LDO supplies.",
      "tip": "Watch capacitor ESR requirements on older LDOs (like LM1117): using ultra-low-ESR ceramic caps on an LDO designed for tantalum output caps can make the regulator oscillate.",
      "tags": [
        "Sallen-Key",
        "active filter",
        "Butterworth",
        "oscillator",
        "LDO"
      ],
      "concepts": [
        "Butterworth (maximally flat), Chebyshev (steepest roll-off), and Bessel (linear phase) responses",
        "Sallen-Key vs. Multiple-Feedback (MFB) second-order filter topologies",
        "Relaxation (Schmitt trigger, 555) vs. Resonant (Wien, Colpitts, Quartz crystal) oscillators",
        "LDO dropout voltage, PSRR vs. frequency, and output capacitor ESR zero stability"
      ],
      "formulas": [
        {
          "title": "Standard Second-Order Low-Pass Filter",
          "latex": "H(s) = \\frac{K\\,\\omega_0^2}{s^2 + \\frac{\\omega_0}{Q}s + \\omega_0^2}, \\qquad Q_{\\text{Butterworth, 2nd}} = \\frac{1}{\\sqrt{2}} \\approx 0.7071",
          "note": "Higher Q values produce peaking near the cutoff frequency ω_0."
        }
      ],
      "videos": [
        {
          "title": "185N. Phase noise in oscillators (introduction)",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=wByzymJ0Ppc"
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
          "title": "Texas Instruments — Active Filter Design Techniques",
          "source": "TI Literature",
          "url": "https://www.ti.com/lit/"
        }
      ]
    },
    {
      "id": "ana-10",
      "code": "ANA-10",
      "title": "Bandgap References & Data Converter Circuits (ADC/DAC)",
      "level": "Advanced",
      "summary": "Build temperature-independent voltage references ($\\approx 1.22\\text{ V}$) and understand switched-capacitor SAR, Sigma-Delta noise shaping, and R-2R DACs.",
      "tip": "A Bandgap Reference achieves zero temperature drift by summing a CTAT base-emitter voltage ($V_{BE}$, $-2\\text{ mV}/^\\circ\\text{C}$) with a scaled PTAT thermal voltage ($\\Delta V_{BE} \\propto V_T$).",
      "tags": [
        "bandgap",
        "PTAT",
        "CTAT",
        "R-2R",
        "sigma-delta",
        "SAR ADC"
      ],
      "concepts": [
        "PTAT ($\\Delta V_{BE} = V_T \\ln N$) + CTAT ($V_{BE}$) summation for $1.22\\text{ V}$ Bandgap References",
        "Binary-weighted vs. R-2R ladder vs. current-steering DACs",
        "Charge-redistribution switched-capacitor SAR ADCs",
        "Oversampling + 1st/2nd-order Sigma-Delta ($SigmaDelta$) quantization noise shaping"
      ],
      "formulas": [
        {
          "title": "Brokaw Bandgap Reference Voltage",
          "latex": "V_{\\text{BG}} = V_{BE} + K\\,V_T\\ln(N) \\approx 1.22\\;\\text{V}, \\qquad \\frac{\\partial V_{\\text{BG}}}{\\partial T} \\approx 0",
          "note": "Matches silicon's extrapolated 0 K bandgap energy (~1.2 eV)."
        }
      ],
      "videos": [
        {
          "title": "167. Noise: Noise in simple amplifiers, Input Referred voltage and Current Noise",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=SrZPZOHBmkM"
        },
        {
          "title": "DIY Buck Converter || How to step down DC voltage efficiently",
          "creator": "GreatScott!",
          "channelUrl": "https://www.youtube.com/@greatscottlab",
          "url": "https://www.youtube.com/watch?v=m8rK9gU30v4"
        }
      ],
      "resources": [
        {
          "title": "Analog Devices — Data Conversion Handbook & Tutorials",
          "source": "Analog Devices",
          "url": "https://www.analog.com/en/resources/design-notes/tutorials/mt-010.html"
        }
      ]
    }
  ]
},
{
  "id": "pcb",
  "code": "PCB",
  "name": "PCB Design, Signal & Power Integrity",
  "color": "#7c3aed",
  "description": "Schematics, multi-layer stackups, controlled impedance, return paths, differential pairs, PDN decoupling, EMI/EMC, RF layout, thermal design, and DFM.",
  "units": [
    {
      "id": "pcb-01",
      "code": "PCB-01",
      "title": "Schematic Capture, Hierarchy & Design Reviews",
      "level": "Foundation",
      "summary": "Create readable, error-free schematics with clear signal flow, hierarchical blocks, Electrical Rule Checks (ERC), component derating, and clean BOMs.",
      "tip": "Always derate MLCC ceramic capacitors for **DC bias**: a tiny 0402 $10\\,\\mu\\text{F}$ $6.3\\text{ V}$ X5R cap can lose over $60\\%$ of its capacitance when biased at $3.3\\text{ V}$.",
      "tags": [
        "schematic",
        "KiCad",
        "Altium",
        "ERC",
        "BOM",
        "derating"
      ],
      "concepts": [
        "Left-to-right signal flow and top-to-bottom power-rail organization",
        "Hierarchical sheets, bus labels, and no-connect / power-flag ERC conventions",
        "Component voltage, current, and MLCC DC-bias derating rules",
        "Clean MPN / DigiKey / LCSC BOM generation"
      ],
      "formulas": [
        {
          "title": "Standard Capacitor Voltage Derating",
          "latex": "V_{\\text{rated}} \\ge 2\\,V_{\\text{rail,max}}",
          "note": "Use larger package sizes or C0G/NP0 ceramics for timing, filtering, and precision analog paths."
        }
      ],
      "videos": [
        {
          "title": "KiCad 9 Hardware Design Tutorial (TI MSPM0) (1/2 Schematic) - Phil's Lab #165",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=O-zNn5k5Bn4"
        },
        {
          "title": "KiCad 6 STM32 PCB Design Full Tutorial - Phil's Lab #65",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=aVUqaB0IMh4"
        }
      ],
      "resources": [
        {
          "title": "KiCad Official Documentation",
          "source": "docs.kicad.org",
          "url": "https://docs.kicad.org"
        }
      ]
    },
    {
      "id": "pcb-02",
      "code": "PCB-02",
      "title": "PCB Stackups, Copper Weight & Controlled Impedance",
      "level": "Intermediate",
      "summary": "Choose 2-layer vs. 4-layer vs. 6+ layer stackups and calculate $50\\,\\Omega$ microstrip and $90/100\\,\\Omega$ differential pair trace widths.",
      "tip": "On 4-layer boards, **Signal+Power / GND / GND / Signal+Power** beats the classic Signal / GND / PWR / Signal stackup for EMI because every signal layer sits directly adjacent to a solid Ground plane.",
      "tags": [
        "stackup",
        "4-layer",
        "impedance",
        "microstrip",
        "stripline",
        "FR4"
      ],
      "concepts": [
        "Comparing 4-layer stackups (Sig/GND/GND/Sig vs. Sig/GND/PWR/Sig)",
        "Prepreg vs. Core dielectric thickness and FR-4 dielectric constant ($\\varepsilon_r \\approx 4.2\\text{–}4.6$)",
        "Microstrip (outer layers) vs. Stripline (inner layers) impedance geometry",
        "Trace ampacity and copper weight ($1\\text{ oz} = 35\\,\\mu\\text{m}$, $2\\text{ oz} = 70\\,\\mu\\text{m}$)"
      ],
      "formulas": [
        {
          "title": "Standard Controlled-Impedance Targets",
          "latex": "Z_{0,\\text{SE}} = 50\\;\\Omega, \\qquad Z_{\\text{diff,USB}} = 90\\;\\Omega, \\qquad Z_{\\text{diff,Eth/PCIe}} = 100\\;\\Omega",
          "note": "Always get the exact prepreg thickness and ε_r from your chosen PCB fab house before finalizing trace widths."
        }
      ],
      "videos": [
        {
          "title": "PCB Controlled Impedance - Phil's Lab #171",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=aNYmOIMt7CY"
        },
        {
          "title": "How to Decide on Your PCB Layer Ordering, Pouring and Stackup (with Rick Hartley)",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=52fxuRGifLU"
        }
      ],
      "resources": [
        {
          "title": "Saturn PCB Design Toolkit (Free IPC-2152 Calculator)",
          "source": "Saturn PCB",
          "url": "https://saturnpcb.com/saturn-pcb-toolkit/"
        }
      ]
    },
    {
      "id": "pcb-03",
      "code": "PCB-03",
      "title": "Return Currents, Ground Planes & Crosstalk",
      "level": "Intermediate",
      "summary": "Understand why high-frequency return current hugs directly beneath the signal trace—never cross ground-plane splits or starve layer-change vias of adjacent ground stitching vias.",
      "tip": "Whenever a high-speed signal changes layers between two different ground planes, drop a **GND stitching via right beside the signal via** so return current doesn't detour across the entire board.",
      "tags": [
        "return path",
        "ground plane",
        "crosstalk",
        "3W rule",
        "reference plane"
      ],
      "concepts": [
        "DC return (least resistance) vs. AC/high-speed return (least loop inductance)",
        "Why crossing a ground-plane split creates huge loop inductance and EMI",
        "Layer-transition return vias (GND stitching vias next to signal vias)",
        "3W / 3H trace spacing rules to suppress NEXT and FEXT crosstalk"
      ],
      "formulas": [
        {
          "title": "3W Crosstalk Suppression Rule",
          "latex": "S_{\\text{center-to-center}} \\ge 3\\,W_{\\text{trace}}",
          "note": "Keep aggressive switching clocks and switch nodes separated from sensitive analog/ADC traces by at least 3W."
        }
      ],
      "videos": [
        {
          "title": "What Every PCB Designer Should Know - Return Current Path (with Eric Bogatin)",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=icRzEZF3eZo"
        },
        {
          "title": "PCB Stackup Explained | 2, 4 and 6 Layer PCB Design, Vias and Return Paths",
          "creator": "EdgeVion",
          "channelUrl": "https://www.youtube.com/@EdgeVion",
          "url": "https://www.youtube.com/watch?v=Ui8nPAKcdnA"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — High-Speed PCB Grounding",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/technical-articles/"
        }
      ]
    },
    {
      "id": "pcb-04",
      "code": "PCB-04",
      "title": "High-Speed Routing: Differential Pairs & Length Matching",
      "level": "Advanced",
      "summary": "Route USB, Ethernet, HDMI, DDR, and PCIe reliably by matching intra-pair skew, controlling propagation delay, avoiding via stubs, and terminating lines.",
      "tip": "Signal bandwidth depends on **edge rise time ($t_r$)**, NOT clock frequency! Even a slow $1\\text{ MHz}$ SPI clock with $1\\text{ ns}$ edges contains harmonics past $350\\text{ MHz}$.",
      "tags": [
        "differential pairs",
        "length matching",
        "skew",
        "USB",
        "DDR",
        "signal integrity"
      ],
      "concepts": [
        "Knee frequency $f_{\\text{knee}} \\approx 0.5 / t_r$ from digital rise time",
        "Critical trace length before series/parallel termination is required",
        "Intra-pair (P vs. N) skew matching vs. inter-pair bus delay matching",
        "Avoiding via stubs (backdrilling) and symmetric serpentine meanders"
      ],
      "formulas": [
        {
          "title": "Signal Knee Bandwidth & FR-4 Propagation Delay",
          "latex": "f_{\\text{knee}} \\approx \\frac{0.5}{t_{\\text{rise}}}, \\qquad t_{pd,\\text{FR4}} \\approx 65\\;\\text{ps/cm} \\; (\\sim 165\\;\\text{ps/in})",
          "note": "100 ps of intra-pair skew corresponds to roughly 1.5 cm of trace length mismatch on FR-4."
        }
      ],
      "videos": [
        {
          "title": "(Sponsored) Practical RF Hardware and PCB Design Tips - Phil's Lab #19",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=_Hfzq1QES-Q"
        },
        {
          "title": "PCB Controlled Impedance - Phil's Lab #171",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=aNYmOIMt7CY"
        }
      ],
      "resources": [
        {
          "title": "Texas Instruments — High-Speed Layout Guidelines",
          "source": "TI Literature",
          "url": "https://www.ti.com/lit/"
        }
      ]
    },
    {
      "id": "pcb-05",
      "code": "PCB-05",
      "title": "Power Integrity (PDN), Decoupling & Switching Loops",
      "level": "Intermediate",
      "summary": "Minimize switching-node hot loops in buck/boost converters, place decoupling capacitors for lowest via inductance, and flatten PDN impedance.",
      "tip": "Two vias in parallel on a decoupling cap pad cut via inductance in half—and placing the cap pad directly onto the IC power/ground vias matters far more than nominal capacitance at $>50\\text{ MHz}$.",
      "tags": [
        "PDN",
        "power integrity",
        "decoupling",
        "hot loop",
        "buck layout",
        "ESL"
      ],
      "concepts": [
        "Target PDN impedance $Z_{\\text{target}} = \\Delta V_{\\max} / \\Delta I_{\\max}$",
        "Why ESL and mounting loop inductance dominate capacitor impedance above self-resonance",
        "Inter-plane capacitance of closely spaced Power/GND pairs above $100\\text{ MHz}$",
        "Minimizing the high-$di/dt$ input capacitor + switch hot loop in DC-DC converters"
      ],
      "formulas": [
        {
          "title": "PDN Target Impedance & Capacitor SRF",
          "latex": "Z_{\\text{target}} = \\frac{\\Delta V_{\\max}}{\\Delta I_{\\max}}, \\qquad f_{\\text{SRF}} = \\frac{1}{2\\pi\\sqrt{L_{\\text{ESL}}\\,C}}",
          "note": "Above f_SRF, a capacitor behaves inductively."
        }
      ],
      "videos": [
        {
          "title": "PCB Layout & Decoupling - Explained why it's so complicated (Part 1)",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=5Ca0Eah7eKI"
        },
        {
          "title": "What is The Best VIA Placement for Decoupling Capacitors?",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=XumNc480qYo"
        }
      ],
      "resources": [
        {
          "title": "Analog Devices — Power Integrity & Decoupling App Notes",
          "source": "Analog Devices",
          "url": "https://www.analog.com/en/resources/design-notes/tutorials/mt-010.html"
        }
      ]
    },
    {
      "id": "pcb-06",
      "code": "PCB-06",
      "title": "EMI / EMC Pre-Compliance, Shielding & ESD Protection",
      "level": "Advanced",
      "summary": "Pass FCC/CE radiated and conducted emissions on the first spin using common-mode chokes, slew-rate control, stubless ESD routing, and near-field probes.",
      "tip": "Route the protected trace **through** the TVS ESD diode pad directly to the IC—never hang the TVS off a T-stub, or fast nanosecond ESD spikes will bypass the diode via stub inductance.",
      "tags": [
        "EMI",
        "EMC",
        "ESD",
        "common-mode choke",
        "FCC",
        "shielding"
      ],
      "concepts": [
        "Differential-mode vs. Common-mode radiation (attached cables act as efficient antennas!)",
        "Flow-through TVS ESD diode placement right at external connectors",
        "Common-mode chokes, ferrite beads (watch DC saturation!), and $\\pi$-filters",
        "DIY near-field H-probe and E-probe debugging on a spectrum analyzer"
      ],
      "formulas": [
        {
          "title": "Differential Loop Radiated Field Scaling",
          "latex": "E_{\\text{rad}} \\propto f^2 \\cdot I \\cdot A_{\\text{loop}}",
          "note": "Shrinking high-di/dt loop area A and slowing unnecessary edge rates f dramatically cuts emissions."
        }
      ],
      "videos": [
        {
          "title": "Learn To Fix EMC Problem Easily And In Your Lab - Troubleshooting Radiated Emissions | Min Zhang",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=fkNa-FejWsQ"
        },
        {
          "title": "9 Simple Tricks to Improve EMC / EMI on Your Boards - Practical examples (with Min Zhang)",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=Lf51sx6sC0I"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — EMC & EMI Design",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/electronic_components/emc-emi/"
        }
      ]
    },
    {
      "id": "pcb-07",
      "code": "PCB-07",
      "title": "Mixed-Signal & RF PCB Layout Techniques",
      "level": "Advanced",
      "summary": "Partition analog, digital, and RF circuits cleanly over a unified ground plane, and lay out Grounded Coplanar Waveguides (CPWG), via fences, and guard rings.",
      "tip": "Instead of slicing the ground plane into separate AGND and DGND islands, keep **one solid GND plane** and spatially partition analog and digital placement so noisy digital return currents never cross the analog section.",
      "tags": [
        "mixed-signal",
        "RF layout",
        "CPWG",
        "via fence",
        "ADC layout"
      ],
      "concepts": [
        "Component partitioning over a unified ground plane (avoiding slot antennas)",
        "Grounded Coplanar Waveguide (CPWG) and stitching via fences along RF traces",
        "Solder-mask-defined pads and via-in-pad rules for QFN thermal ground paddles",
        "Driven guard rings around picoampere photodiode and high-Z op-amp inputs"
      ],
      "formulas": [
        {
          "title": "RF Via Fence Maximum Spacing",
          "latex": "s_{\\text{via}} \\le \\frac{\\lambda}{20} = \\frac{c}{20\\,f_{\\max}\\sqrt{\\varepsilon_{\\text{eff}}}}",
          "note": "Prevents waveguide/cavity modes along RF coplanar waveguides and board edges."
        }
      ],
      "videos": [
        {
          "title": "(Sponsored) Practical RF Hardware and PCB Design Tips - Phil's Lab #19",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=_Hfzq1QES-Q"
        },
        {
          "title": "PCB Controlled Impedance - Phil's Lab #171",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=aNYmOIMt7CY"
        }
      ],
      "resources": [
        {
          "title": "Microwaves101 — Coplanar Waveguide & RF Layout",
          "source": "Microwaves101",
          "url": "https://www.microwaves101.com"
        }
      ]
    },
    {
      "id": "pcb-08",
      "code": "PCB-08",
      "title": "DFM, DRC, Gerbers, Pick-and-Place & Bring-Up",
      "level": "Foundation",
      "summary": "Transition cleanly from CAD layout to manufactured PCBA: clearance/annular-ring DRC, Gerbers, BOM, CPL assembly files, and smoke-free hardware bring-up.",
      "tip": "Before powering a brand-new PCBA, check every power rail to GND with a multimeter in continuity/ohms mode, then power up with a bench PSU current limit set just slightly above expected quiescent draw.",
      "tags": [
        "DFM",
        "DRC",
        "Gerber",
        "PCBA",
        "bring-up",
        "stencil"
      ],
      "concepts": [
        "Fab capability checks: minimum trace/space, drill size, annular ring, tented vias",
        "Exporting Gerber RS-274X, Excellon drills, BOM, and Pick-and-Place (CPL) files",
        "Adding test points, fiducials, pin-1 polarity silkscreen, and revision labels",
        "Safe step-by-step board bring-up sequence"
      ],
      "formulas": [
        {
          "title": "Safe Bring-Up Sequence",
          "latex": "\\text{Continuity Check} \\to \\text{Current-Limited PSU} \\to \\text{Verify Rails} \\to \\text{Clocks} \\to \\text{SWD/JTAG}",
          "note": "Never plug a brand-new board straight into an un-limited USB port or high-current battery."
        }
      ],
      "videos": [
        {
          "title": "(Sponsored) Practical RF Hardware and PCB Design Tips - Phil's Lab #19",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=_Hfzq1QES-Q"
        },
        {
          "title": "PCB Controlled Impedance - Phil's Lab #171",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=aNYmOIMt7CY"
        }
      ],
      "resources": [
        {
          "title": "EEVblog — PCB Design & DFM Reference",
          "source": "EEVblog",
          "url": "https://www.youtube.com/@EEVblog"
        }
      ]
    },
    {
      "id": "pcb-09",
      "code": "PCB-09",
      "title": "Thermal Management, Copper Pours & Heatsinks",
      "level": "Intermediate",
      "summary": "Keep MOSFETs, LDOs, and SoCs safely below maximum junction temperature ($T_J$) using thermal resistance networks, thermal via arrays, and heatsinks.",
      "tip": "Don't trust datasheet $R_{\\theta JA}$ blindly—that number assumes a specific standard JEDEC test board. Always check $R_{\\theta JC}$ and thermal vias under QFN pads.",
      "tags": [
        "thermal",
        "heatsink",
        "thermal vias",
        "junction temperature",
        "copper pour"
      ],
      "concepts": [
        "Thermal Ohm's Law analogy: Temperature difference ($\\Delta T$), Power ($P_D$), and Thermal Resistance ($R_\\theta$)",
        "Junction-to-Case ($R_{\\theta JC}$) vs. Junction-to-Ambient ($R_{\\theta JA}$)",
        "Thermal via arrays under QFN/DPAK exposed pads (via diameter, solder wicking)",
        "2 oz copper pours, heatsink TIM pads, and airflow derating"
      ],
      "formulas": [
        {
          "title": "Steady-State Junction Temperature",
          "latex": "T_J = T_A + P_D \\cdot R_{\\theta JA} = T_A + P_D\\left(R_{\\theta JC} + R_{\\theta CS} + R_{\\theta SA}\\right)",
          "note": "Keep T_J well below the IC's 125 °C or 150 °C absolute max (target ≤ 85–105 °C for long reliability)."
        }
      ],
      "videos": [
        {
          "title": "How to Decide on Your PCB Layer Ordering, Pouring and Stackup (with Rick Hartley)",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=52fxuRGifLU"
        },
        {
          "title": "Thermal PCB Design Tips - Phil's Lab #93",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=8v-wC5cM_Yk"
        }
      ],
      "resources": [
        {
          "title": "Texas Instruments — Semiconductor & IC Package Thermal Metrics",
          "source": "TI Literature",
          "url": "https://www.ti.com/lit/"
        }
      ]
    },
    {
      "id": "pcb-10",
      "code": "PCB-10",
      "title": "Flex / Rigid-Flex PCBs & Enclosure Integration",
      "level": "Advanced",
      "summary": "Design polyimide flex circuits and 3D rigid-flex assemblies that survive dynamic bending without cracked traces or torn stiffeners.",
      "tip": "On flex regions, NEVER put vias, 90-degree bends, or stacked traces directly on top of one another—stagger traces between top and bottom layers and use teardrops at every pad.",
      "tags": [
        "flex PCB",
        "rigid-flex",
        "polyimide",
        "teardrops",
        "3D STEP",
        "mechanical"
      ],
      "concepts": [
        "Polyimide flex substrate, coverlay, and FR-4/PI stiffeners",
        "Minimum bend radius rules (static $\\ge 10\\times$ thickness, dynamic $\\ge 20\\text{–}40\\times$)",
        "Cross-hatched ground pours in flex zones for flexibility & controlled impedance",
        "Exporting 3D STEP models to verify connector clearance & enclosure fit"
      ],
      "formulas": [
        {
          "title": "Minimum Static & Dynamic Flex Bend Radius",
          "latex": "R_{\\text{static}} \\ge 10\\,t_{\\text{flex}}, \\qquad R_{\\text{dynamic}} \\ge 20\\text{ to }40\\,t_{\\text{flex}}",
          "note": "Always route traces perpendicular to the bend axis with smooth curved arcs."
        }
      ],
      "videos": [
        {
          "title": "How To Design a FLEX PCB | Stackup & Rules | Example in Altium",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=HLYWD0P5TOQ"
        },
        {
          "title": "How to choose PCB stackup?",
          "creator": "Robert Feranec",
          "channelUrl": "https://www.youtube.com/@RobertFeranec",
          "url": "https://www.youtube.com/watch?v=Lqc1jmbSxnE"
        }
      ],
      "resources": [
        {
          "title": "KiCad 3D Viewer & MCAD STEP Export Docs",
          "source": "docs.kicad.org",
          "url": "https://docs.kicad.org"
        }
      ]
    }
  ]
},
{
  "id": "dsp",
  "code": "DSP",
  "name": "Signals, Systems & DSP",
  "color": "#16a34a",
  "description": "LTI systems & convolution, Fourier/Laplace/Z transforms, sampling theorem, FFT, FIR/IIR filters, multirate DSP, wavelets, and array beamforming.",
  "units": [
    {
      "id": "dsp-01",
      "code": "DSP-01",
      "title": "Continuous & Discrete Signals, LTI & Convolution",
      "level": "Foundation",
      "summary": "Classify systems by linearity and time-invariance, and compute the exact response of any LTI system to any input via impulse-response convolution.",
      "tip": "Convolution in time is commutative ($x * h = h * x$)—always flip and slide whichever waveform is simpler.",
      "tags": [
        "LTI",
        "convolution",
        "impulse response",
        "causality",
        "BIBO"
      ],
      "concepts": [
        "Energy vs. power signals, even/odd symmetry, unit impulse and unit step",
        "Testing Linearity, Time-Invariance, Causality, Memorylessness, and BIBO Stability",
        "Analytical and graphical convolution (flip, shift, multiply, integrate/sum)",
        "BIBO stability iff the impulse response is absolutely integrable / summable"
      ],
      "formulas": [
        {
          "title": "Continuous & Discrete Convolution Integrals/Sums",
          "latex": "y(t) = \\int_{-\\infty}^{\\infty} x(\\tau)\\,h(t - \\tau)\\,d\\tau, \\qquad y[n] = \\sum_{k=-\\infty}^{\\infty} x[k]\\,h[n - k]",
          "note": "Knowing h(t) completely characterizes any LTI system."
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
          "title": "But what is a convolution?",
          "creator": "3Blue1Brown",
          "channelUrl": "https://www.youtube.com/@3blue1brown",
          "url": "https://www.youtube.com/watch?v=KuXjwB4LzSA"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW RES.6-007 — Signals and Systems",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/"
        }
      ]
    },
    {
      "id": "dsp-02",
      "code": "DSP-02",
      "title": "Fourier Series & Continuous-Time Fourier Transform",
      "level": "Foundation",
      "summary": "Decompose periodic waveforms into harmonic line spectra and non-periodic signals into continuous frequency spectra—connecting time and frequency via duality and Parseval's theorem.",
      "tip": "Sharp edges or discontinuities in the time domain (like a square wave) require wide high-frequency harmonics decaying slowly as $1/f$; smooth edges decay rapidly.",
      "tags": [
        "Fourier series",
        "Fourier transform",
        "spectrum",
        "Parseval",
        "rect",
        "sinc"
      ],
      "concepts": [
        "Trigonometric and complex exponential Fourier series",
        "CTFT analysis/synthesis integrals and magnitude/phase spectra",
        "Essential transform pairs: $\\delta(t) \\leftrightarrow 1$, $\\text{rect}(t/T) \\leftrightarrow T\\,\\text{sinc}(fT)$",
        "Properties: time-shift phase, modulation, convolution $\\leftrightarrow$ multiplication, Parseval's energy"
      ],
      "formulas": [
        {
          "title": "Continuous-Time Fourier Transform Pair",
          "latex": "X(j\\omega) = \\int_{-\\infty}^{\\infty} x(t)\\,e^{-j\\omega t}\\,dt, \\qquad x(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} X(j\\omega)\\,e^{j\\omega t}\\,d\\omega",
          "note": "Time-domain convolution becomes frequency-domain multiplication: Y(jω) = X(jω)·H(jω)."
        }
      ],
      "videos": [
        {
          "title": "But what is a Fourier series?  From heat flow to drawing with circles | DE4",
          "creator": "3Blue1Brown",
          "channelUrl": "https://www.youtube.com/@3blue1brown",
          "url": "https://www.youtube.com/watch?v=r6sGWTCMz2k"
        },
        {
          "title": "Introduction to Fourier Transform",
          "creator": "Neso Academy",
          "channelUrl": "https://www.youtube.com/@nesoacademy",
          "url": "https://www.youtube.com/watch?v=rCw-FVegWJA"
        }
      ],
      "resources": [
        {
          "title": "The Scientist and Engineer's Guide to DSP",
          "source": "DSPGuide.com",
          "url": "https://www.dspguide.com"
        }
      ]
    },
    {
      "id": "dsp-03",
      "code": "DSP-03",
      "title": "Laplace Transform, ROC & Pole-Zero Plots",
      "level": "Intermediate",
      "summary": "Generalize the Fourier transform to unstable exponentials and initial-condition ODEs using complex $s = \\sigma + j\\omega$ and Regions of Convergence.",
      "tip": "You can read a filter's frequency response visually from its pole-zero plot: a pole near the $j\\omega$ axis creates a resonant peak, while a zero on the $j\\omega$ axis creates a sharp notch.",
      "tags": [
        "Laplace",
        "ROC",
        "poles",
        "zeros",
        "s-plane",
        "initial value"
      ],
      "concepts": [
        "Bilateral vs. unilateral Laplace transform (handling initial conditions)",
        "Region of Convergence (ROC) rules for causal vs. stable systems",
        "Geometric evaluation of $|H(j\\omega)|$ and $\\angle H(j\\omega)$ from pole/zero vectors",
        "Initial Value and Final Value Theorems"
      ],
      "formulas": [
        {
          "title": "Bilateral Laplace Transform",
          "latex": "X(s) = \\int_{-\\infty}^{\\infty} x(t)\\,e^{-st}\\,dt, \\qquad s = \\sigma + j\\omega",
          "note": "A causal LTI system is BIBO stable iff all poles lie strictly in the Left-Half Plane (Re(p_k) < 0)."
        }
      ],
      "videos": [
        {
          "title": "Bode Plots by Hand: Complex Poles or Zeros",
          "creator": "Brian Douglas",
          "channelUrl": "https://www.youtube.com/@BrianBDouglas",
          "url": "https://www.youtube.com/watch?v=4d4WJdU61Js"
        },
        {
          "title": "Bode Plots by Hand: Real Constants",
          "creator": "Brian Douglas",
          "channelUrl": "https://www.youtube.com/@BrianBDouglas",
          "url": "https://www.youtube.com/watch?v=CSAp9ooQRT0"
        }
      ],
      "resources": [
        {
          "title": "Paul's Online Math Notes — Laplace Transforms",
          "source": "Lamar University",
          "url": "https://tutorial.math.lamar.edu"
        }
      ]
    },
    {
      "id": "dsp-04",
      "code": "DSP-04",
      "title": "Sampling Theorem, Aliasing & Reconstruction",
      "level": "Foundation",
      "summary": "Bridge continuous physics and discrete code: Nyquist-Shannon sampling rate, spectral replication, aliasing fold-back, and DAC reconstruction.",
      "tip": "Digital filters CANNOT remove aliasing after an ADC has already sampled the signal—anti-aliasing low-pass filtering MUST happen in analog hardware before the sampler.",
      "tags": [
        "Nyquist",
        "sampling",
        "aliasing",
        "DAC",
        "zero-order hold",
        "oversampling"
      ],
      "concepts": [
        "Impulse sampling and spectral periodicity every $f_s$",
        "Nyquist criterion ($f_s > 2 f_{\\max}$) and practical $5\\times\\text{–}10\\times$ oversampling",
        "Aliased frequency fold-back calculation and analog anti-aliasing pre-filters",
        "Bandpass sampling (undersampling) in RF digital receivers",
        "Zero-Order Hold (ZOH) $\\text{sinc}$ aperture droop and reconstruction filtering"
      ],
      "formulas": [
        {
          "title": "Nyquist Rate & Aliased Frequency",
          "latex": "f_s > 2 f_{\\max}, \\qquad f_{\\text{alias}} = \\left|f_{\\text{in}} - \\operatorname{round}\\!\\left(\\frac{f_{\\text{in}}}{f_s}\\right) f_s\\right|",
          "note": "Any frequency above f_s/2 folds symmetrically back into [0, f_s/2]."
        }
      ],
      "videos": [
        {
          "title": "Sampling, Aliasing & Nyquist Theorem",
          "creator": "0612 TV w/ NERDfirst",
          "channelUrl": "https://www.youtube.com/@NERDfirst",
          "url": "https://www.youtube.com/watch?v=yWqrx08UeUs"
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
          "title": "DSP Guide — Chapter 3: ADC, DAC & Sampling",
          "source": "DSPGuide.com",
          "url": "https://www.dspguide.com"
        }
      ]
    },
    {
      "id": "dsp-05",
      "code": "DSP-05",
      "title": "DFT, Fast Fourier Transform (FFT) & Windowing",
      "level": "Intermediate",
      "summary": "Compute frequency spectra in $O(N\\log N)$ operations using Cooley–Tukey FFTs, suppress spectral leakage with Hann/Blackman windows, and understand bin spacing.",
      "tip": "Zero-padding an FFT interpolates smoother points between bins, making peaks easier to read—but it does NOT improve true frequency resolution, which requires longer capture time $T = N / f_s$.",
      "tags": [
        "DFT",
        "FFT",
        "windowing",
        "spectral leakage",
        "Hann",
        "zero-padding"
      ],
      "concepts": [
        "DTFT (continuous frequency) vs. $N$-point DFT (sampled frequency bins)",
        "Radix-2 Cooley–Tukey FFT butterfly ($O(N^2) \\to O(N\\log_2 N)$)",
        "Frequency resolution ($\\Delta f = f_s / N$) vs. zero-padding interpolation",
        "Spectral leakage and window choices (Rectangular, Hann, Hamming, Blackman-Harris)"
      ],
      "formulas": [
        {
          "title": "N-Point Discrete Fourier Transform & Bin Spacing",
          "latex": "X[k] = \\sum_{n=0}^{N-1} x[n]\\,e^{-j\\frac{2\\pi k n}{N}}, \\qquad \\Delta f = \\frac{f_s}{N}",
          "note": "Always multiply non-periodic time captures by a smooth taper window before taking an FFT."
        }
      ],
      "videos": [
        {
          "title": "Properties of Fourier Transform (Part 1)",
          "creator": "Neso Academy",
          "channelUrl": "https://www.youtube.com/@nesoacademy",
          "url": "https://www.youtube.com/watch?v=0USI-48ovJI"
        },
        {
          "title": "Introduction to Fourier Transform",
          "creator": "Neso Academy",
          "channelUrl": "https://www.youtube.com/@nesoacademy",
          "url": "https://www.youtube.com/watch?v=rCw-FVegWJA"
        }
      ],
      "resources": [
        {
          "title": "DSP Guide — DFT & FFT Chapters",
          "source": "DSPGuide.com",
          "url": "https://www.dspguide.com"
        }
      ]
    },
    {
      "id": "dsp-06",
      "code": "DSP-06",
      "title": "Z-Transform, Difference Equations & Discrete Stability",
      "level": "Intermediate",
      "summary": "Analyze discrete-time filters and controllers in the $z$-domain, map $s$-plane stability to the unit circle ($z = e^{sT}$), and convert difference equations to $H(z)$.",
      "tip": "Remember the unit delay identity: $x[n-k] \\iff z^{-k}X(z)$, making difference-equation implementation in C or Verilog an immediate shift-register tap.",
      "tags": [
        "Z-transform",
        "unit circle",
        "difference equation",
        "ROC",
        "bilinear"
      ],
      "concepts": [
        "Bilateral Z-transform and unit delay operator $z^{-1}$",
        "Mapping $s$-plane Left-Half Plane inside the $z$-plane unit circle $|z| < 1$",
        "Converting between difference equations $y[n]$ and rational transfer functions $H(z)$",
        "Inverse Z-transform via partial fractions and long division"
      ],
      "formulas": [
        {
          "title": "Z-Transform & Discrete Stability Criterion",
          "latex": "X(z) = \\sum_{n=-\\infty}^{\\infty} x[n]\\,z^{-n}, \\qquad \\text{Causal \\& Stable} \\iff |p_k| < 1\\;\\forall k",
          "note": "All poles must lie strictly inside the unit circle |z| = 1."
        }
      ],
      "videos": [
        {
          "title": "The Ybus Admittance Matrix for Solving Power Flow Equations Part 1",
          "creator": "GeneralPAC: Power System Tutorials",
          "channelUrl": "https://www.youtube.com/@Generalpac",
          "url": "https://www.youtube.com/watch?v=8jNuSwnL7HE"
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
          "title": "MIT OCW RES.6-008 — Digital Signal Processing",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/res-6-008-digital-signal-processing-spring-2011/"
        }
      ]
    },
    {
      "id": "dsp-07",
      "code": "DSP-07",
      "title": "FIR & IIR Digital Filter Design (Biquads & Equiripple)",
      "level": "Advanced",
      "summary": "Synthesize guaranteed-stable linear-phase FIR filters and efficient IIR filters via the Bilinear Transform implemented as Second-Order Sections (biquads).",
      "tip": "NEVER implement a high-order IIR filter (e.g., 8th order) as a single Direct Form polynomial—quantization noise will shift poles outside the unit circle. Always factor into cascaded 2nd-order **biquads** (`sos`).",
      "tags": [
        "FIR",
        "IIR",
        "biquad",
        "bilinear transform",
        "linear phase",
        "filter"
      ],
      "concepts": [
        "FIR (always stable, exact linear phase) vs. IIR (fewer taps, sharp transition, nonlinear phase)",
        "Windowed-sinc and Parks–McClellan (Remez equiripple) FIR synthesis",
        "Bilinear transform with frequency pre-warping",
        "Direct Form II Transposed Biquad Second-Order Sections (SOS)"
      ],
      "formulas": [
        {
          "title": "Symmetric FIR Linear-Phase Delay & Bilinear Pre-Warp",
          "latex": "\\tau_{\\text{group}} = \\frac{N - 1}{2}\\;\\text{samples}, \\qquad \\Omega_a = \\frac{2}{T_s}\\tan\\!\\left(\\frac{\\omega_d}{2}\\right)",
          "note": "Pre-warping ensures analog cutoff Ω_a maps cleanly to exact digital cutoff ω_d."
        }
      ],
      "videos": [
        {
          "title": "STM32 Real-Time FIR Filter Implementation (CMSIS DSP) - Phil's Lab #141",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=lDskXTR6psY"
        },
        {
          "title": "(Sponsored) IIR Filters - Theory and Implementation (STM32) - Phil's Lab #32",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=QRMe02kzVkA"
        }
      ],
      "resources": [
        {
          "title": "DSP Guide — Digital Filters (Chapters 14–21)",
          "source": "DSPGuide.com",
          "url": "https://www.dspguide.com"
        }
      ]
    },
    {
      "id": "dsp-08",
      "code": "DSP-08",
      "title": "Multirate DSP, Correlation & Adaptive Filters (LMS)",
      "level": "Advanced",
      "summary": "Change sample rates efficiently with polyphase and CIC filters, detect buried signals with cross-correlation, and cancel interference dynamically using LMS.",
      "tip": "Remember the sample-rate order rule: **Filter BEFORE decimating** (to prevent aliasing), and **Filter AFTER interpolating** (to remove imaging).",
      "tags": [
        "multirate",
        "decimation",
        "CIC",
        "LMS",
        "adaptive filter",
        "matched filter"
      ],
      "concepts": [
        "Decimation ($\\downarrow M$) and Interpolation ($\\uparrow L$) spectral effects",
        "Polyphase filter banks and multiplierless CIC filters for FPGAs",
        "Cross-correlation, autocorrelation, and matched filtering",
        "Least Mean Squares (LMS) and Normalized LMS (NLMS) adaptive noise cancellation"
      ],
      "formulas": [
        {
          "title": "LMS Adaptive Weight Update",
          "latex": "\\mathbf{w}[n+1] = \\mathbf{w}[n] + \\mu\\,e[n]\\,\\mathbf{x}[n], \\qquad e[n] = d[n] - \\mathbf{w}[n]^T\\mathbf{x}[n]",
          "note": "Step size μ trades convergence speed against steady-state misadjustment noise."
        }
      ],
      "videos": [
        {
          "title": "STM32 Real-Time FIR Filter Implementation (CMSIS DSP) - Phil's Lab #141",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=lDskXTR6psY"
        },
        {
          "title": "(Sponsored) IIR Filters - Theory and Implementation (STM32) - Phil's Lab #32",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=QRMe02kzVkA"
        }
      ],
      "resources": [
        {
          "title": "DSP Guide — Correlation & Adaptive Filtering",
          "source": "DSPGuide.com",
          "url": "https://www.dspguide.com"
        }
      ]
    },
    {
      "id": "dsp-09",
      "code": "DSP-09",
      "title": "Time-Frequency Analysis: STFT, Spectrograms & Wavelets",
      "level": "Advanced",
      "summary": "Analyze non-stationary signals (chirps, speech, vibration, radar) where frequency content evolves over time using Short-Time Fourier Transforms and Wavelets.",
      "tip": "By the Gabor time-frequency uncertainty principle, a wider FFT window sharpens frequency resolution ($\\Delta f$) at the cost of smearing time resolution ($\\Delta t$).",
      "tags": [
        "STFT",
        "spectrogram",
        "wavelet",
        "Gabor",
        "time-frequency"
      ],
      "concepts": [
        "Why a plain FFT loses all time-localization information",
        "Short-Time Fourier Transform (STFT), window overlap ($50\\%\\text{–}75\\%$), and spectrograms",
        "Heisenberg–Gabor time-frequency uncertainty bound",
        "Continuous & Discrete Wavelet Transform (DWT) multi-resolution scaling"
      ],
      "formulas": [
        {
          "title": "Gabor Time–Frequency Uncertainty Principle",
          "latex": "\\Delta t \\cdot \\Delta f \\ge \\frac{1}{4\\pi}",
          "note": "Wavelets bypass fixed-grid limits by using short windows at high frequencies and long windows at low frequencies."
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
          "title": "EEVblog #516 - LTSPICE Tutorial - DC Operating Point Analysis",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=FEGT5dUpdrc"
        }
      ],
      "resources": [
        {
          "title": "SciPy Signal — STFT & Spectrogram Reference",
          "source": "docs.scipy.org",
          "url": "https://docs.scipy.org/doc/scipy/reference/signal.html"
        }
      ]
    },
    {
      "id": "dsp-10",
      "code": "DSP-10",
      "title": "Audio, Speech & Microphone Array Beamforming",
      "level": "Intermediate",
      "summary": "Process real-time audio streams: I2S/TDM digital microphones, acoustic echo cancellation, delay-and-sum beamforming, and MFCC speech features.",
      "tip": "Always leave headroom (or use 24-bit / floating-point accumulators) inside audio biquad cascades—fixed-point 16-bit audio overflows easily near resonant filter peaks.",
      "tags": [
        "audio DSP",
        "I2S",
        "beamforming",
        "echo cancellation",
        "MFCC"
      ],
      "concepts": [
        "I2S & PDM digital MEMS microphones and DMA ping-pong audio buffering",
        "Delay-and-sum microphone array spatial filtering",
        "Acoustic Echo Cancellation (AEC) and Automatic Gain Control (AGC)",
        "Mel-Frequency Cepstral Coefficients (MFCC) for embedded keyword spotting"
      ],
      "formulas": [
        {
          "title": "Delay-and-Sum Beamformer Steering Delay",
          "latex": "\\tau_m = \\frac{d_m \\sin\\theta}{c_{\\text{sound}}} \\qquad (c_{\\text{sound}} \\approx 343\\;\\text{m/s})",
          "note": "Time-aligning microphone channels before summing amplifies the desired direction by 20·log10(M) dB."
        }
      ],
      "videos": [
        {
          "title": "STM32 Real-Time FIR Filter Implementation (CMSIS DSP) - Phil's Lab #141",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=lDskXTR6psY"
        },
        {
          "title": "Digital Audio Processing with STM32 #1 - Introduction and Filters - Phil's Lab #46",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=VDhmVrbSpqA"
        }
      ],
      "resources": [
        {
          "title": "DSP Guide — Audio & Speech Processing",
          "source": "DSPGuide.com",
          "url": "https://www.dspguide.com"
        }
      ]
    }
  ]
},
{
  "id": "digital",
  "code": "DIG",
  "name": "Digital Logic & Computer Architecture",
  "color": "#4f46e5",
  "description": "Boolean algebra, FSMs, Verilog/SystemVerilog, FPGA timing closure, CPU datapaths, pipelining, caches & virtual memory, RISC-V, AXI buses, and verification.",
  "units": [
    {
      "id": "dig-01",
      "code": "DIG-01",
      "title": "Number Systems, Boolean Algebra & Karnaugh Maps",
      "level": "Foundation",
      "summary": "Master binary, hex, two's complement signed arithmetic, De Morgan's theorem, and Karnaugh-map logic minimization.",
      "tip": "Signed two's complement overflow happens ONLY when adding two numbers of the same sign produces a result of the opposite sign (equivalently, carry-in $\\neq$ carry-out of the MSB).",
      "tags": [
        "Boolean",
        "K-map",
        "two's complement",
        "De Morgan",
        "logic gates"
      ],
      "concepts": [
        "Binary, Hexadecimal, BCD, and Two's Complement signed overflow rules",
        "Universal NAND/NOR synthesis and De Morgan's duality",
        "Sum-of-Products (SOP) and Product-of-Sums (POS) canonical forms",
        "2-, 3-, and 4-variable Karnaugh maps with don't-care ($X$) terms"
      ],
      "formulas": [
        {
          "title": "De Morgan's Laws & N-Bit Signed Range",
          "latex": "\\overline{A \\cdot B} = \\overline{A} + \\overline{B}, \\qquad \\text{Range} = \\left[-2^{N-1},\\; 2^{N-1}-1\\right]",
          "note": "Negating a two's complement integer: invert all bits and add 1."
        }
      ],
      "videos": [
        {
          "title": "Karnaugh Map (K' Map) - Part 1",
          "creator": "Neso Academy",
          "channelUrl": "https://www.youtube.com/@nesoacademy",
          "url": "https://www.youtube.com/watch?v=FPrcIhqNPVo"
        },
        {
          "title": "8-bit CPU control logic: Part 3",
          "creator": "Ben Eater",
          "channelUrl": "https://www.youtube.com/@BenEater",
          "url": "https://www.youtube.com/watch?v=dHWFpkGsxOs"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Digital Circuits Volume",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/digital/"
        }
      ]
    },
    {
      "id": "dig-02",
      "code": "DIG-02",
      "title": "Combinational Blocks, Flip-Flops & Finite State Machines",
      "level": "Foundation",
      "summary": "Build multiplexers, carry-lookahead adders, D flip-flops, counters, and glitch-free Moore/Mealy Finite State Machines.",
      "tip": "Use Moore machines when outputs drive external pins or asynchronous receivers so combinational input glitches never ripple straight onto output ports.",
      "tags": [
        "FSM",
        "flip-flop",
        "mux",
        "adder",
        "Moore",
        "Mealy",
        "metastability"
      ],
      "concepts": [
        "Multiplexers, decoders, encoders, ripple-carry vs. carry-lookahead adders",
        "SR latch vs. gated D latch vs. edge-triggered D flip-flop",
        "Moore (state-only outputs) vs. Mealy (state + input outputs) FSMs",
        "One-hot vs. binary encoding and 2-FF synchronizers for asynchronous inputs"
      ],
      "formulas": [
        {
          "title": "Maximum Synchronous Clock Period Constraint",
          "latex": "T_{\\text{clk}} \\ge t_{\\text{clk}\\to q} + t_{\\text{comb,max}} + t_{\\text{setup}} - t_{\\text{skew}}",
          "note": "f_max = 1 / T_clk_min."
        }
      ],
      "videos": [
        {
          "title": "Mealy and Moore State Machines (Part 1)",
          "creator": "Neso Academy",
          "channelUrl": "https://www.youtube.com/@nesoacademy",
          "url": "https://www.youtube.com/watch?v=0_OZKWdCixw"
        },
        {
          "title": "Introduction to State-Space Equations | State Space, Part 1",
          "creator": "MATLAB",
          "channelUrl": "https://www.youtube.com/@MATLAB",
          "url": "https://www.youtube.com/watch?v=hpeKrMG-WP0"
        }
      ],
      "resources": [
        {
          "title": "Nand2Tetris — Hardware Projects",
          "source": "nand2tetris.org",
          "url": "https://www.nand2tetris.org"
        }
      ]
    },
    {
      "id": "dig-03",
      "code": "DIG-03",
      "title": "Verilog & SystemVerilog RTL Design + Testbenches",
      "level": "Intermediate",
      "summary": "Write clean synthesizable RTL without inferred latches: blocking vs. non-blocking assignments, SystemVerilog `always_comb`/`always_ff`, and self-checking testbenches.",
      "tip": "Never mix blocking (`=`) and non-blocking (`<=`) inside the same `always` block—use `<=` exclusively in clocked flip-flops and `=` exclusively in combinational blocks.",
      "tags": [
        "Verilog",
        "SystemVerilog",
        "RTL",
        "testbench",
        "HDLBits",
        "synthesis"
      ],
      "concepts": [
        "Blocking (`=`) for combinational logic vs. Non-blocking (`<=`) for sequential registers",
        "Preventing unintentional latches using complete `if/else` or default assignments",
        "Parameterized modules, `generate` loops, and AXI-Stream `valid`/`ready` handshakes",
        "Self-checking SystemVerilog / Verilator / Icarus Verilog testbenches"
      ],
      "formulas": [
        {
          "title": "RTL Assignment Discipline",
          "latex": "\\texttt{always\\_ff @(posedge clk)} \\implies \\texttt{<=} \\qquad | \\qquad \\texttt{always\\_comb} \\implies \\texttt{=}",
          "note": "In SystemVerilog, always_comb automatically warns if a latch is accidentally inferred."
        }
      ],
      "videos": [
        {
          "title": "Introduction to Verification and SystemVerilog for Beginners",
          "creator": "Mike Bartley",
          "channelUrl": "https://www.youtube.com/@TestAndVerification",
          "url": "https://www.youtube.com/watch?v=Ke18NI5neoM"
        },
        {
          "title": "Digital Design & Computer Architecture - Lecture 16: Out-of-Order Execution (Spring 2022)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=olwencRIkww"
        }
      ],
      "resources": [
        {
          "title": "HDLBits — Interactive Verilog Practice Problems",
          "source": "hdlbits.01xz.net",
          "url": "https://hdlbits.01xz.net/"
        }
      ]
    },
    {
      "id": "dig-04",
      "code": "DIG-04",
      "title": "FPGA Architecture, Timing Closure & Clock Crossing",
      "level": "Advanced",
      "summary": "Master LUTs, BRAM, DSP slices, Static Timing Analysis (setup/hold slack), XDC timing constraints, and Gray-code Async FIFOs for safe multi-clock designs.",
      "tip": "Never synchronize a multi-bit bus with parallel 2-FF synchronizers—different bit delays corrupt the bus value. Always use a Gray-code Async FIFO or handshake.",
      "tags": [
        "FPGA",
        "LUT",
        "STA",
        "timing closure",
        "CDC",
        "async FIFO"
      ],
      "concepts": [
        "FPGA primitives: 6-input LUTs, Flip-Flops, Block RAM, PLL/MMCM, DSP48 slices",
        "Setup slack vs. Hold slack and fixing critical paths via pipelining",
        "Clock Domain Crossing (CDC): 2-FF synchronizers (1-bit) vs. Gray-code Async FIFOs (multi-bit)"
      ],
      "formulas": [
        {
          "title": "Setup & Hold Timing Slack",
          "latex": "\\text{Slack}_{\\text{setup}} = \\left(T_{\\text{clk}} - t_{\\text{setup}} + t_{\\text{skew}}\\right) - \\left(t_{c2q} + t_{\\text{comb,max}}\\right)",
          "note": "Hold slack = (t_c2q,min + t_comb,min) - (t_hold + t_skew); hold violations are fatal at ANY clock frequency."
        }
      ],
      "videos": [
        {
          "title": "FPGA Clock and timing concepts explained simply for beginners using two  analogies!",
          "creator": "FPGAs for Beginners",
          "channelUrl": "https://www.youtube.com/@FPGAsforBeginners",
          "url": "https://www.youtube.com/watch?v=N-za84TsjDk"
        },
        {
          "title": "LDC24 - FPGA Timing Constraints & Timing Closure Deep Dive",
          "creator": "Lattice Semiconductor",
          "channelUrl": "https://www.youtube.com/@latticesemiconductor",
          "url": "https://www.youtube.com/watch?v=4AgHzMsRkTk"
        }
      ],
      "resources": [
        {
          "title": "HDLBits — Sequential & Timing Exercises",
          "source": "hdlbits.01xz.net",
          "url": "https://hdlbits.01xz.net/"
        }
      ]
    },
    {
      "id": "dig-05",
      "code": "DIG-05",
      "title": "ALU, Control Unit & 8-Bit / RISC-V Datapath",
      "level": "Intermediate",
      "summary": "Connect instruction fetch, decode, register file, ALU, data memory, and writeback into a complete processor datapath.",
      "tip": "In RISC-V, register `x0` is hardwired to zero—ensuring your register file ignores writes to address 0 eliminates an entire class of branch/ALU edge bugs.",
      "tags": [
        "CPU",
        "datapath",
        "ALU",
        "control unit",
        "8-bit computer",
        "RISC-V"
      ],
      "concepts": [
        "Von Neumann (shared memory) vs. Harvard (split instruction/data) architectures",
        "Five-stage execution flow: Fetch (IF), Decode (ID), Execute (EX), Memory (MEM), Writeback (WB)",
        "Dual-read, single-write Register File and ALU control decoding",
        "Hardwired combinational control vs. microcoded control ROM"
      ],
      "formulas": [
        {
          "title": "Iron Law of Processor Performance",
          "latex": "T_{\\text{program}} = \\text{Instruction Count} \\times \\text{CPI} \\times T_{\\text{clk}}",
          "note": "ISA affects instruction count; microarchitecture sets CPI; circuit/process design sets clock period T_clk."
        }
      ],
      "videos": [
        {
          "title": "8-bit CPU control logic: Part 3",
          "creator": "Ben Eater",
          "channelUrl": "https://www.youtube.com/@BenEater",
          "url": "https://www.youtube.com/watch?v=dHWFpkGsxOs"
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
          "title": "MIT OCW 6.004 — Computation Structures",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/"
        }
      ]
    },
    {
      "id": "dig-06",
      "code": "DIG-06",
      "title": "Pipelining, Data/Control Hazards & Branch Prediction",
      "level": "Advanced",
      "summary": "Increase instruction throughput via pipelining while resolving structural, data (RAW), and control hazards with forwarding, stalls, and branch predictors.",
      "tip": "Even with full EX-to-EX and MEM-to-EX forwarding, a `lw` (load) instruction followed immediately by an ALU instruction using that register requires a 1-cycle load-use stall.",
      "tags": [
        "pipelining",
        "hazards",
        "forwarding",
        "branch prediction",
        "stall"
      ],
      "concepts": [
        "Pipeline registers (`IF/ID`, `ID/EX`, `EX/MEM`, `MEM/WB`) and throughput speedup",
        "Data hazards (RAW, WAR, WAW) and bypass forwarding muxes",
        "Load-use hazard 1-cycle stall bubble insertion",
        "Control hazards: static prediction vs. 2-bit saturating counters & Branch Target Buffers"
      ],
      "formulas": [
        {
          "title": "Ideal Pipelined Speedup",
          "latex": "\\text{Speedup} = \\frac{T_{\\text{unpipelined}}}{T_{\\text{pipelined}}} \\le k_{\\text{stages}}",
          "note": "Real speedup is bounded by pipeline register overhead, stage imbalance, and stall CPI."
        }
      ],
      "videos": [
        {
          "title": "How Embedded Engineers Actually Read Datasheets | STM32, Embedded systems, embedded, microcontroller",
          "creator": "Inside Embedded | Polezero",
          "channelUrl": "https://www.youtube.com/@PoleZero0",
          "url": "https://www.youtube.com/watch?v=SgIYs9USsQM"
        },
        {
          "title": "Digital Design & Comp Arch - Lecture 12: Pipelining (Spring 2023)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=jBcFKHG1hBU"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.823 — Computer System Architecture",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-823-computer-system-architecture-fall-2005/"
        }
      ]
    },
    {
      "id": "dig-07",
      "code": "DIG-07",
      "title": "Cache Hierarchy, Virtual Memory & DRAM",
      "level": "Advanced",
      "summary": "Overcome the memory wall with direct-mapped and set-associative caches, MESI coherence, virtual-to-physical page tables, TLBs, and DRAM row buffers.",
      "tip": "Watch out for **false sharing** in multicore code: two threads writing to independent variables that happen to sit in the same 64-byte cache line thrash the MESI coherence bus.",
      "tags": [
        "cache",
        "virtual memory",
        "TLB",
        "DRAM",
        "MESI",
        "AMAT"
      ],
      "concepts": [
        "Temporal & spatial locality and the 3 C's of misses (Compulsory, Capacity, Conflict)",
        "Tag / Index / Block-Offset bit breakdown and $N$-way set associativity",
        "Write-through vs. write-back (dirty bit) and LRU replacement",
        "Virtual memory translation, multi-level page tables, and TLBs",
        "Multicore cache coherence (MESI) and DRAM bank/row-buffer hits"
      ],
      "formulas": [
        {
          "title": "Average Memory Access Time (AMAT)",
          "latex": "\\text{AMAT} = T_{\\text{hit}} + \\text{Miss Rate} \\times \\text{Miss Penalty}",
          "note": "For multi-level caches, recursively substitute Miss Penalty with the L2 AMAT."
        }
      ],
      "videos": [
        {
          "title": "Computer Architecture - Lecture 32: Virtual Memory (Fall 2024)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=m0pQ075Brn4"
        },
        {
          "title": "Digital Design & Computer Architecture - Lecture 23b: Virtual Memory (ETH Zürich, Spring 2020)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=0mGI4btwI_k"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.823 — Memory & Cache Architecture",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-823-computer-system-architecture-fall-2005/"
        }
      ]
    },
    {
      "id": "dig-08",
      "code": "DIG-08",
      "title": "RISC-V / ARM ISA & Superscalar Out-of-Order Execution",
      "level": "Advanced",
      "summary": "Read RISC-V and ARM assembly fluently and understand modern high-performance microarchitecture: Tomasulo's algorithm, Reorder Buffers, and SIMD vectors.",
      "tip": "Out-of-order cores execute instructions whenever operands are ready, then commit them strictly **in program order** through the Reorder Buffer (ROB) to keep exceptions precise.",
      "tags": [
        "RISC-V",
        "ARM",
        "ISA",
        "Tomasulo",
        "out-of-order",
        "SIMD"
      ],
      "concepts": [
        "RISC-V RV32I base formats (`R, I, S, B, U, J`) and ABI calling conventions",
        "Superscalar issue width vs. dynamic Out-of-Order (OoO) scheduling",
        "Register renaming, Reservation Stations, Common Data Bus, and Reorder Buffer",
        "SIMD vector extensions (ARM NEON, RISC-V Vector, x86 AVX)"
      ],
      "formulas": [
        {
          "title": "Amdahl's Parallel Speedup Law",
          "latex": "S_{\\text{total}} = \\frac{1}{(1 - f) + \\frac{f}{S}}",
          "note": "Even with infinite speedup S → ∞ on fraction f, total speedup is capped at 1/(1 - f)."
        }
      ],
      "videos": [
        {
          "title": "Digital Design & Computer Architecture - Lecture 16: Out-of-Order Execution (Spring 2022)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=olwencRIkww"
        },
        {
          "title": "Fundamentals of Comp. Arch.: L2: Pipelined and Out-of-Order Microprocessor Design (Spring 2025)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=DY7Bftw1r2I"
        }
      ],
      "resources": [
        {
          "title": "RISC-V Official Learning & Specification Hub",
          "source": "riscv.org",
          "url": "https://riscv.org/learn/"
        }
      ]
    },
    {
      "id": "dig-09",
      "code": "DIG-09",
      "title": "AXI4 / AMBA On-Chip Buses, DMA & SoC Interconnects",
      "level": "Advanced",
      "summary": "Connect CPU cores, custom FPGA accelerators, and DDR controllers cleanly using ARM AMBA AXI4, AXI4-Lite, AXI4-Stream, and APB protocols.",
      "tip": "In AXI4, a master MUST NOT wait for `READY` before asserting `VALID`—doing so can deadlock the bus when paired with a slave waiting for `VALID` before asserting `READY`.",
      "tags": [
        "AXI4",
        "AMBA",
        "AXI-Stream",
        "SoC",
        "interconnect",
        "handshake"
      ],
      "concepts": [
        "AXI4-Lite (MMIO control registers) vs. Full AXI4 (burst DMA) vs. AXI4-Stream (DSP/video data)",
        "Five independent AXI4 channels (`AW`, `W`, `B`, `AR`, `R`) and burst transfers",
        "VALID/READY handshake dependency rules to prevent bus deadlocks",
        "Crossbars, arbiters, and skid buffers for breaking long timing paths"
      ],
      "formulas": [
        {
          "title": "AXI4 Peak Bus Bandwidth",
          "latex": "\\text{BW}_{\\text{peak}} = f_{\\text{aclk}} \\times \\frac{\\text{DATA\\_WIDTH}}{8} \\; [\\text{Bytes/s}]",
          "note": "Using 16- to 256-beat bursts amortizes address-phase latency across high-speed transfers."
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
          "title": "STM32 + RGB LEDs Firmware Tutorial (TIM + DMA) - Phil's Lab #136",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=MqbJTj0Cw6o"
        }
      ],
      "resources": [
        {
          "title": "ARM AMBA AXI4 Specification Hub",
          "source": "developer.arm.com",
          "url": "https://developer.arm.com/documentation"
        }
      ]
    },
    {
      "id": "dig-10",
      "code": "DIG-10",
      "title": "Hardware Verification: Assertions, Constrained Random & Formal",
      "level": "Advanced",
      "summary": "Catch subtle corner-case silicon and FPGA bugs before synthesis using SystemVerilog Assertions (SVA), constrained-random simulation, UVM concepts, and formal proofs.",
      "tip": "Adding just 5–10 inline SystemVerilog Assertions (checking FIFO overflow/underflow and handshake stability) catches far more subtle bugs than staring at waveforms.",
      "tags": [
        "verification",
        "SVA",
        "UVM",
        "formal verification",
        "coverage",
        "Cocotb"
      ],
      "concepts": [
        "Directed testing vs. constrained-random stimulus & functional coverage",
        "Immediate vs. concurrent SystemVerilog Assertions (`assert property`)",
        "Python-driven RTL verification with `Cocotb` and `Verilator`",
        "Bounded model checking and Formal Verification (`SymbiYosys`)"
      ],
      "formulas": [
        {
          "title": "Concurrent Assertion Handshake Pattern",
          "latex": "\\texttt{valid \\&\\& !ready |=> valid \\&\\& \\$stable(data)}",
          "note": "Formally asserts that an unacknowledged AXI-Stream beat must hold valid high and keep data unchanged."
        }
      ],
      "videos": [
        {
          "title": "(Sponsored) Practical RF Hardware and PCB Design Tips - Phil's Lab #19",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=_Hfzq1QES-Q"
        },
        {
          "title": "ESP32 + PCB Antenna Hardware Design Tutorial - Phil's Lab #90",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=yxU_Kw2de08"
        }
      ],
      "resources": [
        {
          "title": "Cocotb — Python Hardware Verification Docs",
          "source": "docs.cocotb.org",
          "url": "https://docs.cocotb.org"
        }
      ]
    }
  ]
}
);
