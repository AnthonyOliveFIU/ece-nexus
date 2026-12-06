window.ECE_FREE_TOOLS = {
  ltspice: {
    name: "LTspice",
    cost: "Free (Analog Devices)",
    platforms: "Windows / macOS",
    url: "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html",
    summary: "Industry-standard SPICE circuit, transient, AC sweep, noise, and power-electronics simulator."
  },
  falstad: {
    name: "Falstad CircuitJS",
    cost: "Free & Open Source",
    platforms: "Web Browser",
    url: "https://www.falstad.com/circuit/circuitjs.html",
    summary: "Real-time animated browser circuit simulator showing live current flow, phasors, and op-amp waveforms."
  },
  kicad: {
    name: "KiCad EDA",
    cost: "Free & Open Source",
    platforms: "Windows / macOS / Linux",
    url: "https://www.kicad.org/",
    summary: "Full schematic capture, multi-layer PCB layout, DRC, impedance calculator, and Gerber/STEP export."
  },
  python: {
    name: "Python (NumPy / SciPy / Matplotlib)",
    cost: "Free & Open Source",
    platforms: "Windows / macOS / Linux",
    url: "https://scipy.org/",
    summary: "Scientific computing stack for FFTs, digital filters, Bode plots, state-space LQR, and Monte Carlo."
  },
  pandapower: {
    name: "pandapower",
    cost: "Free & Open Source",
    platforms: "Python (Cross-Platform)",
    url: "https://www.pandapower.org/",
    summary: "Power system modeling library for per-unit grids, Newton-Raphson power flow, and short-circuit faults."
  },
  qucs: {
    name: "Qucs-S & SimSmith",
    cost: "Free & Open Source",
    platforms: "Windows / macOS / Linux",
    url: "https://ra3xdh.github.io/",
    summary: "RF circuit, Touchstone S-parameter, Smith chart impedance matching, and microstrip line simulation."
  },
  wokwi: {
    name: "Wokwi + PlatformIO",
    cost: "Free",
    platforms: "Web / VS Code",
    url: "https://wokwi.com/",
    summary: "Interactive browser simulator for ESP32, STM32, Arduino, FreeRTOS tasks, SPI/I2C sensors, and logic traces."
  },
  stm32cube: {
    name: "STM32CubeIDE",
    cost: "Free (ST)",
    platforms: "Windows / macOS / Linux",
    url: "https://www.st.com/en/development-tools/stm32cubeide.html",
    summary: "Bare-metal & HAL microcontroller IDE with interactive PLL clock-tree configurator, DMA setup, and SWD debug."
  },
  ros2: {
    name: "ROS 2 + Gazebo",
    cost: "Free & Open Source",
    platforms: "Linux / Windows",
    url: "https://docs.ros.org/",
    summary: "Robotics middleware, TF2 coordinate frames, URDF kinematic models, and 3D physics simulation."
  },
  edaplayground: {
    name: "EDA Playground / Verilator + GTKWave",
    cost: "Free & Open Source",
    platforms: "Web / Desktop",
    url: "https://www.edaplayground.com/",
    summary: "Zero-install SystemVerilog/Verilog RTL simulator and VCD waveform viewer for FSMs, RISC-V, and assertions."
  },
  openems: {
    name: "openEMS / Meep",
    cost: "Free & Open Source",
    platforms: "Windows / macOS / Linux",
    url: "https://www.openems.de/",
    summary: "3D FDTD electromagnetic solver for microstrip antennas, waveguides, S11 return loss, and radiation patterns."
  },
  gnuradio: {
    name: "GNU Radio Companion",
    cost: "Free & Open Source",
    platforms: "Windows / macOS / Linux",
    url: "https://www.gnuradio.org/",
    summary: "Visual flowgraph studio for AM/FM, I/Q QAM constellations, OFDM, matched filters, and SDR links."
  },
  ngspice: {
    name: "Ngspice + Magic VLSI",
    cost: "Free & Open Source",
    platforms: "Linux / macOS / Windows",
    url: "https://ngspice.sourceforge.io/",
    summary: "Open-source BSIM MOSFET circuit simulation and physical IC layout with DRC/LVS extraction."
  },
  octave: {
    name: "GNU Octave",
    cost: "Free & Open Source",
    platforms: "Windows / macOS / Linux",
    url: "https://octave.org/",
    summary: "MATLAB-compatible numerical solver for linear algebra, ODEs, root locus, and control transfer functions."
  },
  git: {
    name: "Git & GitHub",
    cost: "Free & Open Source",
    platforms: "Windows / macOS / Linux",
    url: "https://git-scm.com/",
    summary: "Distributed version control for firmware, schematics, simulation scripts, and design-review history."
  }
};

window.ECE_CAPSTONES = {
  power: {
    title: "3-Bus Microgrid Power Flow, Fault & Solar Inverter Study",
    toolIds: ["pandapower", "ltspice"],
    summary: "Combine phasors, per-unit transformers, power factor correction, short-circuit faults, and a buck/inverter stage into one complete grid engineering report.",
    milestones: [
      "Model a 3-bus 13.8 kV / 480 V radial feeder with a step-down transformer in pandapower (per-unit base 10 MVA).",
      "Run Newton-Raphson power flow under heavy inductive motor load, then size a shunt capacitor bank to lift bus PF from 0.78 lagging to 0.95.",
      "Simulate a bolted 3-phase and single-line-to-ground fault at Bus 3 to verify pickup currents for overcurrent relay coordination.",
      "Build a 48 V-to-400 V DC-DC boost + single-phase H-bridge SPWM inverter stage in LTspice and measure output voltage THD."
    ],
    deliverable: "A verified bus voltage/fault table + LTspice SPWM waveform plot showing <5% THD after LC filtering."
  },
  rf: {
    title: "2.4 GHz Low-Noise Amplifier & Microstrip Matching Front-End",
    toolIds: ["qucs", "kicad"],
    summary: "Design a 2.45 GHz RF receiver front-end from transmission-line impedance matching and Smith chart synthesis through S-parameter stability, noise figure, and microstrip layout.",
    milestones: [
      "Calculate 50-ohm FR-4 microstrip width and quarter-wave length at 2.45 GHz in KiCad's Transmission Line Calculator.",
      "Synthesize an L-network input match on the Smith chart in Qucs-S/SimSmith from a complex transistor input impedance to 50 ohms.",
      "Run a 2-port S-parameter sweep (1–4 GHz) to verify Rollett stability factor K > 1, S11 < -15 dB, and cascaded Friis noise figure.",
      "Add a 3rd-order coupled-line microstrip bandpass filter ahead of the LNA and lay out the grounded coplanar waveguide board in KiCad."
    ],
    deliverable: "S11/S21 Touchstone plot meeting -15 dB return loss at 2.45 GHz + KiCad RF layout with via-stitched ground."
  },
  embedded: {
    title: "Interrupt-Driven FreeRTOS Environmental Telemetry Node",
    toolIds: ["wokwi", "stm32cube"],
    summary: "Architect deterministic bare-metal/RTOS firmware using timers, DMA, I2C/SPI sensors, watchdogs, and safe ring-buffer telemetry.",
    milestones: [
      "Configure a 1 kHz hardware timer PWM output and an interrupt-driven ADC/I2C sensor sampler in Wokwi (ESP32/STM32).",
      "Route UART telemetry through a lock-free ring buffer or DMA channel so ISRs execute in under 10 microseconds.",
      "Split sampling, filtering, and serial logging into prioritized FreeRTOS tasks linked by queues and guarded against priority inversion.",
      "Arm an independent watchdog timer (IWDG) and simulate a deliberate task hang to confirm safe reset recovery."
    ],
    deliverable: "Working Wokwi project link + logic-analyzer trace showing zero missed sensor samples during UART bursts."
  },
  robotics: {
    title: "2-DOF Planar Arm & Mobile Robot Estimation + Control Stack",
    toolIds: ["python", "ros2"],
    summary: "Unify Laplace transfer functions, PID anti-windup, LQR state-space, forward/inverse kinematics, and Kalman sensor fusion in a closed-loop simulator.",
    milestones: [
      "Build a 2-DOF planar manipulator URDF and compute forward kinematics plus the 2x2 analytical Jacobian in Python.",
      "Design a discrete PID controller with anti-windup clamping for joint angles and compare step overshoot against an LQR state-feedback controller.",
      "Fuse noisy wheel-odometry + IMU measurements with a 2D Extended Kalman Filter (EKF) in Python and plot 2-sigma covariance bounds.",
      "Publish joint states and TF2 transforms in ROS 2 / Gazebo to verify collision-free trajectory tracking."
    ],
    deliverable: "Python/ROS 2 closed-loop notebook showing <5% overshoot and EKF position RMSE below raw odometry."
  },
  analog: {
    title: "Low-Noise Precision Sensor Conditioning & Active Filter Front-End",
    toolIds: ["ltspice", "falstad"],
    summary: "Design a complete analog signal chain from a Wheatstone bridge transducer through an instrumentation amplifier, Sallen-Key anti-aliasing filter, and LDO rail.",
    milestones: [
      "Bias a 3-op-amp instrumentation amplifier (INA) in LTspice for 100x differential gain with 10 mV bridge excitation.",
      "Run AC + noise simulation to check gain-bandwidth margin, phase margin (>45 deg), and input-referred noise density.",
      "Cascade a 2nd-order Butterworth Sallen-Key low-pass filter (fc = 1 kHz) to attenuate 60 Hz / switching harmonics.",
      "Power the analog rail from a simulated linear LDO regulator with bypass capacitors and check PSRR at 100 kHz."
    ],
    deliverable: "LTspice schematic + Bode/transient/noise plots demonstrating clean 0–3.3 V ADC-ready output."
  },
  pcb: {
    title: "4-Layer USB-C Buck Converter & High-Speed MCU Board",
    toolIds: ["kicad", "ltspice"],
    summary: "Take a mixed-signal embedded power board from hierarchical schematic capture through controlled-impedance stackup, hot-loop minimization, and manufacturing Gerbers.",
    milestones: [
      "Draw a hierarchical KiCad schematic with a USB-C receptacle (5.1k CC resistors, ESD TVS diodes), a 5 V-to-3.3 V buck converter, and an MCU.",
      "Define a 4-layer stackup (Signal / GND / PWR+GND / Signal) and compute 90-ohm differential pair geometry for USB D+/D-.",
      "Route the buck converter keeping the input cap + switch + inductor hot loop compact, and length-match the USB differential pair.",
      "Run ERC/DRC with zero errors, add thermal relief vias under the regulator pad, and export production Gerbers + BOM."
    ],
    deliverable: "DRC-clean 4-layer KiCad PCB project + exported Gerber/drill package and 3D render."
  },
  dsp: {
    title: "Real-Time Multi-Band Audio Denoiser & Spectral Analyzer",
    toolIds: ["python", "octave"],
    summary: "Build an end-to-end DSP pipeline covering sampling, Hann-windowed FFT, equiripple FIR/IIR filtering, LMS adaptive noise cancellation, and STFT spectrograms.",
    milestones: [
      "Synthesize a clean speech/tone signal corrupted by 60 Hz hum + broadband white noise at 48 kHz in Python/SciPy.",
      "Plot the Hann-windowed FFT spectrum and STFT spectrogram to isolate interference bands without spectral leakage.",
      "Design a linear-phase Parks-McClellan FIR bandpass filter and a cascaded SOS biquad IIR notch filter, verifying stability on the Z-plane.",
      "Implement an LMS adaptive filter to track drifting interference and compare output SNR before and after processing."
    ],
    deliverable: "Python notebook with Z-plane pole-zero plot, filter magnitude/phase response, and >=15 dB SNR improvement."
  },
  digital: {
    title: "Pipelined 32-Bit RISC-V Core with AXI-Lite UART Peripheral",
    toolIds: ["edaplayground"],
    summary: "Write synthesizable SystemVerilog RTL for a 5-stage RV32I processor with hazard forwarding, AXI-Lite memory-mapped I/O, and self-checking assertions.",
    milestones: [
      "Implement a 32-bit ALU, register file, and single-cycle RV32I control unit in SystemVerilog and verify basic instruction execution.",
      "Add IF/ID/EX/MEM/WB pipeline registers with data-forwarding muxes and load-use stall logic.",
      "Attach a memory-mapped AXI-Lite UART transmitter peripheral so simulated assembly code prints characters.",
      "Add SystemVerilog Assertions (SVA) checking handshake validity and inspect hazard stalls in GTKWave."
    ],
    deliverable: "Passing SystemVerilog testbench + GTKWave VCD screenshot showing forwarded back-to-back ALU instructions."
  },
  emag: {
    title: "2.4 GHz Microstrip Patch Antenna & Waveguide Field Simulation",
    toolIds: ["openems", "python"],
    summary: "Apply Maxwell's equations, skin depth, Fresnel boundaries, and 3D FDTD numerical modeling to design and verify a real radiating structure.",
    milestones: [
      "Compute theoretical half-wave patch dimensions (L, W) and inset feed depth on FR-4/Rogers substrate in Python.",
      "Build the 3D dielectric + copper patch + PML absorbing boundary geometry in openEMS.",
      "Run transient Gaussian-pulse FDTD excitation and compute S11 return loss from 1.5 GHz to 3.5 GHz.",
      "Extract E-plane and H-plane far-field radiation patterns, directivity (dBi), and 3 dB beamwidth."
    ],
    deliverable: "S11 resonance curve dipping below -15 dB at 2.45 GHz + polar radiation pattern plot."
  },
  comms: {
    title: "End-to-End QPSK/16-QAM OFDM Wireless Link Simulator",
    toolIds: ["gnuradio", "python"],
    summary: "Simulate baseband pulse shaping, I/Q constellation mapping, AWGN noise, convolutional/Hamming FEC, and cyclic-prefix OFDM synchronization.",
    milestones: [
      "Generate random bitstreams, map them to Gray-coded QPSK and 16-QAM symbols, and apply Root-Raised-Cosine (RRC) pulse shaping.",
      "Pass the baseband waveform through an AWGN + multipath channel with carrier frequency offset in GNU Radio or Python.",
      "Plot eye diagrams and constellation scatter diagrams across Eb/N0 = 0 to 16 dB and compare measured BER against theoretical curves.",
      "Add Hamming(7,4) or convolutional FEC + cyclic-prefix OFDM framing and verify coding gain in dB."
    ],
    deliverable: "Measured vs. theoretical waterfall BER curve + clean 16-QAM constellation recovery plot."
  },
  vlsi: {
    title: "45nm/130nm CMOS Inverter Chain, D-Flip-Flop & 6T SRAM Cell",
    toolIds: ["ngspice"],
    summary: "Characterize MOS threshold behavior, logical effort sizing, dynamic/leakage power, Elmore interconnect delay, and SRAM read/write noise margins in Ngspice.",
    milestones: [
      "Sweep Vgs and Vds on NMOS/PMOS models in Ngspice to extract threshold voltage Vt and Id-Vds saturation curves.",
      "Size a 4-stage CMOS inverter buffer chain using logical effort (stage effort f ~ 4) to drive a 500 fF load with minimum delay.",
      "Simulate a master-slave transmission-gate D flip-flop to measure setup time, hold time, and clock-to-Q propagation delay.",
      "Build a 6T SRAM bitcell and generate the butterfly static noise margin (SNM) curve during read access."
    ],
    deliverable: "Ngspice waveform deck reporting t_pHL/t_pLH, energy per transition (CV^2), and SRAM hold/read SNM in mV."
  },
  mathlab: {
    title: "Automated Spice-to-Python Bode, Tolerance & Design Review Suite",
    toolIds: ["ltspice", "python", "git"],
    summary: "Combine complex phasor math, ODE step responses, Monte Carlo component tolerances, and Git-tracked schematic/script reviews into a reproducible lab workflow.",
    milestones: [
      "Simulate an RLC bandpass network in LTspice with 5% resistor/capacitor Monte Carlo stepping (.step param / mc()).",
      "Export LTspice AC/transient CSV data and parse it in Python (NumPy/SciPy) to compute -3 dB bandwidth, Q-factor, and 3-sigma bounds.",
      "Overlay the analytical ODE transfer-function Bode plot against the simulated SPICE curve to verify zero modeling error.",
      "Package the schematic, Python analysis script, and datasheet derating checklist into a clean Git repository with a README."
    ],
    deliverable: "Git-versioned analysis repo with overlaid analytical vs. Monte Carlo SPICE plots and formal design-review checklist."
  }
};

window.ECE_UNIT_PRACTICE = {
  "pwr-01": {
    lab: {
      toolId: "falstad",
      title: "Time-Domain vs. Phasor Phase Shift",
      task: "Build a 60 Hz AC source (170 V peak = 120 Vrms) driving a 10-ohm resistor in series with a 26.5 mH inductor in Falstad CircuitJS. View voltage and current scopes simultaneously.",
      verify: "Confirm current lags voltage by 45 degrees (impedance 10 + j10 ohms) and peak current equals 12.0 A."
    },
    quiz: {
      question: "A 60 Hz sinusoid has time-domain expression $v(t) = 169.7\\cos(377t + 30^\\circ)$ V. What is its standard power-engineering RMS phasor?",
      options: ["$169.7 \\angle 30^\\circ$ V", "$120 \\angle 30^\\circ$ Vrms", "$120 \\angle -30^\\circ$ Vrms", "$84.9 \\angle 30^\\circ$ Vrms"],
      answer: 1,
      explanation: "Power phasors use RMS magnitude: $V_{\\text{rms}} = V_m / \\sqrt{2} = 169.7 / 1.414 = 120$ V at phase $+30^\\circ$."
    }
  },
  "pwr-02": {
    lab: {
      toolId: "ltspice",
      title: "Shunt Capacitor Power Factor Correction",
      task: "Simulate a 120 Vrms, 60 Hz source feeding an inductive motor model ($R = 8\\,\\Omega$, $L = 16\\text{ mH}$) in LTspice. Add a parallel capacitor and sweep C until input current is in phase with source voltage.",
      verify: "Measure apparent power $|S|$ dropping while real power $P$ stays constant after adding ~$165\\,\\mu\\text{F}$."
    },
    quiz: {
      question: "A load draws $\\mathbf{V} = 120\\angle 0^\\circ$ Vrms and $\\mathbf{I} = 10\\angle -36.87^\\circ$ A rms. What is its complex power $\\mathbf{S} = \\mathbf{V}\\mathbf{I}^*$?",
      options: ["$960 - j720$ VA", "$960 + j720$ VA", "$1200 + j0$ VA", "$720 + j960$ VA"],
      answer: 1,
      explanation: "Lagging current ($-36.87^\\circ$) conjugated becomes $+36.87^\\circ$, giving positive reactive power $Q = +720$ VAR and $P = 960$ W."
    }
  },
  "pwr-03": {
    lab: {
      toolId: "falstad",
      title: "Balanced 3-Phase Wye Neutral Current Check",
      task: "Wire three 120 Vrms sources spaced 120 degrees apart in Falstad CircuitJS feeding a balanced Y-connected resistor bank with a neutral return wire.",
      verify: "Verify line-to-line voltage reads ~208 Vrms ($\\sqrt{3} \\times 120$) and neutral current reads 0 A until you unbalance one phase."
    },
    quiz: {
      question: "In a balanced 3-phase system with line-to-line voltage $V_{LL} = 480$ Vrms and line current $I_L = 50$ A at 0.8 PF lagging, what is the total 3-phase real power $P_{3\\phi}$?",
      options: ["$19.2$ kW", "$33.26$ kW", "$41.57$ kW", "$57.6$ kW"],
      answer: 1,
      explanation: "$P_{3\\phi} = \\sqrt{3}\\, V_{LL}\\, I_L\\, \\text{PF} = 1.732 \\times 480 \\times 50 \\times 0.8 \\approx 33.26$ kW."
    }
  },
  "pwr-04": {
    lab: {
      toolId: "python",
      title: "Per-Unit Base Conversion Calculator",
      task: "Write a 20-line Python script converting a 25 MVA, 13.8 kV / 69 kV transformer's $X = 0.08$ pu reactance onto a shared 100 MVA system base.",
      verify: "Confirm the new per-unit reactance scales proportionally to $Z_{\\text{pu,new}} = 0.08 \\times (100/25) = 0.32$ pu."
    },
    quiz: {
      question: "A 10 MVA transformer has $X = 0.06$ pu on its own 10 MVA base. What is its reactance on a 50 MVA system base (same voltage base)?",
      options: ["$0.012$ pu", "$0.06$ pu", "$0.30$ pu", "$1.50$ pu"],
      answer: 2,
      explanation: "$Z_{\\text{pu,new}} = Z_{\\text{pu,old}} (S_{\\text{new}}/S_{\\text{old}}) = 0.06 \\times (50/10) = 0.30$ pu."
    }
  },
  "pwr-05": {
    lab: {
      toolId: "pandapower",
      title: "3-Bus Radial Power Flow",
      task: "Create a 3-bus network in Python pandapower (1 slack bus, 2 PQ load buses) and execute `pp.runpp(net)` to inspect bus voltage drops and line losses.",
      verify: "Verify voltage magnitude drops along the feeder and increase line $X/R$ to observe voltage sensitivity."
    },
    quiz: {
      question: "In AC power flow analysis, which two quantities are specified at a PV (generator) bus?",
      options: ["$P$ and $Q$", "$P$ and $|V|$", "$|V|$ and $\\delta$", "$Q$ and $\\delta$"],
      answer: 1,
      explanation: "A generator bus fixes real power injection $P$ and terminal voltage magnitude $|V|$; the solver finds $Q$ and phase angle $\\delta$."
    }
  },
  "pwr-06": {
    lab: {
      toolId: "python",
      title: "Symmetrical Components Sequence Matrix",
      task: "Implement the Fortescue $A$ transformation matrix ($a = 1\\angle 120^\\circ$) in NumPy and decompose an unbalanced fault current $[100\\angle 0^\\circ, 20\\angle 150^\\circ, 20\\angle -150^\\circ]$ into $I_0, I_1, I_2$.",
      verify: "Verify $I_0 + I_1 + I_2$ reconstructs phase A current within floating-point precision."
    },
    quiz: {
      question: "During a single-line-to-ground (SLG) fault on phase A, how are the positive-, negative-, and zero-sequence networks connected?",
      options: ["All three in parallel", "All three in series", "Positive and negative only in parallel", "Zero sequence disconnected"],
      answer: 1,
      explanation: "At an SLG fault, $I_{a0} = I_{a1} = I_{a2} = I_f/3$, which requires the three sequence Thevenin equivalents to be connected in series."
    }
  },
  "pwr-07": {
    lab: {
      toolId: "python",
      title: "Inverse-Time Overcurrent Relay Curve",
      task: "Plot IEEE C37.112 very-inverse time-current curves for two series relays (upstream + downstream) in Matplotlib with a 0.3 s coordination time interval (CTI).",
      verify: "Confirm the upstream relay curve remains strictly at least 0.3 s above the downstream relay across the entire fault current range."
    },
    quiz: {
      question: "Why do long transmission lines exhibit the Ferranti effect (receiving-end voltage higher than sending-end voltage) under light load?",
      options: ["Excessive series $I^2R$ heating", "Charging current through shunt capacitance interacting with series inductance", "Transformer core saturation", "Zero-sequence ground resistance"],
      answer: 1,
      explanation: "Under no-load or light load, capacitive charging current flowing through series line inductance creates a voltage rise toward the open end."
    }
  },
  "pwr-08": {
    lab: {
      toolId: "octave",
      title: "Induction Motor Torque-Slip Curve",
      task: "Plot electromagnetic torque $T(\\text{slip})$ from $s = 1$ (locked rotor) to $s = 0$ (synchronous speed) in GNU Octave/Python using the IEEE single-cage equivalent circuit.",
      verify: "Observe breakdown (pull-out) torque peak and verify that doubling rotor resistance $R_2$ shifts peak torque to higher slip without reducing peak magnitude."
    },
    quiz: {
      question: "A 4-pole, 60 Hz induction motor runs at 1746 RPM under load. What is its per-unit slip $s$?",
      options: ["$0.015$ (1.5%)", "$0.030$ (3.0%)", "$0.050$ (5.0%)", "$0.060$ (6.0%)"],
      answer: 1,
      explanation: "Synchronous speed $N_s = 120f/P = 120(60)/4 = 1800$ RPM, so $s = (1800 - 1746)/1800 = 54/1800 = 0.03$ (3%)."
    }
  },
  "pwr-09": {
    lab: {
      toolId: "ltspice",
      title: "Synchronous Buck Converter Efficiency & Ripple",
      task: "Simulate a 12 V-to-3.3 V, 250 kHz buck converter in LTspice ($L = 10\\,\\mu\\text{H}$, $C = 47\\,\\mu\\text{F}$, $R_{\\text{load}} = 1.65\\,\\Omega$). Measure steady-state output voltage ripple.",
      verify: "Confirm duty cycle settles near $D \\approx 3.3/12 = 27.5\\%$ and inductor ripple $\\Delta I_L$ matches $(V_{\\text{in}}-V_{\\text{out}})DT_s/L$."
    },
    quiz: {
      question: "An ideal buck converter steps 24 V down to 6 V in continuous conduction mode (CCM). What steady-state duty cycle $D$ is required?",
      options: ["$0.15$", "$0.25$", "$0.33$", "$0.75$"],
      answer: 1,
      explanation: "In CCM, $V_{\\text{out}} = D \\cdot V_{\\text{in}}$, so $D = 6/24 = 0.25$ (25%)."
    }
  },
  "pwr-10": {
    lab: {
      toolId: "python",
      title: "Solar PV I-V Curve & Perturb-and-Observe MPPT",
      task: "Model a single-diode solar PV array in Python, plot its $I\\text{-}V$ and $P\\text{-}V$ curves at 1000 W/m^2 and 400 W/m^2, and run a 50-step P&O MPPT loop.",
      verify: "Confirm the P&O tracker converges within 1% of true $P_{\\text{mpp}}$ even after a step drop in irradiance."
    },
    quiz: {
      question: "Why must a grid-following solar inverter execute anti-islanding detection?",
      options: ["To maximize battery float voltage", "To prevent energizing a de-energized utility line during grid outages", "To increase switching frequency", "To eliminate DC-bus capacitors"],
      answer: 1,
      explanation: "If the utility disconnects for maintenance or faults, an islanded inverter could back-feed dangerous voltage onto lines crews expect to be dead."
    }
  },
  "rf-01": {
    lab: {
      toolId: "ltspice",
      title: "Lossless Transmission Line TDR Step Reflection",
      task: "Place an ideal `tline` ($Z_0 = 50\\,\\Omega$, $T_d = 5\\text{ ns}$) in LTspice driven by a 2 V step through a $50\\,\\Omega$ source resistor and terminated in an open circuit.",
      verify: "Verify the input voltage steps to 1 V initially ($Z_0/(Z_s+Z_0)$) and rises to 2 V after exactly $2T_d = 10\\text{ ns}$."
    },
    quiz: {
      question: "As a rule of thumb, when must a PCB trace carrying a signal with wavelength $\\lambda$ be modeled as a distributed transmission line rather than a lumped wire?",
      options: ["Longer than $\\lambda / 100$", "Longer than $\\lambda / 10$", "Only above 10 GHz", "Only when shorter than $\\lambda / 4$"],
      answer: 1,
      explanation: "When electrical length exceeds roughly $\\lambda/10$ (or rise time $t_r < 4\\,T_d$), phase shift and reflections along the trace cannot be ignored."
    }
  },
  "rf-02": {
    lab: {
      toolId: "python",
      title: "VSWR, Return Loss & Mismatch Loss Table",
      task: "Write a Python function taking complex load $Z_L$ and $Z_0 = 50\\,\\Omega$ to output $|\\Gamma|$, VSWR, Return Loss (dB), and Mismatch Loss (dB) across $R_L = 10$ to $250\\,\\Omega$.",
      verify: "Verify that $Z_L = 100\\,\\Omega$ gives $|\\Gamma| = 0.333$, $\\text{VSWR} = 2.0$, and Return Loss $= 9.54\\text{ dB}$."
    },
    quiz: {
      question: "A 50-ohm line feeds a purely resistive 150-ohm load. What is the resulting VSWR?",
      options: ["$1.5$", "$2.0$", "$3.0$", "$4.0$"],
      answer: 2,
      explanation: "$\\Gamma = (150-50)/(150+50) = 0.5$, so $\\text{VSWR} = (1+0.5)/(1-0.5) = 3.0$ (equivalently $R_L/Z_0 = 3$)."
    }
  },
  "rf-03": {
    lab: {
      toolId: "qucs",
      title: "Smith Chart L-Network Match at 915 MHz",
      task: "Open SimSmith or Qucs-S and match a load $Z_L = 25 - j35\\,\\Omega$ to $50\\,\\Omega$ at 915 MHz using a series inductor and shunt capacitor.",
      verify: "Confirm the impedance trajectory lands at the center of the Smith chart ($1 + j0$) with Return Loss > 25 dB at 915 MHz."
    },
    quiz: {
      question: "Rotating one full $360^\\circ$ revolution around the Smith chart corresponds to moving what electrical distance along a transmission line?",
      options: ["$0.25\\lambda$", "$0.5\\lambda$", "$1.0\\lambda$", "$2.0\\lambda$"],
      answer: 1,
      explanation: "Reflection coefficient phase varies as $e^{-j2\\beta l}$, so a full $2\\pi$ rotation equals $\\lambda/2$."
    }
  },
  "rf-04": {
    lab: {
      toolId: "qucs",
      title: "2-Port Attenuator Touchstone S-Parameter Sweep",
      task: "Build a 6 dB resistive Pi-pad attenuator ($Z_0 = 50\\,\\Omega$) in Qucs-S, run an S-parameter simulation from 100 MHz to 3 GHz, and export a `.s2p` file.",
      verify: "Check that $|S_{21}| \\approx -6\\text{ dB}$ and $|S_{11}| < -30\\text{ dB}$ across the band."
    },
    quiz: {
      question: "Why are S-parameters preferred over Z- or Y-parameters above 100 MHz?",
      options: ["Oscilloscopes cannot measure current", "Open/short terminations needed for Z/Y can cause active transistors to oscillate and suffer parasitics", "S-parameters ignore phase", "S-parameters are always purely real"],
      answer: 1,
      explanation: "Broadband RF shorts/opens are physically hard to realize and often destabilize amplifiers, whereas 50-ohm matched traveling waves are stable and easy to terminate."
    }
  },
  "rf-05": {
    lab: {
      toolId: "python",
      title: "Friis Cascaded Noise Figure & IIP3 Budget",
      task: "Implement Friis noise-figure and cascaded IIP3 equations in Python for an LNA ($G=18$ dB, $NF=1.2$ dB) followed by a mixer ($L=7$ dB, $NF=7$ dB) and IF amp.",
      verify: "Compare total NF when placing the 3 dB coax filter BEFORE vs. AFTER the LNA."
    },
    quiz: {
      question: "In a receiver chain, why does a 2 dB loss filter placed BEFORE the first LNA hurt system sensitivity far more than the same filter placed AFTER the LNA?",
      options: ["Loss before the LNA adds directly 1:1 to system Noise Figure (in dB)", "Filters only attenuate noise after amplification", "LNA gain cancels pre-LNA thermal noise", "Post-LNA filters increase IIP3"],
      answer: 0,
      explanation: "By Friis's formula, any loss ahead of the first gain stage directly increases total Noise Figure dB-for-dB."
    }
  },
  "rf-06": {
    lab: {
      toolId: "ltspice",
      title: "Gilbert-Cell / Diode-Ring Frequency Mixing",
      task: "Simulate an ideal multiplier or diode-ring mixer in LTspice with $f_{\\text{RF}} = 10.7\\text{ MHz}$ and $f_{\\text{LO}} = 10.0\\text{ MHz}$, then run an FFT on the IF port.",
      verify: "Observe both the difference ($0.7\\text{ MHz}$) and sum ($20.7\\text{ MHz}$) tones clearly in the spectrum."
    },
    quiz: {
      question: "A superheterodyne receiver tunes to $f_{\\text{RF}} = 100\\text{ MHz}$ using high-side LO injection at $f_{\\text{LO}} = 110.7\\text{ MHz}$ ($f_{\\text{IF}} = 10.7\\text{ MHz}$). What is the image frequency?",
      options: ["$89.3$ MHz", "$100.0$ MHz", "$121.4$ MHz", "$132.1$ MHz"],
      answer: 2,
      explanation: "Image frequency $f_{\\text{img}} = f_{\\text{RF}} + 2 f_{\\text{IF}} = 100 + 2(10.7) = 121.4\\text{ MHz}$."
    }
  },
  "rf-07": {
    lab: {
      toolId: "python",
      title: "Friis Link Budget & Fresnel Zone Clearance",
      task: "Write a Python link-budget calculator for a 2.4 GHz LoRa/Wi-Fi link (20 dBm Tx, 2 dBi antennas, 5 km range) computing FSPL, received power, and 1st Fresnel radius at midpoint.",
      verify: "Confirm FSPL at 5 km / 2.4 GHz equals ~114 dB and check fade margin against -100 dBm sensitivity."
    },
    quiz: {
      question: "In free space, if you double both the link distance $d$ and the carrier frequency $f$, by how many dB does Free-Space Path Loss (FSPL) increase?",
      options: ["$6$ dB", "$9$ dB", "$12$ dB", "$20$ dB"],
      answer: 2,
      explanation: "$\\text{FSPL} \\propto (4\\pi d f / c)^2$: doubling $d$ adds 6 dB and doubling $f$ adds 6 dB, totaling $+12$ dB."
    }
  },
  "rf-08": {
    lab: {
      toolId: "python",
      title: "De-Embedding & Port-Extension Phase Shift",
      task: "Load or synthesize a Touchstone `.s1p` file in Python and mathematically apply a 15 mm electrical length port extension ($e^{+j2\\beta l}$) to shift the reference plane.",
      verify: "Observe an open-stub phase trace rotate cleanly to the open-circuit point $(+1, 0)$ on the Smith chart."
    },
    quiz: {
      question: "What happens on a spectrum analyzer if you narrow the Resolution Bandwidth (RBW) by a factor of 10?",
      options: ["Displayed noise floor drops by 10 dB and sweep time slows down", "Noise floor rises by 10 dB", "Input 1 dB compression improves by 10 dB", "Carrier frequency shifts"],
      answer: 0,
      explanation: "Thermal noise power is proportional to bandwidth ($kTB$), so reducing RBW 10x drops the displayed noise floor by 10 dB while requiring slower sweeps."
    }
  },
  "rf-09": {
    lab: {
      toolId: "qucs",
      title: "5th-Order Chebyshev Low-Pass Filter Design",
      task: "Use LC prototype $g$-values in Qucs-S/LTspice to build a 50-ohm, 5th-order 0.1 dB ripple Chebyshev low-pass filter with $f_c = 100\\text{ MHz}$.",
      verify: "Verify passband ripple stays within 0.1 dB and stopband attenuation exceeds 30 dB by 200 MHz."
    },
    quiz: {
      question: "At a quarter wavelength ($\\lambda/4$) away from a short-circuited lossless stub, what input impedance does the line present?",
      options: ["Zero ohms (short circuit)", "Infinite impedance (open circuit)", "$50\\,\\Omega$", "Purely inductive $j50\\,\\Omega$"],
      answer: 1,
      explanation: "$Z_{\\text{in}} = jZ_0\\tan(\\beta l)$: at $l = \\lambda/4$, $\\beta l = \\pi/2$ and $\\tan(\\pi/2) \\to \\infty$, inverting a short into an open circuit."
    }
  },
  "rf-10": {
    lab: {
      toolId: "python",
      title: "Radar Range Equation & Phased-Array Beam Steering",
      task: "Plot the array factor $AF(\\theta)$ of an 8-element $\\lambda/2$-spaced uniform linear array in Python and vary progressive phase shift $\\Delta\\phi$ to steer the main lobe to $+30^\\circ$.",
      verify: "Confirm grating lobes appear if spacing exceeds $\\lambda$ and main-lobe peak aligns with $\\theta_0 = 30^\\circ$."
    },
    quiz: {
      question: "According to the radar range equation, to double the maximum detection range $R_{\\max}$ of a monostatic radar (all else equal), by what factor must transmit power $P_t$ increase?",
      options: ["$2\\times$", "$4\\times$", "$8\\times$", "$16\\times$"],
      answer: 3,
      explanation: "Because radar waves experience two-way $1/R^2$ spreading ($1/R^4$ total), doubling $R_{\\max}$ requires $2^4 = 16\\times$ transmit power."
    }
  },
  "emb-01": {
    lab: {
      toolId: "wokwi",
      title: "Register-Level Bit Manipulation Without HAL",
      task: "Open Wokwi (Arduino/AVR or ESP32) and toggle an LED using direct port/bitmask registers (`PORTB |= (1 << 5)`, `PORTB &= ~(1 << 5)`) alongside a `volatile` software flag.",
      verify: "Confirm only the target bit changes while neighboring pin bits remain untouched."
    },
    quiz: {
      question: "Why must memory-mapped hardware peripheral registers in C always be declared `volatile`?",
      options: ["To place them in Flash rather than RAM", "To prevent the compiler from caching or optimizing away reads/writes whose values change outside normal C flow", "To double CPU clock speed", "To enable floating-point hardware"],
      answer: 1,
      explanation: "Hardware flags change asynchronously from peripherals or interrupts; `volatile` forces the compiler to emit an actual load/store instruction on every access."
    }
  },
  "emb-02": {
    lab: {
      toolId: "wokwi",
      title: "Hardware Timer PWM Dimmer & Servo Control",
      task: "Configure a hardware timer PWM channel in Wokwi at 50 Hz (20 ms period) and vary pulse width between 1.0 ms and 2.0 ms to sweep a servo motor.",
      verify: "Inspect the pulse width in Wokwi's built-in logic analyzer or serial monitor to confirm exact 5%–10% duty cycle."
    },
    quiz: {
      question: "A 72 MHz timer has prescaler `PSC = 71` and auto-reload `ARR = 999`. What is the resulting PWM update frequency?",
      options: ["$100$ Hz", "$1$ kHz", "$10$ kHz", "$72$ kHz"],
      answer: 1,
      explanation: "$f_{\\text{PWM}} = \\frac{72\\text{ MHz}}{(71+1)(999+1)} = \\frac{72\\times 10^6}{72 \\times 1000} = 1000\\text{ Hz}$."
    }
  },
  "emb-03": {
    lab: {
      toolId: "stm32cube",
      title: "DMA Circular ADC + Minimal ISR Flag",
      task: "Set up a timer-triggered ADC sampling into a circular DMA buffer in STM32CubeIDE (or Wokwi ESP32 interrupt sketch) so the ISR only sets a `buffer_ready` flag.",
      verify: "Verify CPU utilization stays low and zero samples are dropped even when printing summaries in `main()`."
    },
    quiz: {
      question: "What is the primary architectural advantage of using DMA instead of per-byte interrupts for high-rate ADC or SPI transfers?",
      options: ["DMA increases ADC bit resolution", "DMA moves data directly between peripheral and RAM without waking the CPU on every sample", "DMA eliminates the need for clock trees", "DMA encrypts bus traffic"],
      answer: 1,
      explanation: "DMA offloads repetitive bus transfers from the CPU core, slashing interrupt overhead and jitter."
    }
  },
  "emb-04": {
    lab: {
      toolId: "wokwi",
      title: "I2C Sensor Read + Logic Analyzer Decode",
      task: "Wire an MPU-6050 or BME280 sensor via I2C (with 4.7k pull-ups) in Wokwi, read its `WHO_AM_I` register, and capture the START/ADDR/ACK/STOP frame in Wokwi's PulseView/VCD analyzer.",
      verify: "Confirm the decoded 7-bit I2C address and ACK bit on the 9th clock pulse."
    },
    quiz: {
      question: "Why does an I2C bus require external pull-up resistors on SDA and SCL while standard SPI does not?",
      options: ["I2C runs faster than SPI", "I2C drivers are open-drain/open-collector and can only pull lines LOW", "SPI has no clock line", "I2C uses differential signaling"],
      answer: 1,
      explanation: "Open-drain devices avoid bus contention by pulling LOW only; pull-up resistors are required to return the lines HIGH."
    }
  },
  "emb-05": {
    lab: {
      toolId: "wokwi",
      title: "NTC Thermistor ADC Oversampling & Calibration",
      task: "Connect a potentiometer/thermistor divider to an ADC input in Wokwi, average 16 samples in firmware (for +2 bits effective resolution), and convert counts to millivolts using integer fixed-point math.",
      verify: "Compare single-shot noisy readings against the 16x oversampled output."
    },
    quiz: {
      question: "An ideal 12-bit ADC uses a 3.30 V reference. Approximately what voltage step corresponds to 1 LSB?",
      options: ["$0.08$ mV", "$0.806$ mV", "$3.30$ mV", "$12.9$ mV"],
      answer: 1,
      explanation: "$\\text{LSB} = V_{\\text{ref}} / 2^{12} = 3.30 / 4096 \\approx 0.806\\text{ mV}$."
    }
  },
  "emb-06": {
    lab: {
      toolId: "wokwi",
      title: "FreeRTOS Producer-Consumer Queue",
      task: "Run an ESP32 FreeRTOS sketch in Wokwi with a high-priority Producer task pushing structs into `xQueueSend()` every 100 ms and a Consumer task printing via `xQueueReceive()`.",
      verify: "Confirm zero race conditions and inspect stack high-water mark using `uxTaskGetStackHighWaterMark()`."
    },
    quiz: {
      question: "In an RTOS, how does a Mutex differ from a Binary Semaphore regarding shared resource locking?",
      options: ["A Mutex is slower and cannot block", "A Mutex has ownership and supports priority inheritance to prevent priority inversion", "A Binary Semaphore holds 8-bit integers", "Mutexes can be given inside ISRs freely"],
      answer: 1,
      explanation: "Mutexes enforce task ownership and temporarily boost a low-priority holder's priority if a high-priority task waits on it."
    }
  },
  "emb-07": {
    lab: {
      toolId: "python",
      title: "Inspecting Linker `.map` & `arm-none-eabi-size` Layout",
      task: "Parse or create a minimal GNU `ld` linker script defining `FLASH` (`rx`) and `RAM` (`rwx`) plus `.text`, `.data` (LMA in Flash, VMA in RAM), and `.bss` sections.",
      verify: "Trace why `.data` occupies space in BOTH Flash and RAM while `.bss` only consumes RAM."
    },
    quiz: {
      question: "During microcontroller startup before `main()`, what must the reset handler (`Reset_Handler`) copy from Flash into SRAM?",
      options: ["`.text` instructions", "`.data` initialized global/static variables", "`.rodata` constants", "`.bss` stack frames"],
      answer: 1,
      explanation: "Initial values for mutable `.data` globals live in non-volatile Flash and must be copied into SRAM at boot, while `.bss` is zero-initialized."
    }
  },
  "emb-08": {
    lab: {
      toolId: "wokwi",
      title: "GPIO Profiling & Deep-Sleep Current Estimation",
      task: "Toggle a debug GPIO pin HIGH on entry to your compute loop and LOW on exit in Wokwi, then capture execution duration on the virtual logic analyzer.",
      verify: "Verify exact cycle/microsecond budget and calculate duty-cycle average sleep current."
    },
    quiz: {
      question: "A battery node draws 12 mA for 50 ms every 10 seconds and $4\\,\\mu\\text{A}$ during deep sleep. What is its approximate average current?",
      options: ["$64\\,\\mu\\text{A}$", "$124\\,\\mu\\text{A}$", "$600\\,\\mu\\text{A}$", "$1.2\\text{ mA}$"],
      answer: 0,
      explanation: "$I_{\\text{avg}} = (12\\text{ mA} \\times 0.05 + 0.004\\text{ mA} \\times 9.95)/10 \\approx 0.064\\text{ mA} = 64\\,\\mu\\text{A}$."
    }
  },
  "emb-09": {
    lab: {
      toolId: "git",
      title: "Authoring a Device Tree Overlay (`.dts`)",
      task: "Write a clean `.dts` device-tree overlay snippet enabling `&i2c1` at `clock-frequency = <400000>` with a child BME280 node at `reg = <0x76>`.",
      verify: "Check `compatible`, `reg`, and `status = \"okay\"` syntax against Linux DT bindings."
    },
    quiz: {
      question: "What problem does a Linux Device Tree (`.dtb`) solve on ARM embedded SoCs?",
      options: ["It replaces the C compiler", "It describes non-discoverable hardware topology to the kernel without hardcoding board layouts in kernel C files", "It accelerates Ethernet DMA", "It encrypts root filesystems"],
      answer: 1,
      explanation: "Unlike PCIe/USB, on-chip I2C/SPI/GPIO peripherals cannot self-enumerate; the Device Tree passes board wiring to one generic kernel binary."
    }
  },
  "emb-10": {
    lab: {
      toolId: "wokwi",
      title: "Independent Watchdog Recovery Test",
      task: "Enable a watchdog timer (e.g., `esp_task_wdt` or AVR `wdt_enable(WDTO_2S)`) in Wokwi, feed it normally for 5 seconds, then trigger a simulated infinite loop via button press.",
      verify: "Confirm the MCU automatically resets cleanly within the watchdog timeout window."
    },
    quiz: {
      question: "Why should a watchdog timer NEVER be petted (reset) inside a periodic timer interrupt?",
      options: ["Timer ISRs run too slowly", "If the main application superloop deadlocks, the timer ISR can keep firing and falsely mask the hang", "Watchdogs ignore writes from ISRs", "It doubles Flash wear"],
      answer: 1,
      explanation: "If the main thread freezes while interrupts remain active, petting the watchdog inside an ISR defeats the purpose of detecting a software lockup."
    }
  },
  "rob-01": {
    lab: {
      toolId: "python",
      title: "DC Motor Step Response in Python-Control / SciPy",
      task: "Define a 2nd-order DC motor transfer function $G(s) = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}$ in Python (`scipy.signal.TransferFunction`) and plot step responses for $\\zeta = 0.2, 0.707, 1.5$.",
      verify: "Observe underdamped ringing at $\\zeta = 0.2$ and verify critically damped/optimal overshoot (~4.3%) at $\\zeta = 0.707$."
    },
    quiz: {
      question: "A linear system has poles at $s = -3 \\pm j4$. What are its damping ratio $\\zeta$ and natural frequency $\\omega_n$?",
      options: ["$\\omega_n = 5,\\; \\zeta = 0.6$", "$\\omega_n = 4,\\; \\zeta = 0.75$", "$\\omega_n = 7,\\; \\zeta = 0.43$", "$\\omega_n = 5,\\; \\zeta = 0.8$"],
      answer: 0,
      explanation: "$\\omega_n = \\sqrt{3^2 + 4^2} = 5$ rad/s, and $\\zeta = \\sigma / \\omega_n = 3/5 = 0.6$."
    }
  },
  "rob-02": {
    lab: {
      toolId: "octave",
      title: "Bode Gain & Phase Margin Verification",
      task: "Run `bode(G)` and `margin(G)` in GNU Octave or Python `scipy.signal.bode` on $G(s) = \\frac{10}{s(s+1)(s+5)}$.",
      verify: "Record exact Gain Margin (dB) and Phase Margin (deg) and check closed-loop stability after adding a pure 50 ms delay."
    },
    quiz: {
      question: "In frequency-domain control design, what does a positive Phase Margin of $50^\\circ$ indicate?",
      options: ["The system is unstable", "The open-loop phase can lag an extra $50^\\circ$ at the 0 dB crossover before hitting $-180^\\circ$ instability", "Steady-state error is 50%", "DC gain is 50 dB"],
      answer: 1,
      explanation: "Phase margin measures distance from the critical $-180^\\circ$ phase point at unity gain ($|G(j\\omega)| = 1$)."
    }
  },
  "rob-03": {
    lab: {
      toolId: "python",
      title: "PID Anti-Windup & Derivative-on-Measurement",
      task: "Simulate a saturating actuator ($|u| \\le 12$ V) in Python with naive PID vs. PID with integrator clamping + derivative on measurement.",
      verify: "Compare step-response recovery: naive PID exhibits huge integrator-windup overshoot while clamped PID settles smoothly."
    },
    quiz: {
      question: "Why do practical PID loops apply the derivative term to $-dy/dt$ (measurement) rather than $de/dt$ (error)?",
      options: ["To eliminate steady-state error", "To prevent a massive 'derivative kick' spike when the setpoint changes in a step", "To reduce sensor noise completely", "To remove the need for $K_i$"],
      answer: 1,
      explanation: "A sudden step in setpoint $r(t)$ has an infinite derivative; differentiating only the smoother plant output $y(t)$ avoids saturating the actuator."
    }
  },
  "rob-04": {
    lab: {
      toolId: "python",
      title: "Inverted Pendulum LQR Controller",
      task: "Build the linearized cart-pole $(A, B)$ matrices in Python, check `ctrb(A,B)` rank, and solve the continuous algebraic Riccati equation (`scipy.linalg.solve_continuous_are`) for optimal gain $K$.",
      verify: "Verify all closed-loop eigenvalues of $(A - BK)$ have negative real parts and stabilize an initial $10^\\circ$ tilt."
    },
    quiz: {
      question: "In LQR design ($J = \\int (x^T Q x + u^T R u)\\,dt$), what happens if you heavily increase the control penalty matrix $R$ relative to $Q$?",
      options: ["The robot moves faster using larger actuator torques", "The controller becomes gentler and slower, conserving actuator effort", "The system becomes unobservable", "State estimation turns off"],
      answer: 1,
      explanation: "Increasing $R$ penalizes actuator energy $u^T R u$ more heavily, yielding smaller gains $K$ and slower, smoother responses."
    }
  },
  "rob-05": {
    lab: {
      toolId: "python",
      title: "2-DOF Forward Kinematics & Singularity Heatmap",
      task: "Write a Python script computing $(x, y)$ end-effector coordinates and $\\det(J) = L_1 L_2 \\sin(\\theta_2)$ for a 2-link arm across $\\theta_1, \\theta_2$.",
      verify: "Confirm $\\det(J) = 0$ at full extension ($\\theta_2 = 0$) and folded back ($\\theta_2 = \\pi$), where radial velocity becomes impossible."
    },
    quiz: {
      question: "At a kinematic singularity where the robot Jacobian $J(\\mathbf{q})$ loses full rank, what physical problem occurs?",
      options: ["Forward kinematics becomes non-unique", "Infinite joint velocities $\\dot{\\mathbf{q}} = J^{-1}\\dot{\\mathbf{x}}$ are demanded for certain Cartesian end-effector velocities", "Motor winding resistance doubles", "Gravity vanishes"],
      answer: 1,
      explanation: "Near a singular configuration, $\\det(J) \\to 0$ causes inverse-Jacobian joint velocity commands to blow up along lost degrees of freedom."
    }
  },
  "rob-06": {
    lab: {
      toolId: "python",
      title: "1D Kalman Filter Position-Velocity Tracker",
      task: "Simulate a moving robot with noisy GPS position measurements ($\\sigma = 2$ m) and constant-velocity process noise in Python, running Predict + Update steps.",
      verify: "Plot raw noisy measurements, true path, and Kalman estimate showing uncertainty $P_k$ shrinking over time."
    },
    quiz: {
      question: "In a Kalman filter Update step, if measurement noise covariance $R$ is made much larger than predicted state covariance $P$, how does the Kalman gain $K$ behave?",
      options: ["$K \\to 1$ (trusts the measurement completely)", "$K \\to 0$ (trusts the motion model prediction more than the noisy sensor)", "$K$ becomes negative", "$P$ becomes infinite"],
      answer: 1,
      explanation: "$K = P H^T (H P H^T + R)^{-1}$: when sensor noise $R$ is huge, $K$ shrinks toward 0 so the filter relies on its prediction."
    }
  },
  "rob-07": {
    lab: {
      toolId: "python",
      title: "Clarke & Park Transforms for Field-Oriented Control",
      task: "Implement 3-phase balanced sinusoidal currents $(i_a, i_b, i_c)$ in Python, apply Clarke ($\\alpha\\beta$) and Park ($dq$) transforms synchronized to rotor angle $\\theta_e$, and plot $I_d, I_q$.",
      verify: "Confirm AC 3-phase sinusoids transform into clean DC constants $I_d$ and $I_q$."
    },
    quiz: {
      question: "In Field-Oriented Control (FOC) of a surface permanent-magnet BLDC/PMSM motor, which current component generates electromagnetic torque?",
      options: ["Direct-axis current $I_d$", "Quadrature-axis current $I_q$", "Zero-sequence current $I_0$", "DC-link ripple current"],
      answer: 1,
      explanation: "$I_q$ is oriented $90^\\circ$ ahead of the rotor flux vector, maximizing Lorentz torque per amp (with $I_d = 0$ below base speed)."
    }
  },
  "rob-08": {
    lab: {
      toolId: "ros2",
      title: "URDF Mobile Base + TF2 Frame Tree",
      task: "Author a minimal URDF XML defining `base_link`, `left_wheel`, `right_wheel`, and `lidar_link` connected by continuous and fixed joints, and view the TF tree (`view_frames` or `tf2_echo`).",
      verify: "Confirm zero disconnected links and verify the static transform from `base_link` to `lidar_link`."
    },
    quiz: {
      question: "In ROS 2, when should you choose a Service/Action over a Topic?",
      options: ["For continuous 100 Hz IMU streaming", "For discrete request/reply commands or long-running goal tasks with progress feedback and cancellation", "For publishing camera frames", "For static parameters only"],
      answer: 1,
      explanation: "Topics suit continuous many-to-many data streams; Services handle quick request/response and Actions manage cancelable long-running goals."
    }
  },
  "rob-09": {
    lab: {
      toolId: "python",
      title: "Minimum-Jerk Cubic & Quintic Joint Trajectory",
      task: "Generate a 2-second rest-to-rest quintic polynomial trajectory $q(t)$ from $0$ to $90^\\circ$ in Python and plot position, velocity, and acceleration.",
      verify: "Confirm velocity and acceleration both start and end smoothly at zero without discontinuous torque jerks."
    },
    quiz: {
      question: "What is the minimum polynomial degree required for a smooth joint trajectory that specifies initial and final position, velocity, AND acceleration?",
      options: ["Degree 2 (Quadratic)", "Degree 3 (Cubic)", "Degree 4 (Quartic)", "Degree 5 (Quintic)"],
      answer: 3,
      explanation: "Six boundary conditions ($q, \\dot{q}, \\ddot{q}$ at $t_0$ and $t_f$) require 6 polynomial coefficients, i.e. a 5th-degree (quintic) polynomial."
    }
  },
  "rob-10": {
    lab: {
      toolId: "python",
      title: "Pinhole Camera Projection & Triangulation",
      task: "Create a $3\\times 3$ intrinsic matrix $K$ in NumPy, project a 3D cube into 2D pixel coordinates, add 1 px Gaussian noise, and verify reprojection error.",
      verify: "Confirm points behind the camera ($Z \\le 0$) are culled and focal length scales pixel spread linearly."
    },
    quiz: {
      question: "In a stereo camera rig with baseline $B$ and focal length $f$ (pixels), how does depth $Z$ relate to horizontal pixel disparity $d = u_L - u_R$?",
      options: ["$Z = d / (fB)$", "$Z = fB / d$", "$Z = f / (Bd)$", "$Z = B d^2 / f$"],
      answer: 1,
      explanation: "By similar triangles, $Z = fB / d$, meaning depth uncertainty grows quadratically at far range as disparity $d$ becomes tiny."
    }
  }
};
