window.ECE_UNIT_PRACTICE = window.ECE_UNIT_PRACTICE || {};

Object.assign(window.ECE_UNIT_PRACTICE, {
  "ana-01": {
    lab: {
      toolId: "falstad",
      title: "Thevenin Equivalent Verification",
      task: "Build an unbalanced Wheatstone bridge driven by a 10 V source in Falstad CircuitJS. Measure open-circuit $V_{\\text{th}}$ and short-circuit $I_{\\text{sc}}$ across the center branch, then replace the bridge with $V_{\\text{th}}$ in series with $R_{\\text{th}}$.",
      verify: "Attach any load resistor ($1\\text{ k}\\Omega$, $4.7\\text{ k}\\Omega$) and confirm load current matches identically in both circuits."
    },
    quiz: {
      question: "A linear two-terminal network has open-circuit voltage $V_{\\text{oc}} = 12$ V and short-circuit current $I_{\\text{sc}} = 3$ A. What load resistor $R_L$ extracts maximum power from it?",
      options: ["$2\\,\\Omega$", "$4\\,\\Omega$", "$8\\,\\Omega$", "$12\\,\\Omega$"],
      answer: 1,
      explanation: "$R_{\\text{th}} = V_{\\text{oc}} / I_{\\text{sc}} = 12 / 3 = 4\\,\\Omega$. Maximum power transfer occurs when $R_L = R_{\\text{th}} = 4\\,\\Omega$."
    }
  },
  "ana-02": {
    lab: {
      toolId: "ltspice",
      title: "Full-Wave Bridge Rectifier & Zener Clamp",
      task: "Simulate a 12 Vrms 60 Hz transformer secondary feeding a 1N4148/1N4007 full-wave bridge + $470\\,\\mu\\text{F}$ filter cap in LTspice, followed by a 5.1 V Zener shunt regulator.",
      verify: "Measure peak-to-peak capacitor ripple $\\Delta V \\approx I_{\\text{load}} / (2 f C)$ and check Zener clamping across input surges."
    },
    quiz: {
      question: "If a 60 Hz full-wave bridge rectifier drives a $100\\text{ mA}$ DC load with a $1000\\,\\mu\\text{F}$ smoothing capacitor, what is the approximate peak-to-peak ripple voltage?",
      options: ["$0.42$ V", "$0.83$ V", "$1.67$ V", "$3.33$ V"],
      answer: 1,
      explanation: "Full-wave ripple frequency is $2f = 120\\text{ Hz}$, so $\\Delta V \\approx I / (2 f C) = 0.1 / (120 \\times 0.001) \\approx 0.83\\text{ V}$."
    }
  },
  "ana-03": {
    lab: {
      toolId: "ltspice",
      title: "Photodiode Transimpedance Amplifier (TIA)",
      task: "Build an op-amp TIA in LTspice ($R_f = 100\\text{ k}\\Omega$, $C_f = 10\\text{ pF}$, photodiode $C_j = 50\\text{ pF}$) excited by a $20\\,\\mu\\text{A}$ current pulse.",
      verify: "Verify $V_{\\text{out}} = -I_{\\text{in}} R_f = -2.0\\text{ V}$ and observe how removing $C_f$ causes severe ringing/oscillation."
    },
    quiz: {
      question: "An ideal inverting op-amp has $R_{\\text{in}} = 2\\text{ k}\\Omega$ and $R_f = 20\\text{ k}\\Omega$. What are its closed-loop voltage gain and input impedance?",
      options: ["Gain $+11$, $Z_{\\text{in}} = \\infty$", "Gain $-10$, $Z_{\\text{in}} = 2\\text{ k}\\Omega$", "Gain $-10$, $Z_{\\text{in}} = 22\\text{ k}\\Omega$", "Gain $-11$, $Z_{\\text{in}} = 2\\text{ k}\\Omega$"],
      answer: 1,
      explanation: "Because the inverting node sits at virtual ground, $A_v = -R_f/R_{\\text{in}} = -10$ and $Z_{\\text{in}} \\approx R_{\\text{in}} = 2\\text{ k}\\Omega$."
    }
  },
  "ana-04": {
    lab: {
      toolId: "ltspice",
      title: "Gain-Bandwidth Product & Slew Rate Clipping",
      task: "Simulate an op-amp (e.g., `LT1001` or `UniversalOpAmp2` with GBW = 1 MHz, SR = 0.5 V/us) in a +10x non-inverting stage in LTspice. Sweep AC frequency and drive a 2 Vpp, 100 kHz sine wave.",
      verify: "Confirm -3 dB closed-loop bandwidth drops to ~100 kHz (`GBW / 10`) and high-amplitude fast sines distort into triangle waves when $2\\pi f V_p > \\text{SR}$."
    },
    quiz: {
      question: "An op-amp has Gain-Bandwidth Product $\\text{GBW} = 10\\text{ MHz}$ and is configured for a non-inverting gain of $+20$ V/V. What is its approximate $-3\\text{ dB}$ bandwidth?",
      options: ["$200\\text{ kHz}$", "$500\\text{ kHz}$", "$2\\text{ MHz}$", "$10\\text{ MHz}$"],
      answer: 1,
      explanation: "For a dominant-pole op-amp, closed-loop bandwidth is $f_{-3\\text{dB}} = \\text{GBW} / A_{\\text{noise}} = 10\\text{ MHz} / 20 = 500\\text{ kHz}$."
    }
  },
  "ana-05": {
    lab: {
      toolId: "ltspice",
      title: "4-Resistor Voltage-Divider Common-Emitter Amp",
      task: "Bias a `2N3904` NPN BJT in LTspice at $I_C \\approx 2\\text{ mA}$ ($V_{CC} = 10\\text{ V}$) with an emitter resistor partially bypassed by a capacitor.",
      verify: "Verify DC $V_{CE} \\approx 4\\text{–}5\\text{ V}$ and compare midband AC voltage gain with the emitter bypass cap connected vs. disconnected."
    },
    quiz: {
      question: "At room temperature ($V_T \\approx 26\\text{ mV}$), a BJT operates in forward-active mode at collector current $I_C = 2.6\\text{ mA}$. What is its small-signal transconductance $g_m$?",
      options: ["$10\\text{ mS}$", "$50\\text{ mS}$", "$100\\text{ mS}$", "$260\\text{ mS}$"],
      answer: 2,
      explanation: "$g_m = I_C / V_T = 2.6\\text{ mA} / 26\\text{ mV} = 0.1\\text{ A/V} = 100\\text{ mS}$."
    }
  },
  "ana-06": {
    lab: {
      toolId: "ltspice",
      title: "NMOS $I_D\\text{-}V_{DS}$ Family & Common-Source Gain",
      task: "Sweep `Vds` from 0 to 5 V across stepped `Vgs` values (`1.5 V` to `3.5 V`) on an NMOS transistor in LTspice using `.dc Vds 0 5 0.05 Vgs 1.5 3.5 0.5`.",
      verify: "Identify the triode-to-saturation boundary $V_{DS} = V_{GS} - V_t$ and read channel-length modulation slope $\\lambda$."
    },
    quiz: {
      question: "An enhancement NMOS transistor has $V_t = 0.8\\text{ V}$, $V_{GS} = 2.0\\text{ V}$, and $V_{DS} = 3.0\\text{ V}$. Which operating region is it in?",
      options: ["Cutoff", "Triode (Linear)", "Saturation (Active)", "Breakdown"],
      answer: 2,
      explanation: "Overdrive $V_{ov} = V_{GS} - V_t = 1.2\\text{ V}$. Because $V_{DS} = 3.0\\text{ V} \\ge V_{ov}$, the channel is pinched off in saturation."
    }
  },
  "ana-07": {
    lab: {
      toolId: "ltspice",
      title: "MOS Differential Pair & Active Current Mirror",
      task: "Simulate a matched NMOS differential pair biased by a 200 uA tail current mirror in LTspice with a PMOS current-mirror active load.",
      verify: "Apply a $\\pm 20\\text{ mV}$ differential vs. common-mode input sine and compute differential gain $A_{dm}$ and CMRR in dB."
    },
    quiz: {
      question: "Why does increasing the output resistance $R_{\\text{tail}}$ of a differential pair's tail current source directly improve Common-Mode Rejection Ratio (CMRR)?",
      options: ["It doubles differential gain $A_{dm}$", "It suppresses common-mode gain $A_{cm} \\propto 1/(2 g_m R_{\\text{tail}})$", "It lowers input bias current", "It eliminates thermal noise"],
      answer: 1,
      explanation: "Common-mode inputs push both sources up together against $R_{\\text{tail}}$; higher $R_{\\text{tail}}$ degenerates common-mode current and shrinks $A_{cm}$."
    }
  },
  "ana-08": {
    lab: {
      toolId: "ltspice",
      title: "Middlebrook Loop-Gain Phase Margin Test",
      task: "Break a feedback op-amp loop with a large AC-blocking inductor (`1 kH`) and inject a 1 V AC source via a `1 kF` cap (or use Tian's method) in LTspice to plot open-loop $T(j\\omega)$.",
      verify: "Read Phase Margin at $|T| = 0\\text{ dB}$ and add a compensation pole to observe stability vs. ringing."
    },
    quiz: {
      question: "At the unity-gain crossover frequency ($|A\\beta| = 1$, i.e. $0\\text{ dB}$), an open-loop amplifier exhibits $-155^\\circ$ phase shift. What is its Phase Margin?",
      options: ["$25^\\circ$", "$55^\\circ$", "$155^\\circ$", "$-25^\\circ$"],
      answer: 0,
      explanation: "Phase Margin $= 180^\\circ + \\angle(A\\beta) = 180^\\circ - 155^\\circ = 25^\\circ$ (likely underdamped/ringing)."
    }
  },
  "ana-09": {
    lab: {
      toolId: "ltspice",
      title: "Wien-Bridge Oscillator & Sallen-Key Filter",
      task: "Simulate a 1 kHz Sallen-Key Butterworth low-pass filter ($R = 15.9\\text{ k}\\Omega$, $C = 10\\text{ nF}$) in LTspice `.ac dec 50 10 100k`.",
      verify: "Confirm gain drops by $-3\\text{ dB}$ at $1\\text{ kHz}$ with zero peaking and $-40\\text{ dB/decade}$ roll-off above cutoff."
    },
    quiz: {
      question: "According to the Barkhausen criterion, what two conditions must loop gain $A\\beta(j\\omega_0)$ satisfy for sustained sinusoidal oscillation?",
      options: ["$|A\\beta| < 1$ and phase $90^\\circ$", "$|A\\beta| = 1$ and total phase shift $0^\\circ$ (or $360^\\circ$)", "$|A\\beta| = 0$ and phase $180^\\circ$", "$|A\\beta| > 10$ and phase $45^\\circ$"],
      answer: 1,
      explanation: "Unity loop magnitude and integer-$360^\\circ$ phase around the positive feedback loop sustain steady oscillation at $\\omega_0$."
    }
  },
  "ana-10": {
    lab: {
      toolId: "falstad",
      title: "4-Bit R-2R Ladder DAC Linearity Check",
      task: "Wire a 4-bit R-2R resistor ladder ($R = 10\\text{ k}\\Omega$, $2R = 20\\text{ k}\\Omega$) driven by 5 V logic switches into an op-amp summing buffer in Falstad CircuitJS.",
      verify: "Step binary inputs from `0000` to `1111` and confirm equal $5/16 = 0.3125\\text{ V}$ steps per LSB."
    },
    quiz: {
      question: "How does a bandgap voltage reference achieve a temperature-stable $\\approx 1.22\\text{ V}$ output?",
      options: ["By cooling a Zener diode", "By summing a CTAT ($V_{BE}$, negative tempco) voltage with a scaled PTAT ($\\Delta V_{BE}$, positive tempco) voltage", "By using two ideal inductors", "By averaging an ADC output"],
      answer: 1,
      explanation: "Canceling the negative $-2\\text{ mV/K}$ slope of $V_{BE}$ against a weighted positive $+\\frac{kT}{q}\\ln(N)$ slope yields a nearly flat ~1.22 V reference."
    }
  },
  "pcb-01": {
    lab: {
      toolId: "kicad",
      title: "Hierarchical Schematic + Net-Class ERC Check",
      task: "Create a 2-sheet hierarchical KiCad schematic (Power sheet + MCU sheet) with explicit Power Flags (`PWR_FLAG`), decoupling caps, and net labels.",
      verify: "Run KiCad Electrical Rules Checker (ERC) until zero errors and zero unconnected-pin warnings remain."
    },
    quiz: {
      question: "Why should ceramic MLCC decoupling capacitors typically be voltage-derated by at least 2x–3x (e.g., 16 V or 25 V cap on a 5 V rail)?",
      options: ["Lower voltage caps have higher ESR", "Class-2 X5R/X7R dielectrics lose 40%–80% of their effective capacitance under DC bias", "Higher voltage caps are physically smaller", "To increase self-resonant frequency above 10 GHz"],
      answer: 1,
      explanation: "Ferroelectric BaTiO3 (X5R/X7R) suffers severe capacitance drop as DC voltage approaches its rated limit, especially in small packages."
    }
  },
  "pcb-02": {
    lab: {
      toolId: "kicad",
      title: "4-Layer Controlled-Impedance Microstrip Sizing",
      task: "Open KiCad's PCB Calculator -> Transmission Lines (`Microstrip`) with ER = 4.2 (FR-4), dielectric height $H = 0.11\\text{ mm}$ (4-layer outer-to-L2 prepreg), and $1\\text{ oz}$ copper.",
      verify: "Solve for the exact trace width $W$ that achieves $Z_0 = 50.0\\,\\Omega$ (typically ~0.19 mm)."
    },
    quiz: {
      question: "On a standard 4-layer PCB (`L1 Signal / L2 GND / L3 PWR / L4 Signal`), what happens to microstrip characteristic impedance $Z_0$ if you make the top trace WIDER while keeping prepreg thickness fixed?",
      options: ["$Z_0$ increases", "$Z_0$ decreases", "$Z_0$ stays constant", "Trace inductance doubles"],
      answer: 1,
      explanation: "A wider trace increases capacitance to the L2 ground plane ($Z_0 \\approx \\sqrt{L/C}$), lowering characteristic impedance."
    }
  },
  "pcb-03": {
    lab: {
      toolId: "falstad",
      title: "High-Frequency Return Current Path Demo",
      task: "Compare a 10 MHz loop vs. a 60 Hz loop in Falstad/LTspice with a split ground return inductance, observing how fast edges follow minimum-inductance paths directly beneath the trace.",
      verify: "Verify crosstalk/inductive spike drops dramatically when bridging the ground split right under the signal trace."
    },
    quiz: {
      question: "At 100 MHz, where does the return current for a microstrip trace on Layer 1 flow in the Layer 2 ground plane?",
      options: ["Uniformly spread across the entire board", "Concentrated directly underneath the Layer 1 signal trace (path of least inductance)", "Along the outer board edge", "Through the nearest decoupling cap only"],
      answer: 1,
      explanation: "Above a few hundred kHz, inductive reactance ($j\\omega L$) dominates over DC resistance, pulling return current directly beneath the forward trace to minimize loop area."
    }
  },
  "pcb-04": {
    lab: {
      toolId: "kicad",
      title: "90-Ohm USB Differential Pair & Skew Tuning",
      task: "Define a `USB_DIFF` net class in KiCad Board Setup for $90\\,\\Omega$ differential impedance, route a differential pair around an obstacle, and apply the Length Tuning meander tool.",
      verify: "Confirm intra-pair skew stays under 0.5 mm and differential spacing stays coupled."
    },
    quiz: {
      question: "Why should a high-speed differential pair never cross over a split or slot in its underlying reference plane?",
      options: ["Copper melts at slots", "Interrupting the return path creates common-mode conversion, impedance spikes, and radiated EMI", "Differential pairs don't have return currents", "It halves DC resistance"],
      answer: 1,
      explanation: "Even differential pairs couple fields to the reference plane; crossing a plane gap forces return currents to detour asymmetrically, generating EMI and skew."
    }
  },
  "pcb-05": {
    lab: {
      toolId: "ltspice",
      title: "PDN Multi-Cap Anti-Resonance Simulation",
      task: "Place two parallel ceramic capacitors ($10\\,\\mu\\text{F}$ ESL=1.2 nH and $100\\text{ nF}$ ESL=0.5 nH, each with 15 mOhm ESR) in LTspice and run `.ac dec 100 1k 500Meg` with a 1 A AC current source.",
      verify: "Plot `V(vdd)` in ohms (`|Z(f)|`) and locate the parallel anti-resonance impedance spike between the two self-resonant frequencies."
    },
    quiz: {
      question: "In a buck switching regulator PCB layout, which loop carries the highest $di/dt$ and must have the smallest possible physical area?",
      options: ["Feedback voltage divider loop", "The hot loop formed by the input decoupling capacitor, high-side switch, and low-side switch/diode", "Output bulk capacitor to connector", "Enable pull-up resistor loop"],
      answer: 1,
      explanation: "Input current switches discontinuously from 0 to $I_{\\text{load}}$ in nanoseconds inside the input cap + switch loop, making it the primary source of ringing and EMI."
    }
  },
  "pcb-06": {
    lab: {
      toolId: "kicad",
      title: "TVS Diode & Connector Guard Layout",
      task: "Route a USB or Ethernet connector in KiCad placing an ESD TVS array directly in-line on the signal traces BEFORE any via or IC pin, with minimal stub length to the ground plane.",
      verify: "Check that ESD surge current flows straight through the TVS pad without tee-stubs bypassing the clamp."
    },
    quiz: {
      question: "Why must a via-stitched PCB ground guard or ESD TVS diode have zero-stub routing between the external connector and the protected IC?",
      options: ["Stub inductance ($L\\,di/dt$) lets fast nanosecond ESD pulses overshoot past the TVS clamp directly into the IC", "Stubs violate solder mask clearance", "TVS diodes only block negative voltages", "Connectors cannot pass DRC otherwise"],
      answer: 0,
      explanation: "During an 8 kV IEC ESD strike ($di/dt > 10\\text{ A/ns}$), even 2 nH of stub inductance creates a $>20\\text{ V}$ overshoot spike across the protected pin."
    }
  },
  "pcb-07": {
    lab: {
      toolId: "kicad",
      title: "Mixed-Signal Partitioned Placement & Via Fence",
      task: "In KiCad, place an ADC + precision op-amp cleanly in an analog zone separated physically from a switching regulator and digital SPI bus over a single solid ground plane, plus via stitching around an RF feedline.",
      verify: "Verify analog and digital return currents never cross each other's footprints on the solid reference plane."
    },
    quiz: {
      question: "For most mixed-signal PCBs with 16-bit ADCs, what is the recommended grounding practice?",
      options: ["Cut the ground plane completely in two and bridge with a thin 10-mil trace", "Use a single continuous solid ground plane while physically partitioning analog and digital components/routing", "Leave the analog ground floating", "Connect analog ground only to 3.3 V"],
      answer: 1,
      explanation: "Splitting ground planes causes catastrophic EMI/return-path loops if any trace crosses the gap; solid ground with disciplined component partitioning keeps digital currents out of analog zones."
    }
  },
  "pcb-08": {
    lab: {
      toolId: "kicad",
      title: "Design Rule Check & Gerber Inspection",
      task: "Configure real fab house rules (0.127 mm min trace/space, 0.3 mm min drill, 0.15 mm annular ring) in KiCad, run DRC, export Gerbers + Excellon drills, and inspect every copper/mask layer in KiCad Gerber Viewer.",
      verify: "Confirm zero silkscreen overlap on exposed SMD pads and accurate drill alignment."
    },
    quiz: {
      question: "What causes 'tombstoning' on small 0402/0201 SMD resistors during reflow soldering?",
      options: ["Using lead-free solder paste", "Asymmetric thermal mass on the two pads (e.g., one pad tied straight to a solid copper plane without thermal reliefs) causing uneven solder wetting", "Running DRC before export", "Too much silkscreen ink"],
      answer: 1,
      explanation: "When one pad heats slower due to a solid copper plane connection, the opposite pad melts first and pulls the tiny chip upright by surface tension."
    }
  },
  "pcb-09": {
    lab: {
      toolId: "python",
      title: "Junction Temperature & Copper Pour Thermal Budget",
      task: "Write a short Python thermal calculation for a linear LDO ($V_{\\text{in}}=12$ V, $V_{\\text{out}}=3.3$ V, $I=0.35$ A, $R_{\\theta JA} = 45^\\circ\\text{C/W}$) at $T_A = 45^\\circ\\text{C}$.",
      verify: "Verify $T_J$ exceeds $150^\\circ\\text{C}$ and compute how adding thermal vias + $4\\text{ cm}^2$ copper pour lowers $R_{\\theta JA}$ to safe limits."
    },
    quiz: {
      question: "A MOSFET dissipates $2.5\\text{ W}$ at $T_A = 40^\\circ\\text{C}$ with total thermal resistance $R_{\\theta JA} = 32^\\circ\\text{C/W}$. What is its steady-state junction temperature $T_J$?",
      options: ["$80^\\circ\\text{C}$", "$105^\\circ\\text{C}$", "$120^\\circ\\text{C}$", "$145^\\circ\\text{C}$"],
      answer: 2,
      explanation: "$T_J = T_A + P_D \\cdot R_{\\theta JA} = 40 + (2.5 \\times 32) = 120^\\circ\\text{C}$."
    }
  },
  "pcb-10": {
    lab: {
      toolId: "kicad",
      title: "Flex-Circuit Teardrop & Hatched-Ground Setup",
      task: "In KiCad, create a curved flex ribbon outline with rounded inner corners, add teardrops to pad-to-trace transitions, and place a $45^\\circ$ cross-hatched copper polygon on the bend zone.",
      verify: "Check that zero traces cross the bend axis at shallow angles or contain $90^\\circ$ sharp corners."
    },
    quiz: {
      question: "Why are hatched ground pours and staggered traces preferred over solid copper planes in dynamic bend regions of a flex PCB?",
      options: ["Hatched pours carry more DC current", "Solid copper work-hardens and cracks easily under repeated flexing, whereas hatched copper lowers mechanical stiffness", "Hatched pours improve 50-ohm impedance accuracy", "Solid copper cannot be etched on polyimide"],
      answer: 1,
      explanation: "Solid copper sheets resist bending and fatigue rapidly at the bend radius; cross-hatched grounds and perpendicular traces preserve flexibility."
    }
  },
  "dsp-01": {
    lab: {
      toolId: "python",
      title: "Discrete Convolution & Moving-Average Impulse",
      task: "Implement discrete linear convolution `np.convolve(x, h)` in Python on a noisy step signal using a 7-tap moving-average impulse response $h[n] = 1/7$.",
      verify: "Verify linearity and time-invariance numerically and inspect output length $N + M - 1$."
    },
    quiz: {
      question: "If a discrete-time LTI system has impulse response $h[n]$ of length 8 and input $x[n]$ of length 20, how many non-zero samples can the linear convolution $y[n] = x[n] * h[n]$ have?",
      options: ["$20$", "$27$", "$28$", "$160$"],
      answer: 1,
      explanation: "Linear convolution length is $N + M - 1 = 20 + 8 - 1 = 27$ samples."
    }
  },
  "dsp-02": {
    lab: {
      toolId: "python",
      title: "Square-Wave Fourier Synthesis & Gibbs Phenomenon",
      task: "Sum the odd harmonics $\\sum_{k=1,3,5}^{N} \\frac{4}{\\pi k}\\sin(2\\pi k f_0 t)$ in Python for $N = 5, 25, 101$ harmonics.",
      verify: "Observe the ~9% overshoot spike at discontinuities (Gibbs phenomenon) persisting regardless of $N$."
    },
    quiz: {
      question: "An ideal symmetric 50% duty-cycle square wave with zero DC offset contains which harmonic components?",
      options: ["Even harmonics only ($2f_0, 4f_0, \\dots$)", "Odd harmonics only ($f_0, 3f_0, 5f_0, \\dots$) decaying as $1/k$", "Only the fundamental $f_0$", "All integer harmonics equally"],
      answer: 1,
      explanation: "Half-wave odd symmetry cancels all even harmonics, leaving odd harmonics decaying proportionally to $1/k$."
    }
  },
  "dsp-03": {
    lab: {
      toolId: "python",
      title: "S-Plane Pole-Zero Map & Frequency Magnitude",
      task: "Use `scipy.signal.tf2zpk` in Python to plot poles (`x`) and zeros (`o`) of $H(s) = \\frac{s^2 + 100}{s^2 + 2s + 25}$ and evaluate $|H(j\\omega)|$ along the $j\\omega$-axis.",
      verify: "Confirm the magnitude hits an exact notch zero at $\\omega = 10\\text{ rad/s}$ and peaks near $\\omega = 5\\text{ rad/s}$."
    },
    quiz: {
      question: "For a causal continuous-time LTI system to be BIBO stable, where must all of its poles lie in the complex $s$-plane?",
      options: ["Strictly inside the unit circle", "Strictly in the open left-half plane ($\\text{Re}(s) < 0$)", "Along the $j\\omega$ imaginary axis", "In the right-half plane ($\\text{Re}(s) > 0$)"],
      answer: 1,
      explanation: "Causal poles with $\\text{Re}(s) < 0$ correspond to exponentially decaying impulse modes $e^{\\sigma t}$, ensuring absolute integrability."
    }
  },
  "dsp-04": {
    lab: {
      toolId: "python",
      title: "Sampling Aliasing Demonstration",
      task: "Generate a 900 Hz cosine sampled at $f_s = 1000\\text{ Hz}$ alongside a true 100 Hz cosine in Python and plot both over 20 ms.",
      verify: "Observe the sample dots of the 900 Hz signal falling identically onto the 100 Hz wave ($|900 - 1000| = 100\\text{ Hz}$)."
    },
    quiz: {
      question: "A 1.8 kHz pure tone is sampled at $f_s = 2.0\\text{ kHz}$ without an anti-aliasing filter. At what apparent frequency does it fold back into the $0\\text{–}1\\text{ kHz}$ baseband?",
      options: ["$200\\text{ Hz}$", "$400\\text{ Hz}$", "$800\\text{ Hz}$", "$1.8\\text{ kHz}$"],
      answer: 0,
      explanation: "The aliased frequency is $|f_{\\text{in}} - k f_s| = |1800 - 2000| = 200\\text{ Hz}$."
    }
  },
  "dsp-05": {
    lab: {
      toolId: "python",
      title: "Spectral Leakage: Rectangular vs. Hann Window FFT",
      task: "Compute a 1024-point FFT at $f_s = 1024\\text{ Hz}$ for a non-integer-bin tone ($f = 100.5\\text{ Hz}$) plus a weak $-45\\text{ dB}$ tone at $115\\text{ Hz}$, comparing Rectangular vs. Hann windows.",
      verify: "Confirm the Hann window suppresses sidelobe leakage enough to reveal the weak $115\\text{ Hz}$ peak."
    },
    quiz: {
      question: "What is the frequency bin spacing $\\Delta f$ of an $N = 2048$-point FFT sampled at $f_s = 40.96\\text{ kHz}$?",
      options: ["$10\\text{ Hz}$", "$20\\text{ Hz}$", "$40\\text{ Hz}$", "$200\\text{ Hz}$"],
      answer: 1,
      explanation: "$\\Delta f = f_s / N = 40960 / 2048 = 20\\text{ Hz/bin}$."
    }
  },
  "dsp-06": {
    lab: {
      toolId: "python",
      title: "Z-Plane Stability & Difference Equation Impulse",
      task: "Plot the pole-zero diagram of $y[n] = x[n] + 1.4\\,y[n-1] - 0.85\\,y[n-2]$ in Python and compute its first 60 impulse samples via `scipy.signal.lfilter`.",
      verify: "Verify pole radius $|z| = \\sqrt{0.85} \\approx 0.922 < 1$ so the ringing impulse decays cleanly to zero."
    },
    quiz: {
      question: "For a causal discrete-time LTI system to be BIBO stable, where must every pole of $H(z)$ lie?",
      options: ["In the left-half $z$-plane", "Strictly inside the unit circle ($|z| < 1$)", "Outside the unit circle ($|z| > 1$)", "Exactly on $|z| = 1$"],
      answer: 1,
      explanation: "Discrete modes decay as $r^n$; stability requires pole radius $r = |z| < 1$."
    }
  },
  "dsp-07": {
    lab: {
      toolId: "python",
      title: "Equiripple FIR vs. Cascaded SOS Biquad IIR",
      task: "Design both a linear-phase FIR (`scipy.signal.remez`) and a 4th-order elliptic IIR (`scipy.signal.ellip(..., output='sos')`) low-pass filter at $f_c = 1\\text{ kHz}$ ($f_s = 10\\text{ kHz}$).",
      verify: "Compare tap/multiply count and plot group delay (`scipy.signal.group_delay`) showing constant delay for FIR vs. nonlinear delay near $f_c$ for IIR."
    },
    quiz: {
      question: "Why should high-order IIR filters in Python/C always be implemented as cascaded Second-Order Sections (SOS / biquads) rather than one high-order transfer function?",
      options: ["SOS reduces phase distortion to zero", "High-order polynomial coefficients are extremely sensitive to floating/fixed-point quantization and can push poles outside $|z|=1$", "SOS runs on GPUs automatically", "Direct-form IIRs cannot represent low-pass filters"],
      answer: 1,
      explanation: "Factoring into 2nd-order biquad stages prevents coefficient quantization from destabilizing closely spaced high-Q poles."
    }
  },
  "dsp-08": {
    lab: {
      toolId: "python",
      title: "LMS Adaptive 60 Hz Noise Canceller",
      task: "Corrupt a clean sine speech proxy with a drifting 60 Hz interference + phase-shifted reference in Python, then implement a 16-tap Normalized LMS adaptive filter.",
      verify: "Plot MSE convergence curve and verify the adaptive weights cancel the 60 Hz interference within 200 samples."
    },
    quiz: {
      question: "Before decimating (downsampling) a discrete signal by an integer factor $M$, what operation must you perform first?",
      options: ["Zero-padding by $M$", "Low-pass anti-aliasing filtering to $\\omega < \\pi / M$", "Taking an inverse FFT", "Applying a high-pass differentiator"],
      answer: 1,
      explanation: "Reducing sample rate by $M$ shrinks the Nyquist boundary to $f_s/(2M)$; energy above $\\pi/M$ must be filtered out beforehand or it will alias."
    }
  },
  "dsp-09": {
    lab: {
      toolId: "python",
      title: "STFT Spectrogram Time-Frequency Tradeoff",
      task: "Synthesize a linear chirp (100 Hz to 2 kHz) plus two 5 ms impulsive clicks in Python and plot `scipy.signal.stft` spectrograms using `nperseg=64` vs. `nperseg=1024`.",
      verify: "Observe sharp time localization of the clicks at `nperseg=64` vs. sharp frequency resolution of the chirp at `nperseg=1024`."
    },
    quiz: {
      question: "In Short-Time Fourier Transform (STFT) analysis, increasing the window length $N$ achieves what tradeoff?",
      options: ["Improves BOTH time and frequency resolution", "Sharpens frequency resolution $\\Delta f$ while smearing time resolution $\\Delta t$", "Sharpens time resolution while widening frequency bins", "Eliminates Nyquist limits"],
      answer: 1,
      explanation: "By the Gabor time-frequency uncertainty principle ($\Delta t \\cdot \\Delta f \\ge 1/(4\\pi)$), wider windows narrow $\\Delta f$ at the cost of coarser time resolution."
    }
  },
  "dsp-10": {
    lab: {
      toolId: "python",
      title: "Delay-and-Sum 4-Mic Array Beamformer",
      task: "Simulate 4 linearly spaced microphones ($d = 4\\text{ cm}$) receiving a 2 kHz desired signal at $0^\\circ$ and an interferer at $+45^\\circ$ in Python, applying geometric time delays.",
      verify: "Plot the polar beam pattern and measure dB attenuation of the $+45^\\circ$ interferer."
    },
    quiz: {
      question: "In a uniform linear microphone array with element spacing $d$, what causes 'spatial aliasing' (unwanted grating lobes) at high frequencies?",
      options: ["Using floating-point samples", "Element spacing exceeding half a wavelength ($d > \\lambda / 2$)", "Applying a Hann window", "Sampling faster than 48 kHz"],
      answer: 1,
      explanation: "Just like time-domain sampling requires $T_s < 1/(2 f_{\\max})$, spatial sampling without grating lobes requires $d \\le \\lambda_{\\min} / 2$."
    }
  },
  "dig-01": {
    lab: {
      toolId: "python",
      title: "Two's Complement & K-Map Truth Table Checker",
      task: "Write a Python script converting signed integers (`-128` to `+127`) into 8-bit two's complement binary and verifying overflow flags when adding two signed 8-bit numbers.",
      verify: "Confirm `01111111 + 00000001` (`+127 + 1`) triggers signed overflow (`V = 1`) while unsigned addition of `0x7F + 0x01` has `C = 0`."
    },
    quiz: {
      question: "What is the 8-bit two's complement representation of decimal $-19$?",
      options: ["`10010011`", "`11101100`", "`11101101`", "`11101011`"],
      answer: 2,
      explanation: "$+19 = \\text{00010011}_2$; invert bits (`11101100`) and add 1 to get `11101101`."
    }
  },
  "dig-02": {
    lab: {
      toolId: "edaplayground",
      title: "Traffic-Light Moore FSM in Verilog",
      task: "Code a 3-state synchronous Moore Finite State Machine (`GREEN`, `YELLOW`, `RED`) with active-low reset in EDA Playground and view state transitions in EPWave/GTKWave.",
      verify: "Confirm outputs depend solely on registered current state and transition cleanly on rising clock edges."
    },
    quiz: {
      question: "What is the primary distinction between a Moore FSM and a Mealy FSM?",
      options: ["Moore FSMs use latches instead of flip-flops", "Moore outputs depend only on current state; Mealy outputs depend on current state AND current inputs", "Mealy FSMs cannot have resets", "Moore FSMs require two clocks"],
      answer: 1,
      explanation: "Mealy machines can react within the same cycle to input changes (fewer states, possible combinational path), whereas Moore outputs change only on clock edges."
    }
  },
  "dig-03": {
    lab: {
      toolId: "edaplayground",
      title: "Parameterized Parameter-Width Synchronous FIFO",
      task: "Write a synthesizable SystemVerilog `logic` parameterized FIFO (`WIDTH=8, DEPTH=16`) using non-blocking `<=` assignments in `always_ff` and a self-checking testbench.",
      verify: "Test simultaneous read/write, full flag assertion, empty flag assertion, and zero X-propagation."
    },
    quiz: {
      question: "In Verilog/SystemVerilog, why must sequential `always_ff @(posedge clk)` blocks use non-blocking (`<=`) assignments instead of blocking (`=`) assignments?",
      options: ["`<=` synthesizes to faster gates", "`<=` updates all flip-flops simultaneously at the end of the clock delta, preventing simulation race conditions between chained registers", "`=` is illegal in SystemVerilog", "`<=` automatically infers block RAM"],
      answer: 1,
      explanation: "Blocking `=` in clocked blocks creates evaluation-order races where a downstream flop can read the new value of an upstream flop in the same edge."
    }
  },
  "dig-04": {
    lab: {
      toolId: "edaplayground",
      title: "2-Flop CDC Synchronizer Simulation",
      task: "Simulate an asynchronous input pulse crossing from a 50 MHz domain into a 133 MHz domain through a 2-flip-flop synchronizer chain in EDA Playground.",
      verify: "Confirm the synchronized output settles cleanly to the 133 MHz clock edge and inspect why multi-bit binary buses fail without Gray coding or async FIFOs."
    },
    quiz: {
      question: "In static timing analysis, if clock period $T_{\\text{clk}} = 10\\text{ ns}$, launch flop $t_{CQ} = 0.8\\text{ ns}$, capture flop $t_{\\text{setup}} = 0.5\\text{ ns}$, and clock skew is $0$, what is the maximum allowed combinational logic delay $t_{\\text{comb}}$?",
      options: ["$8.7\\text{ ns}$", "$9.2\\text{ ns}$", "$9.5\\text{ ns}$", "$10.0\\text{ ns}$"],
      answer: 0,
      explanation: "$t_{\\text{comb,max}} = T_{\\text{clk}} - t_{CQ} - t_{\\text{setup}} = 10.0 - 0.8 - 0.5 = 8.7\\text{ ns}$."
    }
  },
  "dig-05": {
    lab: {
      toolId: "edaplayground",
      title: "32-Bit RISC-V ALU + Zero/Overflow Flags",
      task: "Implement a combinational `always_comb` RV32I ALU supporting `ADD`, `SUB`, `AND`, `OR`, `XOR`, `SLT`, and `SLL/SRL` in SystemVerilog with an exhaustive testbench.",
      verify: "Verify `Zero` flag asserts when `A - B == 0` and `SLT` handles signed negative vs. positive comparisons properly."
    },
    quiz: {
      question: "In a single-cycle CPU, what determines the minimum achievable clock period $T_{\\text{clk}}$?",
      options: ["The fastest instruction (e.g., NOP)", "The critical path of the slowest instruction (typically Load Word: IMEM + RegRead + ALU + DMEM + RegSetup)", "Register file size alone", "Number of ALU opcodes"],
      answer: 1,
      explanation: "Because every instruction completes in one clock cycle, $T_{\\text{clk}}$ must accommodate the longest end-to-end instruction path (`LW`)."
    }
  },
  "dig-06": {
    lab: {
      toolId: "edaplayground",
      title: "Pipeline Data Forwarding & Load-Use Stall Unit",
      task: "Write a Verilog forwarding unit module checking `EX/MEM.Rd` and `MEM/WB.Rd` against `ID/EX.Rs1/Rs2` (excluding `x0`) and generating a 1-cycle stall on load-use hazards.",
      verify: "Verify back-to-back `ADD x3,x1,x2; SUB x4,x3,x5` resolves via forwarding with zero bubbles, while `LW x3; ADD x4,x3,x5` inserts exactly 1 stall."
    },
    quiz: {
      question: "Which hazard in a classic 5-stage RISC pipeline CANNOT be eliminated purely by EX-to-EX forwarding and requires at least a 1-cycle stall?",
      options: ["ALU-to-ALU RAW hazard", "Load-use RAW hazard (`LW` followed immediately by an ALU instruction reading that loaded register)", "WAR hazard", "WAW hazard"],
      answer: 1,
      explanation: "Memory data from `LW` is only ready at the end of the `MEM` stage, too late for the next instruction's `EX` stage without a 1-cycle bubble."
    }
  },
  "dig-07": {
    lab: {
      toolId: "python",
      title: "Set-Associative Cache Hit/Miss Trace Simulator",
      task: "Write a 50-line Python cache simulator (4 KB, 4-way set-associative, 64-byte blocks, LRU replacement) and feed it a strided array-access address trace.",
      verify: "Print tag/index/offset breakdown and compare miss rates for stride-1 vs. stride-1024 accesses."
    },
    quiz: {
      question: "A 32-bit byte-addressed processor has a 32 KB, 4-way set-associative cache with 64-byte cache lines. How many bits are used for the Index and Byte Offset fields?",
      options: ["6-bit Offset, 7-bit Index", "6-bit Offset, 9-bit Index", "5-bit Offset, 8-bit Index", "6-bit Offset, 10-bit Index"],
      answer: 0,
      explanation: "64-byte line $\\implies 6$ offset bits. Number of sets $= 32768 / (4 \\times 64) = 128 = 2^7 \\implies 7$ index bits (leaving 19 tag bits)."
    }
  },
  "dig-08": {
    lab: {
      toolId: "python",
      title: "Tomasulo / Scoreboard Dependency Graph Tracer",
      task: "Model register renaming in Python on a 6-instruction snippet containing WAR and WAW false dependencies (`ADD r1,r2,r3; MUL r2,r4,r5; SUB r1,r6,r7`) mapped onto physical registers `p1..p16`.",
      verify: "Confirm renaming removes WAR and WAW hazards so independent instructions can issue out of order."
    },
    quiz: {
      question: "How does hardware register renaming eliminate Write-After-Read (WAR) and Write-After-Write (WAW) hazards in out-of-order processors?",
      options: ["By flushing the pipeline on every branch", "By mapping architectural registers onto a larger pool of unique physical registers on each write", "By disabling caches", "By lowering clock frequency"],
      answer: 1,
      explanation: "WAR and WAW are false name dependencies caused by reusing the same architectural register name; assigning fresh physical registers decouples them."
    }
  },
  "dig-09": {
    lab: {
      toolId: "edaplayground",
      title: "AXI4-Lite Valid/Ready Handshake Master-Slave",
      task: "Implement a minimal AXI4-Lite slave register file in SystemVerilog verifying that `VALID` never waits on `READY` before asserting and data transfers strictly on `VALID && READY`.",
      verify: "Test backpressure by toggling `AWREADY`/`WREADY` randomly in the testbench and verify zero lost writes."
    },
    quiz: {
      question: "Under the ARM AMBA AXI specification, what rule prevents deadlock between a `VALID` producer and a `READY` consumer?",
      options: ["`READY` must always go high before `VALID`", "Once `VALID` is asserted, the source MUST keep it high (and payload stable) until `READY` is also high; it cannot wait for `READY` to assert `VALID`", "Transfers only happen on negative edges", "All 5 AXI channels share one wire"],
      answer: 1,
      explanation: "If a source waited for `READY` while a sink waited for `VALID`, both would deadlock forever; AXI forbids `VALID` depending on `READY`."
    }
  },
  "dig-10": {
    lab: {
      toolId: "edaplayground",
      title: "SystemVerilog Assertions (SVA) for Handshake Protocol",
      task: "Add immediate and concurrent `assert property (@(posedge clk) valid && !ready |=> valid && $stable(data))` checks to an RTL testbench in EDA Playground.",
      verify: "Inject a deliberate 1-cycle data glitch while `ready == 0` and confirm the assertion flags the exact cycle."
    },
    quiz: {
      question: "What fundamental guarantee does Formal Verification (model checking) provide that constrained-random simulation cannot?",
      options: ["Faster wall-clock wallboards for 1-billion-cycle workloads", "Mathematical proof across ALL reachable input sequences up to the bounded/unbounded state space (zero blind spots)", "Automatic PCB layout", "Lower FPGA LUT utilization"],
      answer: 1,
      explanation: "Simulation only tests sampled stimuli, whereas formal engines exhaustively prove properties hold—or produce a minimal counterexample trace—for every legal input."
    }
  }
});
