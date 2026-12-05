window.ECE_REPOSITORIES = window.ECE_REPOSITORIES || [];

window.ECE_REPOSITORIES.push(
{
  "id": "power",
  "code": "PWR",
  "name": "Power Systems & Machines",
  "color": "#d97706",
  "description": "Phasor analysis, three-phase grids, transformers, one-line diagrams, power flow, fault analysis, protection, rotating machines, power electronics, and microgrids.",
  "units": [
    {
      "id": "pwr-01",
      "code": "PWR-01",
      "title": "Phasors & AC Steady-State Analysis",
      "level": "Foundation",
      "summary": "Convert time-domain sinusoids into rotating complex phasors so AC differential equations simplify to algebraic impedance networks—the foundation of all power engineering.",
      "tip": "Always confirm whether a datasheet or textbook phasor uses peak magnitude or RMS. Power engineers almost universally express phasors in RMS.",
      "tags": [
        "phasors",
        "RMS",
        "sinusoids",
        "impedance",
        "AC circuits"
      ],
      "concepts": [
        "Converting time-domain cosine waveforms to polar and rectangular phasors",
        "Peak vs. RMS magnitude ($V_{\\text{rms}} = V_m / \\sqrt{2}$) and why utilities standardize on RMS",
        "Complex impedance of resistors, inductors ($j\\omega L$), and capacitors ($1 / j\\omega C$)",
        "Leading vs. lagging phase angles between voltage and current",
        "Sketching balanced voltage and current phasor diagrams"
      ],
      "formulas": [
        {
          "title": "Time-Domain to RMS Phasor Transform",
          "latex": "v(t) = V_m \\cos(\\omega t + \\phi) \\iff \\mathbf{V} = \\frac{V_m}{\\sqrt{2}} \\angle \\phi \\; [\\text{V}_{\\text{rms}}]",
          "note": "Where V_m is peak amplitude, ω = 2πf is angular frequency in rad/s, and φ is phase angle."
        },
        {
          "title": "Passive Element Impedances",
          "latex": "Z_R = R, \\qquad Z_L = j\\omega L = j 2\\pi f L, \\qquad Z_C = \\frac{1}{j\\omega C} = -\\frac{j}{\\omega C}",
          "note": "Positive imaginary reactance (+jX) is inductive; negative (-jX) is capacitive."
        },
        {
          "title": "Euler's Identity",
          "latex": "e^{j\\theta} = \\cos\\theta + j\\sin\\theta",
          "note": "Links exponential, polar, and rectangular representations."
        }
      ],
      "videos": [
        {
          "title": "Electrical Engineering: Ch 10 Alternating Voltages & Phasors (1 of 82) Alternating Voltages",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=-_YsGWAxQpk"
        },
        {
          "title": "Electrical Engineering: Ch 12 AC Power (48 of 58) What is the Power Factor Correction? 1",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=zde-_p3iQTA"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Alternating Current & Phasors",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/alternating-current/"
        },
        {
          "title": "Electronics Tutorials — Phasor Diagrams & AC Theory",
          "source": "Electronics-Tutorials",
          "url": "https://www.electronics-tutorials.ws/accircuits/phasors.html"
        }
      ]
    },
    {
      "id": "pwr-02",
      "code": "PWR-02",
      "title": "Complex Power, Power Factor & Correction",
      "level": "Foundation",
      "summary": "Understand active power (Watts), reactive power (VAR), and apparent power (VA) triangles, why utilities penalize poor power factor, and how shunt capacitor banks correct inductive loads.",
      "tip": "Never forget the complex conjugate on current ($\\mathbf{S} = \\mathbf{V}\\mathbf{I}^*$). Omitting the conjugate flips the sign of reactive power $Q$.",
      "tags": [
        "complex power",
        "power factor",
        "VAR",
        "reactive power",
        "power triangle"
      ],
      "concepts": [
        "Instantaneous oscillating power vs. average real power $P$ (Watts)",
        "Reactive power $Q$ (VAR) circulating in magnetic and electric fields",
        "Apparent power $|S|$ (VA) that dictates conductor and transformer ampacity",
        "Power factor ($\\text{PF} = \\cos(\\theta_v - \\theta_i)$), lagging vs. leading",
        "Sizing shunt capacitor banks to raise power factor from $\\text{PF}_1$ to $\\text{PF}_2$"
      ],
      "formulas": [
        {
          "title": "Complex Power & Power Triangle",
          "latex": "\\mathbf{S} = P + jQ = \\mathbf{V}_{\\text{rms}}\\mathbf{I}_{\\text{rms}}^* = |S|\\angle(\\theta_v - \\theta_i)",
          "note": "Real part P is active power (W); imaginary part Q is reactive power (VAR); |S| = √(P² + Q²) in VA."
        },
        {
          "title": "Active & Reactive Power Components",
          "latex": "P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\theta \\; [\\text{W}], \\qquad Q = V_{\\text{rms}} I_{\\text{rms}} \\sin\\theta \\; [\\text{VAR}]",
          "note": "Inductive loads absorb +Q (lagging PF); capacitive loads supply -Q (leading PF)."
        },
        {
          "title": "Power Factor Correction Capacitance",
          "latex": "Q_C = P\\left(\\tan\\theta_{\\text{old}} - \\tan\\theta_{\\text{new}}\\right), \\qquad C = \\frac{Q_C}{\\omega V_{\\text{rms}}^2}",
          "note": "For 3-phase banks, use total 3-phase P and line-to-line voltage for delta-connected capacitors."
        }
      ],
      "videos": [
        {
          "title": "Electrical Engineering: Ch 12 AC Power (48 of 58) What is the Power Factor Correction? 1",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=zde-_p3iQTA"
        },
        {
          "title": "Power Factor Explained - The basics what is power factor pf",
          "creator": "The Engineering Mindset",
          "channelUrl": "https://www.youtube.com/@EngineeringMindset",
          "url": "https://www.youtube.com/watch?v=Tv_7XWf96gg"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — AC Power & Power Factor",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/alternating-current/chpt-11/power-factor/"
        }
      ]
    },
    {
      "id": "pwr-03",
      "code": "PWR-03",
      "title": "Three-Phase Balanced Systems (Wye & Delta)",
      "level": "Foundation",
      "summary": "Learn why electric grids standardize on $120^\\circ$-shifted three-phase power, how line-to-line and line-to-neutral quantities relate, and how to solve networks via single-phase equivalents.",
      "tip": "Convert any balanced Delta load to an equivalent Wye ($Z_Y = Z_\\Delta / 3$) first—then draw one clean line-to-neutral single-phase circuit.",
      "tags": [
        "three-phase",
        "wye",
        "delta",
        "line voltage",
        "balanced load"
      ],
      "concepts": [
        "Positive ($ABC$) vs. negative ($ACB$) phase sequence and rotation direction",
        "Wye (Y) relations: $V_{LL} = \\sqrt{3}\\,V_{LN}\\angle +30^\\circ$ and $I_L = I_{\\text{ph}}$",
        "Delta ($\\Delta$) relations: $V_{LL} = V_{\\text{ph}}$ and $I_L = \\sqrt{3}\\,I_{\\text{ph}}\\angle -30^\\circ$",
        "Reducing balanced 3-phase networks to a single line-to-neutral equivalent",
        "Three-phase active, reactive, and apparent power in line quantities"
      ],
      "formulas": [
        {
          "title": "Wye (Y) Line-to-Line vs. Phase Voltage (ABC Sequence)",
          "latex": "\\mathbf{V}_{AB} = \\sqrt{3}\\,\\mathbf{V}_{AN}\\angle +30^\\circ, \\qquad \\mathbf{I}_A = \\mathbf{I}_{AN}",
          "note": "In a balanced Wye system, neutral current I_N = I_A + I_B + I_C = 0."
        },
        {
          "title": "Balanced Delta-to-Wye Impedance Transform",
          "latex": "Z_Y = \\frac{Z_\\Delta}{3}, \\qquad Z_\\Delta = 3\\,Z_Y",
          "note": "Allows mixing Delta and Wye loads cleanly in a single-phase equivalent."
        },
        {
          "title": "Three-Phase Total Power",
          "latex": "|S_{3\\phi}| = \\sqrt{3}\\,V_{LL}\\,I_L, \\qquad P_{3\\phi} = \\sqrt{3}\\,V_{LL}\\,I_L\\cos\\theta",
          "note": "Applies identically to both Wye and Delta balanced loads."
        }
      ],
      "videos": [
        {
          "title": "Electrical Engineering: Ch 13: 3 Phase Circuit (16 of 42) The Balanced Y-Delta Circuit",
          "creator": "Michel van Biezen",
          "channelUrl": "https://www.youtube.com/@MichelvanBiezen",
          "url": "https://www.youtube.com/watch?v=4anR5Zcsx0Y"
        },
        {
          "title": "How Three Phase Electricity works - The basics explained",
          "creator": "The Engineering Mindset",
          "channelUrl": "https://www.youtube.com/@EngineeringMindset",
          "url": "https://www.youtube.com/watch?v=4oRT7PoXSS0"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Polyphase AC Circuits",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/alternating-current/chpt-10/polyphase-ac-circuits/"
        }
      ]
    },
    {
      "id": "pwr-04",
      "code": "PWR-04",
      "title": "Transformers & the Per-Unit System",
      "level": "Intermediate",
      "summary": "Model magnetic core losses, leakage reactance, three-phase transformer vector groups (such as Dyn11), and normalize multi-voltage grids into dimensionless per-unit values.",
      "tip": "In per-unit, choosing base voltages proportional to transformer turns ratios eliminates ideal transformer blocks from the entire network diagram.",
      "tags": [
        "transformers",
        "per-unit",
        "turns ratio",
        "equivalent circuit",
        "vector group"
      ],
      "concepts": [
        "Ideal transformer turns ratio $a = N_1 / N_2$ and reflected impedance $a^2 Z_L$",
        "Practical Steinmetz equivalent circuit ($R_c, X_m, R_{\\text{eq}}, X_{\\text{eq}}$)",
        "Open-circuit (core loss) and short-circuit (copper/leakage) lab tests",
        "Three-phase banks (Y-Y, Y-$\\Delta$, $\\Delta$-Y, $\\Delta$-$\\Delta$) and $30^\\circ$ phase shifts",
        "Per-unit normalization and base-change scaling across MVA/kV zones"
      ],
      "formulas": [
        {
          "title": "Three-Phase Per-Unit Base Impedances",
          "latex": "Z_{\\text{base}} = \\frac{(\\text{kV}_{\\text{base}})^2}{\\text{MVA}_{\\text{base}}}, \\qquad I_{\\text{base}} = \\frac{\\text{MVA}_{\\text{base}}}{\\sqrt{3}\\,\\text{kV}_{\\text{base}}}",
          "note": "Use line-to-line kV_base and 3-phase MVA_base consistently."
        },
        {
          "title": "Per-Unit Base Conversion",
          "latex": "Z_{\\text{pu,new}} = Z_{\\text{pu,old}} \\left(\\frac{\\text{kV}_{\\text{old}}}{\\text{kV}_{\\text{new}}}\\right)^2 \\left(\\frac{\\text{MVA}_{\\text{new}}}{\\text{MVA}_{\\text{old}}}\\right)",
          "note": "Essential when combining nameplate transformer impedances onto a common system base."
        },
        {
          "title": "Transformer Voltage Regulation",
          "latex": "\\text{VR}\\% = \\frac{|V_{\\text{no-load}}| - |V_{\\text{full-load}}|}{|V_{\\text{full-load}}|} \\times 100\\%",
          "note": "Leading power factor loads can actually cause negative voltage regulation."
        }
      ],
      "videos": [
        {
          "title": "How 3 Phase Transformers Work – why we need them",
          "creator": "The Engineering Mindset",
          "channelUrl": "https://www.youtube.com/@EngineeringMindset",
          "url": "https://www.youtube.com/watch?v=u0SsejDCVkU"
        },
        {
          "title": "How Three Phase Electricity works - The basics explained",
          "creator": "The Engineering Mindset",
          "channelUrl": "https://www.youtube.com/@EngineeringMindset",
          "url": "https://www.youtube.com/watch?v=4oRT7PoXSS0"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Transformers",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/alternating-current/chpt-9/mutual-inductance-and-basic-operation/"
        }
      ]
    },
    {
      "id": "pwr-05",
      "code": "PWR-05",
      "title": "One-Line Diagrams, Bus Admittance & Power Flow",
      "level": "Intermediate",
      "summary": "Read utility and industrial one-line diagrams, assemble the bus admittance matrix $Y_{\\text{bus}}$, and solve nonlinear AC power flow equations.",
      "tip": "Double-check the off-diagonal sign of $Y_{\\text{bus}}$: off-diagonal terms $Y_{ij}$ are NEGATIVE branch admittances ($-y_{ij}$), while diagonal $Y_{ii}$ sums positive admittances.",
      "tags": [
        "one-line diagram",
        "Ybus",
        "power flow",
        "load flow",
        "Newton-Raphson"
      ],
      "concepts": [
        "Standard ANSI/IEEE one-line symbols (breakers, CTs, PTs, buses, disconnect switches)",
        "Converting a one-line diagram into a per-unit reactance diagram",
        "Constructing $Y_{\\text{bus}}$ by inspection",
        "Bus classifications: Slack ($|V|, \\delta$), PV Generator ($P, |V|$), and PQ Load ($P, Q$)",
        "Newton-Raphson AC load flow vs. fast DC power flow approximation"
      ],
      "formulas": [
        {
          "title": "Bus Admittance Matrix Assembly",
          "latex": "Y_{ii} = y_{i0} + \\sum_{j \\neq i} y_{ij}, \\qquad Y_{ij} = -y_{ij} \\; (i \\neq j)",
          "note": "Where y_ij = 1 / Z_ij is the branch primitive admittance between buses i and j."
        },
        {
          "title": "AC Power Flow Real Power Equation",
          "latex": "P_i = \\sum_{k=1}^{N} |V_i|\\,|V_k|\\,|Y_{ik}| \\cos(\\theta_{ik} + \\delta_k - \\delta_i)",
          "note": "Solved iteratively via the Jacobian matrix in Newton-Raphson power flow."
        },
        {
          "title": "DC Power Flow Linearization",
          "latex": "P_{ij} \\approx \\frac{\\delta_i - \\delta_j}{X_{ij}}",
          "note": "Assumes flat voltage profile (|V| ≈ 1 pu), lossless lines (R << X), and small angle differences."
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
          "title": "Formation of Y Bus Matrix - Step by Step Method - Load Flow Studies - Power System 3",
          "creator": "Ekeeda",
          "channelUrl": "https://www.youtube.com/@Ekeeda",
          "url": "https://www.youtube.com/watch?v=q15ss-L3c0o"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.061 — Introduction to Electric Power Systems",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/"
        }
      ]
    },
    {
      "id": "pwr-06",
      "code": "PWR-06",
      "title": "Symmetrical Components & Fault Analysis",
      "level": "Advanced",
      "summary": "Decompose unbalanced short-circuit faults (single line-to-ground, line-to-line, double line-to-ground) using Fortescue's positive, negative, and zero-sequence networks.",
      "tip": "Zero-sequence current cannot cross an ungrounded Wye or open Delta winding—always trace transformer grounding symbols carefully before drawing the zero-sequence network.",
      "tags": [
        "fault analysis",
        "symmetrical components",
        "sequence networks",
        "short circuit"
      ],
      "concepts": [
        "Fortescue phase-shift operator $a = 1\\angle 120^\\circ$ and $1 + a + a^2 = 0$",
        "Positive ($Z_1$), negative ($Z_2$), and zero ($Z_0$) sequence impedance networks",
        "Zero-sequence transformer connection rules (Yg, Y, $\\Delta$)",
        "Single Line-to-Ground (SLG), Line-to-Line (LL), and 3-Phase bolted faults",
        "Circuit breaker interrupting capacity and symmetrical vs. asymmetrical fault ratings"
      ],
      "formulas": [
        {
          "title": "Fortescue Symmetrical Component Matrix",
          "latex": "\\begin{bmatrix} V_a \\\\ V_b \\\\ V_c \\end{bmatrix} = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & a^2 & a \\\\ 1 & a & a^2 \\end{bmatrix} \\begin{bmatrix} V_{a0} \\\\ V_{a1} \\\\ V_{a2} \\end{bmatrix}, \\qquad a = 1\\angle 120^\\circ",
          "note": "Decouples an unbalanced 3-phase system into three independent single-phase sequence networks."
        },
        {
          "title": "Single Line-to-Ground (SLG) Fault Current",
          "latex": "I_{a1} = I_{a2} = I_{a0} = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\qquad I_{\\text{fault}} = 3\\,I_{a1}",
          "note": "Series interconnection of positive, negative, and zero-sequence networks."
        },
        {
          "title": "Three-Phase Symmetrical Fault",
          "latex": "I_{\\text{fault},3\\phi} = \\frac{V_f}{Z_1 + Z_f}",
          "note": "Only the positive-sequence network participates in balanced 3-phase faults."
        }
      ],
      "videos": [
        {
          "title": "Power System Fault Analysis by Hand - Example Using the Symmetrical Components Technique",
          "creator": "Romero Engineering Company",
          "channelUrl": "https://www.youtube.com/@romeroengineering",
          "url": "https://www.youtube.com/watch?v=erwq7XiWhOM"
        },
        {
          "title": "Short Circuit Fault Level Calculation",
          "creator": "Ratss AESQUARE ALL ABOUT ELECTRICAL ENGINEERING",
          "channelUrl": "https://www.youtube.com/@ratssaesquareallaboutelect5919",
          "url": "https://www.youtube.com/watch?v=ahLb3xONOqY"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.061 — Power Systems Faults & Protection",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/"
        }
      ]
    },
    {
      "id": "pwr-07",
      "code": "PWR-07",
      "title": "Transmission Lines, Protection & Relaying",
      "level": "Advanced",
      "summary": "Model short, medium, and long transmission lines via ABCD parameters, understand Surge Impedance Loading and the Ferranti effect, and coordinate protective relays.",
      "tip": "Never open-circuit the secondary of an energized Current Transformer (CT)—dangerous kilovolt spikes will appear across the open terminals.",
      "tags": [
        "transmission lines",
        "protection",
        "relays",
        "Ferranti effect",
        "TCC"
      ],
      "concepts": [
        "Line $R, L, C$ parameters, skin effect, and bundled conductor GMR/GMD",
        "Short, medium (nominal-$\\pi$), and long-line hyperbolic ABCD models",
        "Surge Impedance Loading (SIL) and Ferranti overvoltage on lightly loaded lines",
        "Time-Current Curves (TCC) and ANSI device numbers (50, 51, 21, 87)",
        "Zones of protection, CT/PT polarity, and selective breaker coordination"
      ],
      "formulas": [
        {
          "title": "Characteristic Surge Impedance & SIL",
          "latex": "Z_c = \\sqrt{\\frac{L}{C}}, \\qquad \\text{SIL} = \\frac{V_{LL}^2}{Z_c}",
          "note": "Overhead lines typically have Z_c ≈ 250–400 Ω; underground cables are ~30–60 Ω."
        },
        {
          "title": "Two-Port ABCD Line Matrix",
          "latex": "\\begin{bmatrix} V_S \\\\ I_S \\end{bmatrix} = \\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} \\begin{bmatrix} V_R \\\\ I_R \\end{bmatrix}, \\qquad AD - BC = 1",
          "note": "For a lossless line of electrical length βl: A = D = cos(βl), B = j Z_c sin(βl)."
        }
      ],
      "videos": [
        {
          "title": "ABCD Parameter Used in Transmission line I 4th Semester  electrical branch",
          "creator": "ENGINEERS GROUP : SEMESTER (POLYTECHNIC)",
          "channelUrl": "https://www.youtube.com/@Rajkamal_sir_Official_EG",
          "url": "https://www.youtube.com/watch?v=jBfSbY4cSoA"
        },
        {
          "title": "Medium Transmission Line in Power System (ABCD Parameters Modeling)",
          "creator": "Technogineer",
          "channelUrl": "https://www.youtube.com/@Technogineer",
          "url": "https://www.youtube.com/watch?v=LJB4ZK2nMXI"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — Transmission Lines",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/basic_concepts/transmission-lines/what-is-a-transmission-line.php"
        }
      ]
    },
    {
      "id": "pwr-08",
      "code": "PWR-08",
      "title": "Rotating Machines: Induction & Synchronous Motors",
      "level": "Intermediate",
      "summary": "Analyze rotating magnetic fields, rotor slip, torque-speed characteristics, VFD Volts-per-Hertz drives, and synchronous generators tied to the grid.",
      "tip": "Keep the $V/f$ ratio constant when slowing an induction motor with a VFD below base frequency—otherwise the stator core saturates and overheats.",
      "tags": [
        "induction motor",
        "synchronous generator",
        "slip",
        "torque-speed",
        "VFD"
      ],
      "concepts": [
        "Synchronous speed $n_s = 120f / P$ and rotor slip $s$",
        "Per-phase induction motor equivalent circuit and air-gap power",
        "Torque-speed curve: locked-rotor, pull-up, breakdown, and full-load slip",
        "Variable Frequency Drives (VFDs): constant-torque ($V/f$) vs. field-weakening regions",
        "Synchronous generator excitation ($E_f$), power-angle curve, and reactive V-curves"
      ],
      "formulas": [
        {
          "title": "Synchronous Speed & Slip",
          "latex": "n_s = \\frac{120\\,f}{P} \\; [\\text{RPM}], \\qquad s = \\frac{n_s - n_r}{n_s}",
          "note": "At 60 Hz, a 4-pole motor has n_s = 1800 RPM and typically runs near 1750 RPM."
        },
        {
          "title": "Synchronous Machine Real Power Transfer",
          "latex": "P = \\frac{|E_f|\\,|V_t|}{X_s} \\sin\\delta",
          "note": "Maximum steady-state pullout power occurs at power angle δ = 90°."
        },
        {
          "title": "Mechanical Torque from Air-Gap Power",
          "latex": "T_{\\text{mech}} = \\frac{P_{\\text{ag}}}{\\omega_s} = \\frac{P_{\\text{conv}}}{\\omega_m}",
          "note": "Where ω_s = 2π n_s / 60 is synchronous mechanical speed in rad/s."
        }
      ],
      "videos": [
        {
          "title": "How Electric Motors Work - 3 phase AC induction motors  ac motor",
          "creator": "The Engineering Mindset",
          "channelUrl": "https://www.youtube.com/@EngineeringMindset",
          "url": "https://www.youtube.com/watch?v=59HBoIXzX_c"
        },
        {
          "title": "Induction Motor Basics",
          "creator": "The Engineering Mindset",
          "channelUrl": "https://www.youtube.com/@EngineeringMindset",
          "url": "https://www.youtube.com/watch?v=AOC7uTnxmTI"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — AC Motors & Generators",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/alternating-current/chpt-13/ac-motor-theory/"
        }
      ]
    },
    {
      "id": "pwr-09",
      "code": "PWR-09",
      "title": "Power Electronics: Buck, Boost & Inverters",
      "level": "Intermediate",
      "summary": "Design switch-mode DC-DC converters (Buck, Boost, Buck-Boost, Flyback) and PWM inverters using inductor volt-second balance and capacitor charge balance.",
      "tip": "Always verify inductor saturation current ($I_{\\text{sat}}$), not just RMS current—if the inductor saturates at peak ripple, $L$ collapses and the MOSFET blows.",
      "tags": [
        "power electronics",
        "buck",
        "boost",
        "PWM",
        "inverter",
        "MOSFET"
      ],
      "concepts": [
        "Inductor volt-second balance ($\\langle v_L \\rangle = 0$) and capacitor charge balance ($\\langle i_C \\rangle = 0$)",
        "Buck, Boost, and Buck-Boost topologies in Continuous vs. Discontinuous Conduction Mode",
        "Sizing inductors for ripple current ($\\Delta I_L$) and output capacitors for ripple voltage",
        "MOSFET conduction ($I^2 R_{\\text{DS(on)}}$) vs. switching losses and dead-time",
        "Single-phase H-bridge and three-phase Space Vector PWM (SVPWM) inverters"
      ],
      "formulas": [
        {
          "title": "Buck Converter (CCM) Conversion & Inductor Ripple",
          "latex": "V_{\\text{out}} = D\\,V_{\\text{in}}, \\qquad \\Delta I_L = \\frac{(V_{\\text{in}} - V_{\\text{out}})\\,D}{f_{\\text{sw}}\\,L}",
          "note": "Typical target ΔI_L is 20%–40% of maximum DC load current."
        },
        {
          "title": "Boost & Inverting Buck-Boost (CCM)",
          "latex": "V_{\\text{boost}} = \\frac{V_{\\text{in}}}{1 - D}, \\qquad V_{\\text{buck-boost}} = -V_{\\text{in}} \\frac{D}{1 - D}",
          "note": "In practice, parasitic DCR limits Boost gain above D ≈ 0.85."
        }
      ],
      "videos": [
        {
          "title": "DIY Buck Converter || How to step down DC voltage efficiently",
          "creator": "GreatScott!",
          "channelUrl": "https://www.youtube.com/@greatscottlab",
          "url": "https://www.youtube.com/watch?v=m8rK9gU30v4"
        },
        {
          "title": "Lecture 1: Introduction to Power Electronics",
          "creator": "MIT OpenCourseWare",
          "channelUrl": "https://www.youtube.com/@mitocw",
          "url": "https://www.youtube.com/watch?v=f7oXhDatwtY"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.622 — Power Electronics (Spring 2023)",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-622-power-electronics-spring-2023/"
        },
        {
          "title": "Texas Instruments — Power Topologies Handbook",
          "source": "TI Literature",
          "url": "https://www.ti.com/lit/"
        }
      ]
    },
    {
      "id": "pwr-10",
      "code": "PWR-10",
      "title": "Grid Stability, Solar PV, MPPT & Battery Storage (BESS)",
      "level": "Advanced",
      "summary": "Connect inverter-based resources (solar PV and grid-scale battery storage) to the grid using MPPT algorithms, droop control, and grid-forming inverters.",
      "tip": "Grid-following inverters need a clean PLL lock to grid voltage; under weak-grid conditions, grid-forming virtual synchronous machine control stabilizes frequency.",
      "tags": [
        "solar PV",
        "MPPT",
        "BESS",
        "microgrid",
        "droop control",
        "grid-forming"
      ],
      "concepts": [
        "Solar cell $I$–$V$ and $P$–$V$ curves, irradiance/temperature effects, and MPPT (P&O, Incremental Conductance)",
        "Grid-following (PLL current-source) vs. grid-forming (droop voltage-source) inverters",
        "Frequency–Active Power ($f$–$P$) and Voltage–Reactive Power ($V$–$Q$) droop control",
        "Battery Management Systems (BMS): SoC, SoH, C-rate, cell balancing, and thermal runaway safety"
      ],
      "formulas": [
        {
          "title": "Inverter Droop Control Equations",
          "latex": "\\omega = \\omega^* - m_p (P - P^*), \\qquad V = V^* - n_q (Q - Q^*)",
          "note": "Allows multiple parallel microgrid inverters to share load proportionally without high-speed comms."
        },
        {
          "title": "Stored Battery Energy & C-Rate",
          "latex": "E_{\\text{Wh}} = V_{\\text{nom}} \\times Q_{\\text{Ah}}, \\qquad I_{1\\text{C}} = \\frac{Q_{\\text{Ah}}}{1\\,\\text{h}}",
          "note": "A 2C discharge drains a nominal battery capacity in 30 minutes."
        }
      ],
      "videos": [
        {
          "title": "Solar Charge Controllers Explained: PWM vs MPPT (Engineering Breakdown)",
          "creator": "Modern-Day Edison",
          "channelUrl": "https://www.youtube.com/@TheModernDayEdison",
          "url": "https://www.youtube.com/watch?v=WO3qqpThkxs"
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
          "title": "NREL — Grid-Forming Inverter & Microgrid Research",
          "source": "NREL",
          "url": "https://www.nrel.gov/grid/grid-forming-inverters.html"
        }
      ]
    }
  ]
},
{
  "id": "rf",
  "code": "RF",
  "name": "RF & Microwave Engineering",
  "color": "#0284c7",
  "description": "Transmission lines, VSWR, Smith charts, S-parameters, LNAs, mixers & PLLs, antennas, VNA labs, microstrip filters, and radar systems.",
  "units": [
    {
      "id": "rf-01",
      "code": "RF-01",
      "title": "Transmission Lines & Telegrapher's Equations",
      "level": "Foundation",
      "summary": "Understand why lumped-element KVL breaks down when trace lengths exceed roughly $\\lambda / 10$, and model coax and microstrip lines using characteristic impedance $Z_0$.",
      "tip": "A $50\\,\\Omega$ coax cable does not measure $50\\,\\Omega$ on a DC multimeter—$Z_0$ is the ratio of voltage wave to current wave ($\\sqrt{L/C}$).",
      "tags": [
        "transmission line",
        "Z0",
        "microstrip",
        "wavelength",
        "telegrapher"
      ],
      "concepts": [
        "Electrical length vs. physical length (rule of thumb: $> \\lambda / 10$ requires transmission-line theory)",
        "Distributed $RLGC$ model and characteristic impedance $Z_0$",
        "Phase velocity $v_p = c / \\sqrt{\\varepsilon_{\\text{eff}}}$ in coax and FR-4 microstrip",
        "Lossless vs. low-loss attenuation ($\\alpha$ in Np/m or dB/m)",
        "Input impedance of shorted, open, and quarter-wave transmission-line stubs"
      ],
      "formulas": [
        {
          "title": "Characteristic Impedance & Propagation Constant",
          "latex": "Z_0 = \\sqrt{\\frac{R + j\\omega L}{G + j\\omega C}} \\approx \\sqrt{\\frac{L}{C}}, \\qquad \\lambda = \\frac{v_p}{f} = \\frac{c}{f\\sqrt{\\varepsilon_{\\text{eff}}}}",
          "note": "Standard RF test impedance is 50 Ω (compromise between max power handling at ~30 Ω and min attenuation at ~77 Ω)."
        },
        {
          "title": "Quarter-Wave Impedance Transformer",
          "latex": "Z_{\\text{in}} = \\frac{Z_0^2}{Z_L} \\implies Z_0 = \\sqrt{Z_{\\text{in}}\\,Z_L}",
          "note": "At length l = λ/4, a short circuit transforms into an open circuit and vice versa."
        }
      ],
      "videos": [
        {
          "title": "Electric Power Systems | Solved Problems | Y-Bus Formation & Tuning of Transmission Lines",
          "creator": "Engineering Devotion",
          "channelUrl": "https://www.youtube.com/@EngineeringDevotion",
          "url": "https://www.youtube.com/watch?v=DXRvDctHZy0"
        },
        {
          "title": "#143: Transmission Line Terminations for Digital and RF signals - Intro/Tutorial",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=g_jxh0Qe_FY"
        }
      ],
      "resources": [
        {
          "title": "Microwaves101 — Transmission Lines Encyclopedia",
          "source": "Microwaves101",
          "url": "https://www.microwaves101.com"
        },
        {
          "title": "All About Circuits — 50-Ohm Transmission Lines",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/textbook/alternating-current/chpt-14/50-ohm-cable/"
        }
      ]
    },
    {
      "id": "rf-02",
      "code": "RF-02",
      "title": "Reflection Coefficient, VSWR & Return Loss",
      "level": "Foundation",
      "summary": "Quantify impedance mismatches using the complex reflection coefficient $\\Gamma$, Return Loss (dB), Mismatch Loss, and VSWR.",
      "tip": "Memorize two numbers: $\\text{VSWR} = 2.0\\!:\\!1$ corresponds to $9.54\\text{ dB}$ Return Loss ($11\\%$ reflected power), and $\\text{VSWR} = 1.5\\!:\\!1$ corresponds to $14\\text{ dB}$ Return Loss ($4\\%$ reflected power).",
      "tags": [
        "VSWR",
        "return loss",
        "gamma",
        "reflection",
        "mismatch"
      ],
      "concepts": [
        "Voltage reflection coefficient $\\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$",
        "Voltage Standing Wave Ratio (VSWR) from forward and reflected amplitudes",
        "Return Loss (RL in dB) vs. Mismatch Loss (ML in dB)",
        "Translating practical antenna/PA matching specifications"
      ],
      "formulas": [
        {
          "title": "Reflection Coefficient & VSWR",
          "latex": "\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\qquad \\text{VSWR} = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|}",
          "note": "Perfect match: Γ = 0 and VSWR = 1.0. Total reflection (open/short): |Γ| = 1 and VSWR = ∞."
        },
        {
          "title": "Return Loss & Mismatch Loss (dB)",
          "latex": "\\text{RL} = -20\\log_{10}|\\Gamma| \\; [\\text{dB}], \\qquad \\text{ML} = -10\\log_{10}\\!\\left(1 - |\\Gamma|^2\\right) [\\text{dB}]",
          "note": "Higher Return Loss (e.g., 20 dB) means a better match and less reflected power."
        }
      ],
      "videos": [
        {
          "title": "#158: Directional Coupler Basics & how to sweep SWR of an antenna | Return Loss | VSWR",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=iBK9ZIx9YaY"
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
          "title": "RF Cafe — VSWR & Return Loss Reference",
          "source": "RF Cafe",
          "url": "https://www.rfcafe.com"
        }
      ]
    },
    {
      "id": "rf-03",
      "code": "RF-03",
      "title": "Smith Chart & Impedance Matching Networks",
      "level": "Intermediate",
      "summary": "Plot normalized impedance and admittance on the Smith chart and synthesize L-networks, Pi/T networks, and shunt-stub matches for maximum power transfer.",
      "tip": "On the Smith chart, series components move along constant-resistance ($r$) circles, while shunt components move along constant-conductance ($g$) circles.",
      "tags": [
        "Smith chart",
        "impedance matching",
        "L-network",
        "stub matching",
        "admittance"
      ],
      "concepts": [
        "Normalized impedance $z = Z / Z_0$, constant-resistance circles, and constant-reactance arcs",
        "Impedance ($Z$) vs. Admittance ($Y$) chart overlays ($180^\\circ$ reflection symmetry)",
        "Rotating clockwise toward the generator along constant-$|\\Gamma|$ circles",
        "Two-element L-network matching (high-$Q$ vs. low-$Q$ topologies)",
        "Bandwidth vs. loaded $Q$ tradeoffs in Pi, T, and multi-section matches"
      ],
      "formulas": [
        {
          "title": "Normalized Impedance & Reflection Mapping",
          "latex": "z_L = \\frac{R_L + jX_L}{Z_0}, \\qquad \\Gamma = \\frac{z_L - 1}{z_L + 1}",
          "note": "A full 360° circle around the Smith chart equals half a wavelength (0.5 λ)."
        },
        {
          "title": "L-Network Loaded Quality Factor",
          "latex": "Q = \\sqrt{\\frac{R_{\\text{high}}}{R_{\\text{low}}} - 1}, \\qquad \\text{BW}_{3\\text{dB}} \\approx \\frac{f_0}{Q}",
          "note": "To widen matching bandwidth, cascade intermediate resistance steps (Pi/T or multi-stage L)."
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
          "title": "Alan Wolke, W2AEW, on Smith Charts",
          "creator": "W6SD - The San Fernando Valley Amateur Radio Club",
          "channelUrl": "https://www.youtube.com/@W6SD",
          "url": "https://www.youtube.com/watch?v=7Cj2WZU0K2c"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — Smith Chart Tutorial",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/antennas-propagation/vswr-return-loss/smith-chart.php"
        },
        {
          "title": "Microwaves101 — Smith Chart Guide",
          "source": "Microwaves101",
          "url": "https://www.microwaves101.com"
        }
      ]
    },
    {
      "id": "rf-04",
      "code": "RF-04",
      "title": "S-Parameters & Multi-Port RF Networks",
      "level": "Intermediate",
      "summary": "Replace open/short Z- and Y-parameters with traveling-wave scattering parameters ($S_{11}, S_{21}, S_{12}, S_{22}$) that remain stable at microwave frequencies.",
      "tip": "Always check both the magnitude and phase of $S_{21}$—group delay ($-d\\phi/d\\omega$) reveals phase distortion across wideband filters.",
      "tags": [
        "S-parameters",
        "2-port",
        "S11",
        "S21",
        "insertion loss",
        "Touchstone"
      ],
      "concepts": [
        "Incident ($a_i$) and reflected ($b_i$) normalized power waves",
        "Physical meaning of $S_{11}$ (input reflection), $S_{21}$ (forward gain), $S_{12}$ (reverse isolation), $S_{22}$",
        "Reciprocity ($S = S^T$) and lossless unitary condition ($S^\\dagger S = I$)",
        "Reading Touchstone (`.s2p`) files and cascading networks via T-parameters",
        "Wilkinson power dividers, directional couplers, and ferrites/circulators"
      ],
      "formulas": [
        {
          "title": "Two-Port Scattering Matrix",
          "latex": "\\begin{bmatrix} b_1 \\\\ b_2 \\end{bmatrix} = \\begin{bmatrix} S_{11} & S_{12} \\\\ S_{21} & S_{22} \\end{bmatrix} \\begin{bmatrix} a_1 \\\\ a_2 \\end{bmatrix}",
          "note": "All unused ports are terminated in matched Z_0 loads during measurement."
        },
        {
          "title": "Gain & Insertion Loss in Decibels",
          "latex": "G_{\\text{dB}} = 20\\log_{10}|S_{21}|, \\qquad \\text{IL}_{\\text{dB}} = -20\\log_{10}|S_{21}|",
          "note": "S_11 and S_22 plot directly onto the Smith Chart."
        }
      ],
      "videos": [
        {
          "title": "MINI MIC: R&S ZNA S-Parameters",
          "creator": "Rohde & Schwarz",
          "channelUrl": "https://www.youtube.com/@Rohde-Schwarz",
          "url": "https://www.youtube.com/watch?v=8cwMjvwarvE"
        },
        {
          "title": "Understanding S Parameters",
          "creator": "Rohde & Schwarz",
          "channelUrl": "https://www.youtube.com/@Rohde-Schwarz",
          "url": "https://www.youtube.com/watch?v=-Pi0UbErHTY"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — S-Parameters Basics",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/electronic_components/rf-design/s-parameters-scattering-matrix.php"
        }
      ]
    },
    {
      "id": "rf-05",
      "code": "RF-05",
      "title": "RF Amplifiers, Noise Figure & Linearity (IIP3 / P1dB)",
      "level": "Advanced",
      "summary": "Design unconditionally stable Low-Noise Amplifiers (LNAs) and Power Amplifiers using Rollett's K-factor, Friis cascaded noise figure, $P_{1\\text{dB}}$, and $\\text{IIP3}$.",
      "tip": "By Friis's formula, loss BEFORE the first LNA (coax, filter, switch) adds dB-for-dB directly to total receiver Noise Figure—always keep the front-end LNA close to the antenna.",
      "tags": [
        "LNA",
        "noise figure",
        "Friis",
        "IIP3",
        "P1dB",
        "stability"
      ],
      "concepts": [
        "Thermal noise floor ($-174\\text{ dBm/Hz}$ at $290\\text{ K}$) and receiver MDS sensitivity",
        "Friis equation for cascaded Noise Factor ($F_{\\text{total}}$)",
        "Unconditional stability ($K > 1$ and $|\\Delta| < 1$) and stability circles",
        "1-dB compression point ($P_{1\\text{dB}}$) vs. third-order intercept ($\\text{IIP3}$ / $\\text{OIP3}$)"
      ],
      "formulas": [
        {
          "title": "Receiver Thermal Noise Floor",
          "latex": "N_{\\text{dBm}} = -174\\;\\text{dBm/Hz} + 10\\log_{10}(B) + \\text{NF}_{\\text{dB}}",
          "note": "At room temperature (290 K), kT = -174 dBm/Hz; B is noise bandwidth in Hz."
        },
        {
          "title": "Friis Cascaded Noise Factor",
          "latex": "F_{\\text{total}} = F_1 + \\frac{F_2 - 1}{G_1} + \\frac{F_3 - 1}{G_1 G_2} + \\cdots",
          "note": "Use linear ratios (F = 10^(NF/10), G = 10^(G_dB/10)), not decibels, inside the formula."
        },
        {
          "title": "Third-Order Intercept Rule of Thumb",
          "latex": "\\text{OIP3}_{\\text{dBm}} \\approx P_{1\\text{dB,out}} + 9.6\\;\\text{dB}",
          "note": "Third-order intermodulation products (2f_1 - f_2) grow 3 dB for every 1 dB input increase."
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
          "title": "167. Noise: Noise in simple amplifiers, Input Referred voltage and Current Noise",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=SrZPZOHBmkM"
        }
      ],
      "resources": [
        {
          "title": "RF Cafe — Noise Figure & Cascade Analysis",
          "source": "RF Cafe",
          "url": "https://www.rfcafe.com"
        }
      ]
    },
    {
      "id": "rf-06",
      "code": "RF-06",
      "title": "Mixers, Oscillators, PLLs & Receiver Architectures",
      "level": "Advanced",
      "summary": "Understand frequency translation, image rejection, VCO phase noise, and integer-N / fractional-N Phase-Locked Loops inside superheterodyne and zero-IF radios.",
      "tip": "In a superheterodyne receiver, always place a bandpass pre-selector filter before the mixer—otherwise signals at $f_{\\text{image}}$ downconvert right on top of your IF.",
      "tags": [
        "mixer",
        "PLL",
        "VCO",
        "phase noise",
        "superheterodyne",
        "IF"
      ],
      "concepts": [
        "Frequency mixing ($f_{\\text{IF}} = |f_{\\text{RF}} \\pm f_{\\text{LO}}|$) and conversion loss",
        "Image frequency problem in superheterodyne vs. I/Q imbalance in zero-IF receivers",
        "Barkhausen oscillation criteria and Leeson's phase noise model ($\\text{dBc/Hz}$)",
        "PLL architecture: Phase-Frequency Detector, charge pump, loop filter, VCO, and divider"
      ],
      "formulas": [
        {
          "title": "Image Frequency (High-Side LO Injection)",
          "latex": "f_{\\text{LO}} = f_{\\text{RF}} + f_{\\text{IF}} \\implies f_{\\text{image}} = f_{\\text{RF}} + 2 f_{\\text{IF}}",
          "note": "Higher IF pushes the image frequency farther away, relaxing RF front-end filter roll-off."
        },
        {
          "title": "Integer-N PLL Output Frequency",
          "latex": "f_{\\text{out}} = N \\cdot f_{\\text{ref}}",
          "note": "Fractional-N PLLs allow fine frequency steps without sacrificing high PFD comparison frequency."
        }
      ],
      "videos": [
        {
          "title": "#83: Basics of RF Mixers in Radio Receivers / Mixer Tutorial / Frequency Conversion",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=Mm7WfVzr1ao"
        },
        {
          "title": "187N. Intro. to phase-locked loops (PLL) noise",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=aVd7vAeJYzk"
        }
      ],
      "resources": [
        {
          "title": "Analog Devices — RF & PLL Tutorials",
          "source": "Analog Devices",
          "url": "https://www.analog.com/en/resources/design-notes/tutorials/mt-010.html"
        }
      ]
    },
    {
      "id": "rf-07",
      "code": "RF-07",
      "title": "Antennas, Propagation & RF Link Budgets",
      "level": "Intermediate",
      "summary": "Compute Friis free-space path loss, antenna gain (dBi), radiation patterns, Fresnel clearance, and end-to-end wireless link margins.",
      "tip": "Never evaluate a PCB chip or trace antenna without its exact ground plane size and enclosure—the ground plane is the other half of the antenna.",
      "tags": [
        "antennas",
        "Friis",
        "link budget",
        "dBi",
        "EIRP",
        "dipole",
        "patch"
      ],
      "concepts": [
        "Dipole ($2.15\\text{ dBi}$), quarter-wave monopole, microstrip patch, and PCB IFA antennas",
        "Reactive near-field vs. radiating far-field (Fraunhofer distance $2D^2 / \\lambda$)",
        "Directivity, radiation efficiency, gain (dBi), polarization loss, and EIRP",
        "Friis free-space path loss, Fresnel zone clearance, and multipath fading",
        "Building an end-to-end wireless link budget"
      ],
      "formulas": [
        {
          "title": "Friis Free-Space Path Loss (dB)",
          "latex": "\\text{FSPL}_{\\text{dB}} = 20\\log_{10}(d) + 20\\log_{10}(f) + 20\\log_{10}\\!\\left(\\frac{4\\pi}{c}\\right)",
          "note": "Doubling distance or doubling frequency increases free-space path loss by 6 dB."
        },
        {
          "title": "Received Power Link Equation",
          "latex": "P_r\\;[\\text{dBm}] = P_t + G_t + G_r - \\text{FSPL} - L_{\\text{misc}}",
          "note": "Link Margin = P_r - Receiver Sensitivity (target ≥ 10–15 dB for reliable outdoor links)."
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
          "title": "ESP32 + PCB Antenna Hardware Design Tutorial - Phil's Lab #90",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=yxU_Kw2de08"
        }
      ],
      "resources": [
        {
          "title": "Electronics-Notes — Antennas & Propagation",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/antennas-propagation/"
        }
      ]
    },
    {
      "id": "rf-08",
      "code": "RF-08",
      "title": "VNA Calibration (SOLT) & Spectrum Analyzer Labs",
      "level": "Intermediate",
      "summary": "Operate Vector Network Analyzers and Spectrum Analyzers accurately: SOLT calibration, port extensions, RBW/VBW, noise floor, and fixture de-embedding.",
      "tip": "Before probing an unknown amplifier output on a spectrum analyzer, insert an external 20 dB attenuator—an overloaded input mixer creates fake harmonics and can fry the front end.",
      "tags": [
        "VNA",
        "NanoVNA",
        "SOLT",
        "spectrum analyzer",
        "RBW",
        "de-embedding"
      ],
      "concepts": [
        "1-port and 2-port SOLT (Short-Open-Load-Thru) calibration to set the reference plane",
        "IF bandwidth, sweep points, and electrical delay / port extensions",
        "Spectrum analyzer RBW vs. VBW and Displayed Average Noise Level (DANL)",
        "External attenuators and DC blocks for instrument protection"
      ],
      "formulas": [
        {
          "title": "Spectrum Analyzer RBW Noise Floor Shift",
          "latex": "\\Delta N_{\\text{dB}} = 10\\log_{10}\\!\\left(\\frac{\\text{RBW}_{\\text{new}}}{\\text{RBW}_{\\text{old}}}\\right)",
          "note": "Narrowing RBW by a factor of 10 lowers the displayed noise floor by 10 dB at the cost of slower sweep time."
        },
        {
          "title": "Electrical Delay Compensation",
          "latex": "\\tau = \\frac{\\ell}{v_p} = \\frac{\\ell\\sqrt{\\varepsilon_{\\text{eff}}}}{c}",
          "note": "Shifts the VNA reference plane forward along a coaxial pigtail or PCB launch trace."
        }
      ],
      "videos": [
        {
          "title": "#314: How to use the NanoVNA to sweep / measure an antenna system's SWR and optimize its tuning",
          "creator": "w2aew",
          "channelUrl": "https://www.youtube.com/@w2aew",
          "url": "https://www.youtube.com/watch?v=xa6dqx9udcg"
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
          "title": "Rohde & Schwarz — VNA & RF Measurement Guides",
          "source": "Rohde & Schwarz",
          "url": "https://www.rohde-schwarz.com"
        }
      ]
    },
    {
      "id": "rf-09",
      "code": "RF-09",
      "title": "RF Filters, Resonators & Microstrip Coupled Lines",
      "level": "Advanced",
      "summary": "Synthesize lumped LC and distributed microwave filters (Richards' transform, Kuroda identities, edge-coupled bandpass filters, and SAW/BAW resonators).",
      "tip": "At GHz frequencies, discrete SMD inductors suffer low self-resonant frequencies—distributed microstrip hairpins or stepped-impedance filters replace lumped coils.",
      "tags": [
        "RF filter",
        "coupled line",
        "microstrip",
        "resonator",
        "Richards",
        "Kuroda"
      ],
      "concepts": [
        "Low-pass prototype $g$-values ($g_0, g_1, \\ldots, g_n$) and frequency/impedance scaling",
        "Low-pass to bandpass transformation and resonator unloaded $Q_u$ insertion loss",
        "Richards' transformation and Kuroda's identities for distributed stub filters",
        "Parallel-coupled half-wave microstrip bandpass filter synthesis (even/odd-mode $Z_{0e}, Z_{0o}$)"
      ],
      "formulas": [
        {
          "title": "Filter Passband Insertion Loss from Unloaded Q",
          "latex": "\\Delta L_{A0} \\approx 4.343\\,\\frac{f_0}{\\text{BW}\\cdot Q_u}\\sum_{k=1}^{n} g_k \\; [\\text{dB}]",
          "note": "Narrower fractional bandwidths demand dramatically higher resonator Q_u."
        }
      ],
      "videos": [
        {
          "title": "Learn to Read Electrical Single Line Diagrams (SLD) Using These 5 Simple Steps",
          "creator": "Gaurav J - TheElectricalGuy",
          "channelUrl": "https://www.youtube.com/@GauravJ",
          "url": "https://www.youtube.com/watch?v=YhztPlQUIkE"
        },
        {
          "title": "Single Line Diagram of Power System | Explained | TheElectricalGuy",
          "creator": "Gaurav J - TheElectricalGuy",
          "channelUrl": "https://www.youtube.com/@GauravJ",
          "url": "https://www.youtube.com/watch?v=gpbBhZcLrWs"
        }
      ],
      "resources": [
        {
          "title": "Microwaves101 — Microwave Filter Design",
          "source": "Microwaves101",
          "url": "https://www.microwaves101.com"
        }
      ]
    },
    {
      "id": "rf-10",
      "code": "RF-10",
      "title": "Radar Fundamentals, Doppler & Phased Arrays",
      "level": "Advanced",
      "summary": "Derive the radar range equation, pulse-Doppler velocity resolution, range-Doppler ambiguity, FMCW chirp radar, and electronic beam steering with phased arrays.",
      "tip": "FMCW automotive and robotics radars map target range directly to beat frequency ($f_b$), letting modest-speed ADCs measure centimeter distances at 77 GHz.",
      "tags": [
        "radar",
        "FMCW",
        "Doppler",
        "phased array",
        "beamforming",
        "RCS"
      ],
      "concepts": [
        "Monostatic radar range equation ($1/R^4$ path dependence) and Radar Cross Section ($\\sigma$)",
        "Pulse Repetition Frequency (PRF), unambiguous range, and Doppler velocity shift",
        "FMCW chirp radar: beat frequency range & 2D-FFT range-Doppler maps",
        "Linear phased array steering ($\\Delta\\phi = k d \\sin\\theta$) and grating lobes ($d \\le \\lambda / 2$)"
      ],
      "formulas": [
        {
          "title": "Radar Range Equation",
          "latex": "P_r = \\frac{P_t\\,G^2\\,\\lambda^2\\,\\sigma}{(4\\pi)^3 R^4}",
          "note": "Because power spreads spherically both outbound and inbound, received power falls as 1/R⁴."
        },
        {
          "title": "Phased Array Progressive Phase Shift",
          "latex": "\\Delta\\phi = \\frac{2\\pi d}{\\lambda}\\sin\\theta_0",
          "note": "Keep element spacing d ≤ λ/2 to avoid grating lobes when steering to large angles."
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
          "title": "Phased Array Tutorials - Introduction",
          "creator": "Anurag Bhargava",
          "channelUrl": "https://www.youtube.com/@BhargavaAnurag",
          "url": "https://www.youtube.com/watch?v=3GkRUMZJG_s"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW — Radar Systems Engineering",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu"
        }
      ]
    }
  ]
},
{
  "id": "embedded",
  "code": "EMB",
  "name": "Embedded Systems & Firmware",
  "color": "#059669",
  "description": "Bare-metal C, clock trees & PWM, NVIC & DMA, serial buses, ADC/DAC interfacing, FreeRTOS, bootloaders, hardware debug, Embedded Linux, and safety-critical firmware.",
  "units": [
    {
      "id": "emb-01",
      "code": "EMB-01",
      "title": "Bare-Metal C, Bitwise Ops & Register Programming",
      "level": "Foundation",
      "summary": "Control microcontroller hardware directly without bloat: `volatile` semantics, memory-mapped I/O registers, bitmasks, fixed-width types, and GPIO drive modes.",
      "tip": "Use `volatile` on every pointer to a peripheral register or ISR-shared flag—without it, `-O2` compiler optimization will cache the value in a CPU register and break your loop.",
      "tags": [
        "bare-metal",
        "C",
        "volatile",
        "registers",
        "bitmask",
        "GPIO"
      ],
      "concepts": [
        "`stdint.h` fixed-width types (`uint8_t`, `uint32_t`) and little vs. big endianness",
        "Bitwise set, clear, toggle, and multi-bit mask/shift operations",
        "Why `volatile` prevents unwanted compiler caching on MMIO and ISR flags",
        "Memory-mapped peripheral structs and CMSIS header conventions",
        "GPIO output stages: push-pull vs. open-drain and internal pull-up/pull-down"
      ],
      "formulas": [
        {
          "title": "Atomic Bit Manipulation Patterns (C)",
          "latex": "\\text{Set: } R \\,|\\!= (1\\text{U} \\ll n), \\qquad \\text{Clear: } R \\,\\&\\!= \\sim(1\\text{U} \\ll n), \\qquad \\text{Toggle: } R \\,\\wedge\\!= (1\\text{U} \\ll n)",
          "note": "On STM32/ARM MCUs, prefer atomic BSRR registers over read-modify-write ODR when ISRs also touch the port."
        }
      ],
      "videos": [
        {
          "title": "187N. Intro. to phase-locked loops (PLL) noise",
          "creator": "Ali Hajimiri (Academy)",
          "channelUrl": "https://www.youtube.com/@AliHajimiriChannel",
          "url": "https://www.youtube.com/watch?v=aVd7vAeJYzk"
        },
        {
          "title": "Hands-On STM32 Projects with Fastbit Nano | Getting started guide",
          "creator": "Fastbit Embedded Brain Academy",
          "channelUrl": "https://www.youtube.com/@FastbitEmbeddedBrainAcademy",
          "url": "https://www.youtube.com/watch?v=yoEcVKjgN8Y"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Microcontroller Programming",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/technical-articles/"
        }
      ]
    },
    {
      "id": "emb-02",
      "code": "EMB-02",
      "title": "Clock Trees, Timers, PWM & Input Capture",
      "level": "Foundation",
      "summary": "Configure PLL clock trees, hardware timers, edge/center-aligned PWM modulation, hardware quadrature encoders, and microsecond timing.",
      "tip": "Watch the `ARR + 1` and `PSC + 1` off-by-one rule in hardware timers—a 16-bit timer set to `ARR = 999` counts 1,000 ticks (0 through 999).",
      "tags": [
        "timers",
        "PWM",
        "clock tree",
        "PLL",
        "prescaler",
        "encoder"
      ],
      "concepts": [
        "Internal RC (HSI) vs. crystal (HSE) oscillators, PLL multipliers, and AHB/APB buses",
        "Timer prescaler (PSC), auto-reload (ARR), and capture/compare (CCR) registers",
        "Edge-aligned vs. center-aligned PWM (essential for motor drives!)",
        "Input capture pulse measurement and hardware quadrature encoder interfaces"
      ],
      "formulas": [
        {
          "title": "Hardware Timer Tick & PWM Frequency",
          "latex": "f_{\\text{tick}} = \\frac{f_{\\text{clk}}}{\\text{PSC} + 1}, \\qquad f_{\\text{PWM}} = \\frac{f_{\\text{clk}}}{(\\text{PSC} + 1)(\\text{ARR} + 1)}",
          "note": "Duty cycle = CCRx / (ARR + 1)."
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
          "title": "Electronics-Tutorials — Pulse Width Modulation",
          "source": "Electronics-Tutorials",
          "url": "https://www.electronics-tutorials.ws/blog/pulse-width-modulation.html"
        }
      ]
    },
    {
      "id": "emb-03",
      "code": "EMB-03",
      "title": "Interrupts (NVIC), Exceptions & DMA Engines",
      "level": "Intermediate",
      "summary": "Write deterministic, low-latency ISRs, manage ARM Cortex-M NVIC priorities, and offload peripheral transfers cleanly using Direct Memory Access.",
      "tip": "On Cortex-M, lower numerical NVIC priority means HIGHER urgency—and never call `printf()` or `malloc()` inside an ISR.",
      "tags": [
        "interrupts",
        "NVIC",
        "ISR",
        "DMA",
        "latency",
        "ring buffer"
      ],
      "concepts": [
        "Polling vs. Interrupts vs. DMA CPU overhead",
        "ARM Cortex-M NVIC preemption priority, sub-priority, and tail-chaining",
        "ISR best practices: short execution, deferred processing, lock-free SPSC ring buffers",
        "Normal vs. circular DMA, half-transfer/transfer-complete double buffering"
      ],
      "formulas": [
        {
          "title": "Power-of-Two Lock-Free Ring Buffer Wrap",
          "latex": "\\text{next} = (\\text{head} + 1) \\;\\&\\; (N - 1) \\qquad (N = 2^k)",
          "note": "Replaces slow integer modulo (%) on small microcontrollers with a single-cycle bitwise AND."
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
          "title": "Hands-On STM32 Projects with Fastbit Nano | Getting started guide",
          "creator": "Fastbit Embedded Brain Academy",
          "channelUrl": "https://www.youtube.com/@FastbitEmbeddedBrainAcademy",
          "url": "https://www.youtube.com/watch?v=yoEcVKjgN8Y"
        }
      ],
      "resources": [
        {
          "title": "FreeRTOS & Cortex-M Interrupt Guidelines",
          "source": "FreeRTOS.org",
          "url": "https://www.freertos.org"
        }
      ]
    },
    {
      "id": "emb-04",
      "code": "EMB-04",
      "title": "Serial Buses: UART, SPI, I2C, CAN & USB",
      "level": "Foundation",
      "summary": "Master every wire, timing diagram, pull-up resistor, and framing rule of the five essential embedded communication buses.",
      "tip": "I2C lines are open-drain and NEVER actively driven high—if SDA/SCL look rounded like shark fins on your scope, lower your pull-up resistor values.",
      "tags": [
        "UART",
        "SPI",
        "I2C",
        "CAN",
        "USB",
        "RS-485",
        "serial"
      ],
      "concepts": [
        "UART / RS-232 / RS-485: baud rate mismatch tolerance (< ~2%), framing, RTS/CTS",
        "SPI: MOSI/MISO/SCLK/CS, CPOL/CPHA modes 0–3, full-duplex DMA",
        "I2C: open-drain SDA/SCL, pull-up sizing, 7-bit addressing, ACK/NACK, clock stretching",
        "CAN / CAN-FD: differential bus, $120\\,\\Omega$ end termination, non-destructive arbitration",
        "USB fundamentals: enumeration, descriptors, CDC/HID endpoints, $90\\,\\Omega$ differential pair"
      ],
      "formulas": [
        {
          "title": "I2C Pull-Up Resistor Bounds",
          "latex": "R_{p,\\min} = \\frac{V_{DD} - V_{OL,\\max}}{I_{OL}}, \\qquad R_{p,\\max} = \\frac{t_r}{0.8473\\,C_{\\text{bus}}}",
          "note": "Typical 400 kHz I2C buses use 2.2 kΩ – 4.7 kΩ pull-ups depending on trace capacitance."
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
          "title": "Texas Instruments — I2C Bus Pullup Resistor Calculation",
          "source": "TI Application Reports",
          "url": "https://www.ti.com/lit/"
        },
        {
          "title": "Electronics-Notes — Serial Bus Standards",
          "source": "Electronics-Notes",
          "url": "https://www.electronics-notes.com/articles/connectivity/"
        }
      ]
    },
    {
      "id": "emb-05",
      "code": "EMB-05",
      "title": "ADC, DAC & Mixed-Signal Sensor Interfacing",
      "level": "Intermediate",
      "summary": "Sample analog sensors without aliasing or source-loading errors: SAR vs. Delta-Sigma ADCs, anti-aliasing filters, ENOB, and fixed-point scaling.",
      "tip": "High-impedance resistor dividers (like 1 MΩ) feeding a SAR ADC droop during sampling because the internal sample capacitor draws a burst of charge—buffer with an op-amp or add a charge-bucket capacitor.",
      "tags": [
        "ADC",
        "DAC",
        "SAR",
        "quantization",
        "aliasing",
        "sensors"
      ],
      "concepts": [
        "SAR vs. Delta-Sigma vs. Flash ADC speed/resolution tradeoffs",
        "Quantization noise, ENOB, INL/DNL, and voltage reference noise",
        "Sample-and-hold RC settling time and maximum source impedance",
        "Anti-aliasing low-pass filters before sampling",
        "Fixed-point arithmetic (Q-format) for fast integer sensor math"
      ],
      "formulas": [
        {
          "title": "Ideal ADC Quantization SNR & ENOB",
          "latex": "\\text{LSB} = \\frac{V_{\\text{ref}}}{2^N}, \\qquad \\text{SNR}_{\\text{ideal}} = 6.02\\,N + 1.76 \\; [\\text{dB}]",
          "note": "Real converters specify ENOB = (SINAD - 1.76) / 6.02."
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
          "title": "Analog Devices — ADC & DAC Tutorial Series (MT-010+)",
          "source": "Analog Devices",
          "url": "https://www.analog.com/en/resources/design-notes/tutorials/mt-010.html"
        }
      ]
    },
    {
      "id": "emb-06",
      "code": "EMB-06",
      "title": "RTOS Architecture: FreeRTOS Tasks, Queues & Mutexes",
      "level": "Intermediate",
      "summary": "Architect concurrent firmware without race conditions or deadlocks using preemptive tasks, queues, semaphores, and priority-inheritance mutexes.",
      "tip": "Never use a binary semaphore to protect a shared resource between tasks of different priorities—use a Mutex so Priority Inheritance prevents unbounded priority inversion.",
      "tags": [
        "RTOS",
        "FreeRTOS",
        "tasks",
        "mutex",
        "semaphore",
        "queue",
        "priority inversion"
      ],
      "concepts": [
        "Bare-metal superloop vs. preemptive RTOS scheduler and SysTick tick rate",
        "Task states (Running, Ready, Blocked, Suspended) and per-task stack sizing",
        "Thread-safe data passing via Queues and Stream Buffers",
        "Binary/Counting Semaphores (signaling) vs. Mutexes (ownership + priority inheritance)",
        "Deadlock avoidance and `*FromISR()` API rules"
      ],
      "formulas": [
        {
          "title": "Liu–Layland Rate Monotonic Schedulability Bound",
          "latex": "U = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n\\!\\left(2^{1/n} - 1\\right) \\xrightarrow{n\\to\\infty} \\ln(2) \\approx 0.693",
          "note": "Guarantees all periodic tasks meet deadlines when CPU utilization stays below ~69.3%."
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
          "title": "Hands-On STM32 Projects with Fastbit Nano | Getting started guide",
          "creator": "Fastbit Embedded Brain Academy",
          "channelUrl": "https://www.youtube.com/@FastbitEmbeddedBrainAcademy",
          "url": "https://www.youtube.com/watch?v=yoEcVKjgN8Y"
        }
      ],
      "resources": [
        {
          "title": "FreeRTOS Official Kernel Documentation",
          "source": "FreeRTOS.org",
          "url": "https://www.freertos.org"
        }
      ]
    },
    {
      "id": "emb-07",
      "code": "EMB-07",
      "title": "Linker Scripts, Memory Map, Bootloaders & OTA",
      "level": "Advanced",
      "summary": "Control exactly where Flash, SRAM, `.text`, `.data`, `.bss`, stack, and heap reside, and build fail-safe A/B bootloaders with CRC verification.",
      "tip": "Initialized globals live in BOTH Flash (LMA) and RAM (VMA)—your `Reset_Handler` must copy `.data` from Flash to RAM and zero `.bss` before calling `main()`.",
      "tags": [
        "linker script",
        "ELF",
        "bootloader",
        "flash",
        "OTA",
        "vector table"
      ],
      "concepts": [
        "ELF sections: `.isr_vector`, `.text`, `.rodata`, `.data` (LMA vs. VMA), `.bss`",
        "Inspecting `.map` files and `arm-none-eabi-size` to catch RAM/Flash bloat",
        "Startup code (`Reset_Handler`) and `SystemInit()`",
        "Dual-bank A/B bootloaders, `SCB->VTOR` relocation, and CRC32 image validation"
      ],
      "formulas": [
        {
          "title": "Static Flash & RAM Footprint",
          "latex": "\\text{Flash} = \\text{.text} + \\text{.rodata} + \\text{.data}, \\qquad \\text{RAM} = \\text{.data} + \\text{.bss} + \\text{Stack} + \\text{Heap}",
          "note": "Keep dynamic malloc() out of long-running bare-metal firmware to avoid heap fragmentation."
        }
      ],
      "videos": [
        {
          "title": "STM32 Linker Script from scratch | Bare Metal Tutorial",
          "creator": "AsabreTech",
          "channelUrl": "https://www.youtube.com/@asabretech",
          "url": "https://www.youtube.com/watch?v=RD2l39sArBQ"
        },
        {
          "title": "Hands-On STM32 Projects with Fastbit Nano | Getting started guide",
          "creator": "Fastbit Embedded Brain Academy",
          "channelUrl": "https://www.youtube.com/@FastbitEmbeddedBrainAcademy",
          "url": "https://www.youtube.com/watch?v=yoEcVKjgN8Y"
        }
      ],
      "resources": [
        {
          "title": "GNU LD Linker Script Documentation",
          "source": "GNU Binutils",
          "url": "https://sourceware.org/binutils/docs/ld/Scripts.html"
        }
      ]
    },
    {
      "id": "emb-08",
      "code": "EMB-08",
      "title": "Hardware Debugging: SWD, Logic Analyzers & Low Power",
      "level": "Intermediate",
      "summary": "Diagnose ARM HardFaults, bus timing glitches, and battery drain using SWD breakpoints, SWO/RTT trace, logic analyzers, and deep-sleep profiling.",
      "tip": "When debugging an ARM HardFault, inspect the stacked Program Counter (`PC`) and Link Register (`LR`) plus `SCB->CFSR` to jump straight to the offending instruction.",
      "tags": [
        "SWD",
        "JTAG",
        "logic analyzer",
        "hardfault",
        "low power",
        "sleep"
      ],
      "concepts": [
        "SWD (`SWDIO`/`SWCLK`) vs. JTAG vs. SEGGER RTT / ITM SWO trace",
        "Decoding ARM Cortex-M HardFault registers (`CFSR`, `HFSR`, `BFAR`)",
        "Using logic analyzers to decode SPI/I2C/UART and catch setup/hold bugs",
        "Sleep/Stop/Standby low-power modes, floating-pin leakage, and wake sources"
      ],
      "formulas": [
        {
          "title": "Average Current & Battery Life",
          "latex": "I_{\\text{avg}} = \\frac{I_{\\text{active}} t_{\\text{active}} + I_{\\text{sleep}} t_{\\text{sleep}}}{t_{\\text{active}} + t_{\\text{sleep}}}, \\qquad T_{\\text{life}} \\approx 0.85\\,\\frac{Q_{\\text{mAh}}}{I_{\\text{avg,mA}}}",
          "note": "A 0.85 derating factor accounts for battery self-discharge and cutoff voltage."
        }
      ],
      "videos": [
        {
          "title": "Formation of Y Bus Matrix - Step by Step Method - Load Flow Studies - Power System 3",
          "creator": "Ekeeda",
          "channelUrl": "https://www.youtube.com/@Ekeeda",
          "url": "https://www.youtube.com/watch?v=q15ss-L3c0o"
        },
        {
          "title": "EEVblog #279 - How NOT To Blow Up Your Oscilloscope!",
          "creator": "EEVblog",
          "channelUrl": "https://www.youtube.com/@EEVblog",
          "url": "https://www.youtube.com/watch?v=xaELqAo4kkQ"
        }
      ],
      "resources": [
        {
          "title": "All About Circuits — Embedded Debugging Guides",
          "source": "All About Circuits",
          "url": "https://www.allaboutcircuits.com/technical-articles/"
        }
      ]
    },
    {
      "id": "emb-09",
      "code": "EMB-09",
      "title": "Embedded Linux, Yocto & Device Trees (DTS)",
      "level": "Advanced",
      "summary": "Move beyond bare-metal MCUs to application processors (SoCs): U-Boot, Linux kernel configuration, Device Tree hardware descriptions, and Yocto/Buildroot images.",
      "tip": "If an I2C/SPI device doesn't appear under `/dev` on Embedded Linux, check the `.dts` pinmux `pinctrl` and `status = \"okay\"` before blaming the driver.",
      "tags": [
        "Embedded Linux",
        "Yocto",
        "Buildroot",
        "Device Tree",
        "U-Boot",
        "sysfs"
      ],
      "concepts": [
        "Embedded boot chain: ROM Bootloader → SPL → U-Boot → Linux Kernel + RootFS",
        "Writing Device Tree Source (`.dts` / `.dtsi`) nodes for I2C, SPI, and GPIO pinmux",
        "User-space hardware access (`/dev/spidev`, `libgpiod`) vs. kernel character drivers",
        "Building reproducible root filesystems with Buildroot and Yocto Project"
      ],
      "formulas": [
        {
          "title": "Boot Sequence Flow",
          "latex": "\\text{BootROM} \\longrightarrow \\text{SPL} \\longrightarrow \\text{U-Boot} \\longrightarrow \\text{Kernel} + \\text{DTB} \\longrightarrow \\text{init / systemd}",
          "note": "The flattened Device Tree Blob (.dtb) tells the generic ARM/RISC-V kernel what hardware exists on the board."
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
          "title": "Understanding Zephyr RTOS – Tutorial Series by Shawn Hymel on DigiKey YT Channel",
          "creator": "GONELA MANU PRAKASH",
          "channelUrl": "https://www.youtube.com/@gonelamanuprakash4487",
          "url": "https://www.youtube.com/watch?v=eW7njrct6KA"
        }
      ],
      "resources": [
        {
          "title": "Bootlin — Free Embedded Linux & Kernel Training Docs",
          "source": "Bootlin",
          "url": "https://bootlin.com/docs/"
        }
      ]
    },
    {
      "id": "emb-10",
      "code": "EMB-10",
      "title": "Watchdogs, Brownout & Safety-Critical Firmware (MISRA-C)",
      "level": "Advanced",
      "summary": "Harden mission-critical firmware against cosmic bit-flips, brownouts, and memory corruption using hardware watchdogs, static analysis, and MISRA-C rules.",
      "tip": "Never feed the Independent Watchdog (IWDG) inside a timer interrupt—if the main loop hangs while interrupts still fire, the watchdog will never reset the system.",
      "tags": [
        "watchdog",
        "MISRA-C",
        "brownout",
        "safety",
        "static analysis",
        "CRC"
      ],
      "concepts": [
        "Independent (IWDG) vs. Windowed Watchdog (WWDG) and task heartbeat aggregation",
        "Brownout Reset (BOR) thresholds and Power-Fail Warning interrupts",
        "MISRA-C defensive coding: no recursion, no dynamic allocation after init, bounded loops",
        "Static analysis (`cppcheck`, `clang-tidy`) and hardware-in-the-loop (HIL) unit testing"
      ],
      "formulas": [
        {
          "title": "Watchdog Timeout Window",
          "latex": "t_{\\text{min}} < t_{\\text{kick}} < t_{\\text{max}}",
          "note": "Windowed watchdogs catch both hung code (too slow) and runaway loops (too fast)."
        }
      ],
      "videos": [
        {
          "title": "STM32 Independent Watchdog (IWDG) Explained | Prevent Firmware Freezes",
          "creator": "Steppe School",
          "channelUrl": "https://www.youtube.com/@steppeschool3629",
          "url": "https://www.youtube.com/watch?v=_Q7nhAwS2qs"
        },
        {
          "title": "STM32H7 ADC + DMA + Timer Firmware Tutorial - Phil's Lab #138",
          "creator": "Phil’s Lab",
          "channelUrl": "https://www.youtube.com/@PhilsLab",
          "url": "https://www.youtube.com/watch?v=_K3GvQkyarg"
        }
      ],
      "resources": [
        {
          "title": "Barr Group — Embedded C Coding Standard",
          "source": "Barr Group",
          "url": "https://barrgroup.com/embedded-systems/books/embedded-c-coding-standard"
        }
      ]
    }
  ]
},
{
  "id": "robotics",
  "code": "ROB",
  "name": "Robotics, Mechatronics & Controls",
  "color": "#2563eb",
  "description": "Transfer functions, Root Locus & Bode/Nyquist, PID, state-space LQR, kinematics, Kalman/SLAM, BLDC/FOC motor drives, ROS 2, dynamics, and computer vision.",
  "units": [
    {
      "id": "rob-01",
      "code": "ROB-01",
      "title": "System Modeling, Laplace & Transfer Functions",
      "level": "Foundation",
      "summary": "Translate mechanical, electrical, and electromechanical plants into $s$-domain transfer functions and analyze transient step responses.",
      "tip": "A second-order system's damping ratio $\\zeta$ alone determines percent overshoot—whereas $\\zeta\\omega_n$ determines how fast the oscillations die out.",
      "tags": [
        "transfer function",
        "Laplace",
        "block diagram",
        "poles",
        "zeros"
      ],
      "concepts": [
        "Linearizing nonlinear plants around an operating equilibrium",
        "Laplace-domain transfer functions $G(s) = Y(s)/U(s)$ and block diagram algebra",
        "Poles, zeros, DC gain, and dominant-pole approximation",
        "1st-order time constant ($\\tau$) and 2nd-order damping ($\\zeta$) & natural frequency ($\\omega_n$)"
      ],
      "formulas": [
        {
          "title": "Canonical Second-Order Transfer Function",
          "latex": "G(s) = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "note": "Underdamped (0 < ζ < 1) oscillates; critically damped (ζ = 1) is fastest without overshoot."
        },
        {
          "title": "Percent Overshoot & 2% Settling Time",
          "latex": "\\%\\text{OS} = 100\\,e^{-\\frac{\\zeta\\pi}{\\sqrt{1-\\zeta^2}}}, \\qquad T_s \\approx \\frac{4}{\\zeta\\omega_n}",
          "note": "At ζ = 0.707, overshoot is ~4.3%."
        }
      ],
      "videos": [
        {
          "title": "Medium Transmission Line in Power System (ABCD Parameters Modeling)",
          "creator": "Technogineer",
          "channelUrl": "https://www.youtube.com/@Technogineer",
          "url": "https://www.youtube.com/watch?v=LJB4ZK2nMXI"
        },
        {
          "title": "Control Systems Lectures - Transfer Functions",
          "creator": "Brian Douglas",
          "channelUrl": "https://www.youtube.com/@BrianBDouglas",
          "url": "https://www.youtube.com/watch?v=RJleGwXorUk"
        }
      ],
      "resources": [
        {
          "title": "CTMS — Control Tutorials for MATLAB & Simulink",
          "source": "University of Michigan",
          "url": "https://ctms.engin.umich.edu"
        }
      ]
    },
    {
      "id": "rob-02",
      "code": "ROB-02",
      "title": "Stability, Root Locus & Frequency Design (Bode/Nyquist)",
      "level": "Intermediate",
      "summary": "Guarantee closed-loop stability and robustness to plant uncertainty using Routh-Hurwitz, Root Locus, Bode Gain/Phase Margin, and the Nyquist criterion.",
      "tip": "Target a Phase Margin of $45^\\circ$ to $60^\\circ$ and a Gain Margin $\\ge 6\\text{ dB}$. Pure time delays add phase lag ($-\\omega\\tau_d$) without changing magnitude, eroding Phase Margin at high crossover frequencies.",
      "tags": [
        "stability",
        "root locus",
        "Bode",
        "Nyquist",
        "phase margin",
        "gain margin"
      ],
      "concepts": [
        "BIBO stability and left-half vs. right-half $s$-plane poles",
        "Routh-Hurwitz criterion for exact gain stability bounds",
        "Root locus sketching and lead/lag compensator pole-zero placement",
        "Bode Gain Margin (GM) and Phase Margin (PM) at the $0\\text{ dB}$ crossover frequency",
        "Nyquist encirclements for open-loop unstable or time-delayed plants"
      ],
      "formulas": [
        {
          "title": "Closed-Loop Sensitivity & Characteristic Equation",
          "latex": "T(s) = \\frac{C(s)G(s)}{1 + C(s)G(s)}, \\qquad 1 + K\\,L(s) = 0",
          "note": "Closed-loop poles are the roots of 1 + C(s)G(s) = 0."
        },
        {
          "title": "Lead Compensator (Phase Boost)",
          "latex": "C(s) = K\\,\\frac{s + z}{s + p} \\qquad (0 < z < p)",
          "note": "Adds positive phase near ω_max = √(z·p) to increase Phase Margin and speed up response."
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
          "title": "The Root Locus Method - Introduction",
          "creator": "Brian Douglas",
          "channelUrl": "https://www.youtube.com/@BrianBDouglas",
          "url": "https://www.youtube.com/watch?v=CRvVDoQJjYI"
        }
      ],
      "resources": [
        {
          "title": "CTMS — Root Locus & Frequency Response Tutorials",
          "source": "University of Michigan",
          "url": "https://ctms.engin.umich.edu"
        }
      ]
    },
    {
      "id": "rob-03",
      "code": "ROB-03",
      "title": "PID Control, Derivative Kick & Anti-Windup",
      "level": "Foundation",
      "summary": "Implement industrial-grade discrete PID controllers with low-pass derivative filtering, derivative-on-measurement, and integrator anti-windup.",
      "tip": "Always take the derivative of the measured sensor ($-K_d\\,dy/dt$) rather than the error ($de/dt$) so step changes in the setpoint don't slam your actuators with a massive spike.",
      "tags": [
        "PID",
        "anti-windup",
        "tuning",
        "discrete PID",
        "Ziegler-Nichols"
      ],
      "concepts": [
        "Roles of Proportional ($P$), Integral ($I$), and Derivative ($D$) terms",
        "Eliminating steady-state error via integral action",
        "Filtering the D-term to prevent high-frequency sensor noise amplification",
        "Derivative-on-measurement to prevent setpoint derivative kick",
        "Actuator saturation and integrator anti-windup (clamping / back-calculation)"
      ],
      "formulas": [
        {
          "title": "Continuous & Practical Filtered PID",
          "latex": "u(t) = K_p e(t) + K_i \\int_0^t e(\\tau)\\,d\\tau + K_d \\frac{de(t)}{dt}",
          "note": "In Laplace form with filtered derivative: C(s) = K_p + K_i/s + K_d·s / (1 + τ_f·s)."
        },
        {
          "title": "Discrete Integral Update (Sample Time Ts)",
          "latex": "I[k] = \\text{clamp}\\!\\left(I[k-1] + K_i T_s\\,e[k],\\; I_{\\min},\\; I_{\\max}\\right)",
          "note": "Clamping or freezing integration when output saturates prevents huge overshoot."
        }
      ],
      "videos": [
        {
          "title": "Lecture 13:  PID Controller Tuning",
          "creator": "NPTEL IIT Kharagpur",
          "channelUrl": "https://www.youtube.com/@IITKharagpurJuly-is9ie",
          "url": "https://www.youtube.com/watch?v=l_nkiKimgr0"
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
          "title": "CTMS — PID Controller Design",
          "source": "University of Michigan",
          "url": "https://ctms.engin.umich.edu"
        }
      ]
    },
    {
      "id": "rob-04",
      "code": "ROB-04",
      "title": "State-Space Modeling, Controllability & LQR",
      "level": "Advanced",
      "summary": "Control multi-input, multi-output (MIMO) systems like quadrotors and balancing robots using $\\dot{x} = Ax + Bu$, state observers, and optimal LQR.",
      "tip": "Bryson's Rule gives a great starting point for LQR weights: set diagonal $Q_{ii} = 1 / x_{i,\\max}^2$ and $R_{jj} = 1 / u_{j,\\max}^2$.",
      "tags": [
        "state-space",
        "LQR",
        "MIMO",
        "controllability",
        "observability",
        "observer"
      ],
      "concepts": [
        "State-space equations $\\dot{x} = Ax + Bu$ and $y = Cx + Du$",
        "State transition matrix $e^{At}$ and stability from eigenvalues of $A$",
        "Kalman Controllability and Observability rank tests",
        "Full-state feedback ($u = -Kx$) paired with a Luenberger state observer",
        "Linear Quadratic Regulator (LQR) cost weighting ($Q$ and $R$)"
      ],
      "formulas": [
        {
          "title": "Linear State-Space System",
          "latex": "\\dot{\\mathbf{x}} = A\\mathbf{x} + B\\mathbf{u}, \\qquad \\mathbf{y} = C\\mathbf{x} + D\\mathbf{u}",
          "note": "System is stable iff all eigenvalues λ of matrix A satisfy Re(λ) < 0."
        },
        {
          "title": "Controllability Matrix & LQR Objective",
          "latex": "\\mathcal{C} = \\begin{bmatrix} B & AB & \\cdots & A^{n-1}B \\end{bmatrix}, \\qquad J = \\int_0^\\infty \\left(\\mathbf{x}^T Q\\mathbf{x} + \\mathbf{u}^T R\\mathbf{u}\\right) dt",
          "note": "Minimizing J yields optimal constant feedback gain u = -Kx via the algebraic Riccati equation."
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
          "title": "Introduction to State-Space Equations | State Space, Part 1",
          "creator": "MATLAB",
          "channelUrl": "https://www.youtube.com/@MATLAB",
          "url": "https://www.youtube.com/watch?v=hpeKrMG-WP0"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW 6.832 — Underactuated Robotics",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-832-underactuated-robotics-spring-2022/"
        }
      ]
    },
    {
      "id": "rob-05",
      "code": "ROB-05",
      "title": "Robot Kinematics, Transforms & Jacobians",
      "level": "Intermediate",
      "summary": "Represent 3D orientations with rotation matrices, unit quaternions, and $SE(3)$ transforms; solve forward/inverse kinematics and manipulator Jacobians.",
      "tip": "Never integrate Euler angles directly in 3D orientation estimators—gimbal lock blows up near $\\pm 90^\\circ$ pitch. Always store orientation as a rotation matrix or unit quaternion.",
      "tags": [
        "kinematics",
        "SE(3)",
        "quaternions",
        "DH parameters",
        "Jacobian",
        "IK"
      ],
      "concepts": [
        "$SO(3)$ rotation matrices, Euler angles (gimbal lock), and unit quaternions",
        "$SE(3)$ $4\\times 4$ homogeneous transformation matrices",
        "Denavit–Hartenberg (DH) & Product of Exponentials (PoE) forward kinematics",
        "Analytical and numerical (damped least-squares) Inverse Kinematics",
        "Manipulator Jacobian $J(q)$, joint-to-Cartesian velocity, and kinematic singularities"
      ],
      "formulas": [
        {
          "title": "Homogeneous Transform & Differential Kinematics",
          "latex": "T = \\begin{bmatrix} R & \\mathbf{p} \\\\ \\mathbf{0}^T & 1 \\end{bmatrix} \\in SE(3), \\qquad \\mathbf{v}_{\\text{ee}} = J(\\mathbf{q})\\,\\dot{\\mathbf{q}}, \\qquad \\boldsymbol{\\tau} = J(\\mathbf{q})^T \\mathbf{F}_{\\text{ee}}",
          "note": "Singularities occur whenever rank(J) drops (det(J) = 0 for square manipulators)."
        }
      ],
      "videos": [
        {
          "title": "Modern Robotics, Chapter 6:  Inverse Kinematics of Open Chains",
          "creator": "Northwestern Robotics",
          "channelUrl": "https://www.youtube.com/@NorthwesternRobotics",
          "url": "https://www.youtube.com/watch?v=nin2TbMuhR0"
        },
        {
          "title": "Modern Robotics, Chapter 4:  Forward Kinematics Example",
          "creator": "Northwestern Robotics",
          "channelUrl": "https://www.youtube.com/@NorthwesternRobotics",
          "url": "https://www.youtube.com/watch?v=cKHsil0V6Qk"
        }
      ],
      "resources": [
        {
          "title": "Modern Robotics — Free Textbook & Video Wiki",
          "source": "Northwestern University",
          "url": "https://hades.mech.northwestern.edu/index.php/Modern_Robotics"
        }
      ]
    },
    {
      "id": "rob-06",
      "code": "ROB-06",
      "title": "Kalman Filtering, Sensor Fusion & SLAM",
      "level": "Advanced",
      "summary": "Fuse noisy IMUs, encoders, GPS, and LiDAR/cameras using Kalman Filters, Extended Kalman Filters (EKF), Particle Filters, and Graph-based SLAM.",
      "tip": "In a Kalman Filter, $Q$ expresses how much you distrust your motion model and $R$ expresses how much you distrust your sensor—tuning their ratio determines responsiveness vs. smoothness.",
      "tags": [
        "Kalman filter",
        "EKF",
        "IMU",
        "sensor fusion",
        "SLAM",
        "localization"
      ],
      "concepts": [
        "Bayesian prediction (motion model) and measurement update steps",
        "Linear Kalman Filter equations and Kalman Gain intuition",
        "Extended Kalman Filter (EKF) via Jacobians & Unscented Kalman Filter (UKF)",
        "Complementary & Madgwick filters for 6-DOF/9-DOF IMU attitude estimation",
        "Particle filters (Monte Carlo Localization) and Factor-Graph SLAM"
      ],
      "formulas": [
        {
          "title": "Kalman Filter Predict & Update Equations",
          "latex": "\\hat{\\mathbf{x}}_{k|k-1} = A\\hat{\\mathbf{x}}_{k-1} + B\\mathbf{u}_k, \\qquad P_{k|k-1} = A P_{k-1} A^T + Q",
          "note": "Predict step propagates state mean and grows covariance P by process noise Q."
        },
        {
          "title": "Kalman Gain & State Correction",
          "latex": "K_k = P_{k|k-1} H^T \\left(H P_{k|k-1} H^T + R\\right)^{-1}, \\qquad \\hat{\\mathbf{x}}_k = \\hat{\\mathbf{x}}_{k|k-1} + K_k(\\mathbf{z}_k - H\\hat{\\mathbf{x}}_{k|k-1})",
          "note": "As measurement noise R → 0, K_k trusts the measurement fully."
        }
      ],
      "videos": [
        {
          "title": "SLAM Course - 10a - FastSLAM - Part 1 - Cyrill Stachniss",
          "creator": "Cyrill Stachniss",
          "channelUrl": "https://www.youtube.com/@CyrillStachniss",
          "url": "https://www.youtube.com/watch?v=MIh-1EACaJc"
        },
        {
          "title": "SLAM Course - 01 - Introduction - Cyrill Stachniss",
          "creator": "Cyrill Stachniss",
          "channelUrl": "https://www.youtube.com/@CyrillStachniss",
          "url": "https://www.youtube.com/watch?v=V9qQc5X7O0k"
        }
      ],
      "resources": [
        {
          "title": "MIT OCW — Robotic Manipulation & Perception",
          "source": "MIT OpenCourseWare",
          "url": "https://ocw.mit.edu/courses/6-4210-robotic-manipulation-fall-2022/"
        }
      ]
    },
    {
      "id": "rob-07",
      "code": "ROB-07",
      "title": "Motor Control: BLDC, Stepper & Field-Oriented Control",
      "level": "Intermediate",
      "summary": "Drive precision actuators using H-bridges, trapezoidal commutation, microstepping, and Clarke/Park Field-Oriented Control (FOC) for smooth, silent torque.",
      "tip": "FOC requires aligning the rotor electrical zero angle precisely with the encoder offset—an offset error of $90^\\circ$ turns torque current $I_q$ into zero-torque heating current $I_d$.",
      "tags": [
        "BLDC",
        "FOC",
        "stepper",
        "Clarke",
        "Park",
        "motor driver"
      ],
      "concepts": [
        "DC motor back-EMF & torque constants ($K_e, K_t$) and 4-quadrant H-bridge",
        "Stepper motors: full-step, half-step, and sinusoidal current microstepping",
        "BLDC 6-step trapezoidal commutation (Hall sensors vs. sensorless BEMF)",
        "FOC: Clarke ($abc \\to \\alpha\\beta$) and Park ($\\alpha\\beta \\to dq$) transforms",
        "Cascaded Position $\\to$ Velocity $\\to$ Current ($d, q$) control loops"
      ],
      "formulas": [
        {
          "title": "DC / Permanent Magnet Motor Electrical Equation",
          "latex": "V = I R + L\\frac{dI}{dt} + K_e\\,\\omega_m, \\qquad \\tau = K_t\\,I_q \\; (\\text{with } I_d = 0)",
          "note": "FOC keeps d-axis flux current at zero (below base speed) so all current produces torque."
        }
      ],
      "videos": [
        {
          "title": "How an Induction Motor Starts- Explained with Animation & story",
          "creator": "Electro Shiksha",
          "channelUrl": "https://www.youtube.com/@EngineeringShiksha",
          "url": "https://www.youtube.com/watch?v=RinvOhldQIU"
        },
        {
          "title": "Induction Motor Basics",
          "creator": "The Engineering Mindset",
          "channelUrl": "https://www.youtube.com/@EngineeringMindset",
          "url": "https://www.youtube.com/watch?v=AOC7uTnxmTI"
        }
      ],
      "resources": [
        {
          "title": "Texas Instruments — Motor Drive & FOC Application Notes",
          "source": "TI Literature",
          "url": "https://www.ti.com/lit/"
        }
      ]
    },
    {
      "id": "rob-08",
      "code": "ROB-08",
      "title": "ROS 2 Architecture, TF2, URDF & Simulation",
      "level": "Intermediate",
      "summary": "Build modular robotics software with ROS 2 nodes, DDS topics/services/actions, dynamic coordinate trees (`tf2`), URDF/Xacro robot models, and Gazebo.",
      "tip": "Always match DDS QoS reliability settings between publisher and subscriber—a `Best Effort` sensor publisher won't connect to a `Reliable` subscriber in ROS 2.",
      "tags": [
        "ROS 2",
        "tf2",
        "URDF",
        "DDS",
        "Gazebo",
        "Nav2"
      ],
      "concepts": [
        "Nodes, Topics (pub/sub streams), Services (RPC), and Actions (long-running goals)",
        "DDS Quality of Service (QoS) profiles for sensor vs. map data",
        "URDF and Xacro robot kinematic/collision/inertia descriptions",
        "Dynamic 3D frame transforms with `tf2` and `robot_state_publisher`",
        "Simulation in Gazebo and autonomous stacks with Nav2 / MoveIt 2"
      ],
      "formulas": [
        {
          "title": "TF2 Frame Chaining Convention",
          "latex": "T_{\\text{map}\\to\\text{lidar}} = T_{\\text{map}\\to\\text{odom}} \\cdot T_{\\text{odom}\\to\\text{base}} \\cdot T_{\\text{base}\\to\\text{lidar}}",
          "note": "Static URDF links live in /tf_static; moving odometry and localization updates publish to /tf."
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
          "title": "Digital Design & Computer Architecture - Lecture 16: Out-of-Order Execution (Spring 2022)",
          "creator": "Onur Mutlu Lectures",
          "channelUrl": "https://www.youtube.com/@OnurMutluLectures",
          "url": "https://www.youtube.com/watch?v=olwencRIkww"
        }
      ],
      "resources": [
        {
          "title": "ROS 2 Official Documentation & Tutorials",
          "source": "docs.ros.org",
          "url": "https://docs.ros.org"
        }
      ]
    },
    {
      "id": "rob-09",
      "code": "ROB-09",
      "title": "Rigid-Body Dynamics & Trajectory Optimization",
      "level": "Advanced",
      "summary": "Derive equations of motion for multi-link manipulators and legged/aerial robots via Euler–Lagrange mechanics and plan minimum-jerk / MPC trajectories.",
      "tip": "Splitting control into an outer trajectory planner (feedforward torque from inverse dynamics) plus a small inner PD feedback loop gives crisp tracking without violent gains.",
      "tags": [
        "dynamics",
        "Lagrange",
        "manipulator",
        "MPC",
        "trajectory",
        "inverse dynamics"
      ],
      "concepts": [
        "Lagrangian $L = K - P$ and Euler–Lagrange equations of motion",
        "Standard manipulator form: $M(q)\\ddot{q} + C(q, \\dot{q})\\dot{q} + g(q) = \\tau$",
        "Computed-torque / inverse-dynamics feedforward linearization",
        "Minimum-jerk polynomials, cubic splines, and Model Predictive Control (MPC)"
      ],
      "formulas": [
        {
          "title": "Euler–Lagrange & Manipulator Dynamics",
          "latex": "\\frac{d}{dt}\\!\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = \\tau_i, \\qquad M(q)\\ddot{q} + C(q,\\dot{q})\\dot{q} + g(q) = \\tau",
          "note": "M(q) is the symmetric positive-definite mass/inertia matrix; C captures Coriolis & centrifugal forces."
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
          "title": "Modern Robotics — Dynamics & Trajectory Generation",
          "source": "Northwestern University",
          "url": "https://hades.mech.northwestern.edu/index.php/Modern_Robotics"
        }
      ]
    },
    {
      "id": "rob-10",
      "code": "ROB-10",
      "title": "Robot Vision, Camera Calibration & Visual Odometry",
      "level": "Intermediate",
      "summary": "Project 3D world points onto camera pixels using intrinsic/extrinsic matrices, undistort lenses, detect AprilTags, and fuse camera features with IMUs (VIO).",
      "tip": "Calibrate camera-to-IMU extrinsics and time-offset carefully—a 10 ms timestamp mismatch ruins Visual-Inertial Odometry during fast rotations.",
      "tags": [
        "computer vision",
        "camera calibration",
        "pinhole",
        "AprilTag",
        "VIO",
        "OpenCV"
      ],
      "concepts": [
        "Pinhole camera model: intrinsic matrix $K$ ($f_x, f_y, c_x, c_y$) and radial/tangential distortion",
        "Extrinsic $[R \\mid t]$ projection from 3D world to 2D pixel coordinates",
        "Feature detection (ORB/SIFT), epipolar geometry, and PnP pose estimation",
        "Fiducial markers (AprilTags / ArUco) and Visual-Inertial Odometry (VIO)"
      ],
      "formulas": [
        {
          "title": "Perspective Camera Projection Equation",
          "latex": "s\\begin{bmatrix} u \\\\ v \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} f_x & 0 & c_x \\\\ 0 & f_y & c_y \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} R & \\mathbf{t} \\end{bmatrix} \\begin{bmatrix} X_w \\\\ Y_w \\\\ Z_w \\\\ 1 \\end{bmatrix}",
          "note": "Divide by homogeneous depth s = Z_cam to recover pixel coordinates (u, v)."
        }
      ],
      "videos": [
        {
          "title": "SLAM Course - 10a - FastSLAM - Part 1 - Cyrill Stachniss",
          "creator": "Cyrill Stachniss",
          "channelUrl": "https://www.youtube.com/@CyrillStachniss",
          "url": "https://www.youtube.com/watch?v=MIh-1EACaJc"
        },
        {
          "title": "SLAM Course - 01 - Introduction - Cyrill Stachniss",
          "creator": "Cyrill Stachniss",
          "channelUrl": "https://www.youtube.com/@CyrillStachniss",
          "url": "https://www.youtube.com/watch?v=V9qQc5X7O0k"
        }
      ],
      "resources": [
        {
          "title": "OpenCV Official Tutorials — Camera Calibration & 3D",
          "source": "docs.opencv.org",
          "url": "https://docs.opencv.org"
        }
      ]
    }
  ]
}
);
