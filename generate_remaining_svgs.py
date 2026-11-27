from pathlib import Path

IDIR = Path("assets/images")
IDIR.mkdir(parents=True, exist_ok=True)

# 1. diag_neuromorphic_neuron_002.svg
Path(IDIR / "diag_neuromorphic_neuron_002.svg").write_text("""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" width="1200" height="650">
  <rect width="1200" height="650" fill="#0d1117" rx="16"/>
  <text x="600" y="55" font-family="system-ui, sans-serif" font-size="26" font-weight="bold" fill="#58a6ff" text-anchor="middle">Leaky Integrate-and-Fire (LIF) Neuromorphic Neuron Model</text>
  
  <g transform="translate(80, 120)">
    <rect width="280" height="440" rx="12" fill="#161b22" stroke="#30363d" stroke-width="2"/>
    <text x="140" y="45" font-family="sans-serif" font-size="18" font-weight="bold" fill="#79c0ff" text-anchor="middle">Synaptic Inputs (w_i)</text>
    <circle cx="60" cy="110" r="16" fill="#238636"/>
    <text x="60" y="116" font-family="monospace" font-size="14" fill="#ffffff" text-anchor="middle">x₁</text>
    <line x1="80" y1="110" x2="240" y2="110" stroke="#3fb950" stroke-width="3"/>
    <text x="160" y="100" font-family="sans-serif" font-size="12" fill="#8b949e">w₁ (Excitatory)</text>

    <circle cx="60" cy="200" r="16" fill="#238636"/>
    <text x="60" y="206" font-family="monospace" font-size="14" fill="#ffffff" text-anchor="middle">x₂</text>
    <line x1="80" y1="200" x2="240" y2="200" stroke="#3fb950" stroke-width="3"/>
    <text x="160" y="190" font-family="sans-serif" font-size="12" fill="#8b949e">w₂ (Excitatory)</text>

    <circle cx="60" cy="290" r="16" fill="#da3633"/>
    <text x="60" y="296" font-family="monospace" font-size="14" fill="#ffffff" text-anchor="middle">x₃</text>
    <line x1="80" y1="290" x2="240" y2="290" stroke="#f85149" stroke-width="3"/>
    <text x="160" y="280" font-family="sans-serif" font-size="12" fill="#8b949e">w₃ (Inhibitory)</text>
    
    <text x="140" y="390" font-family="sans-serif" font-size="13" fill="#8b949e" text-anchor="middle">Spike Arrival (Sparse Events)</text>
  </g>

  <g transform="translate(400, 120)">
    <rect width="400" height="440" rx="12" fill="#161b22" stroke="#58a6ff" stroke-width="2"/>
    <text x="200" y="45" font-family="sans-serif" font-size="18" font-weight="bold" fill="#58a6ff" text-anchor="middle">Soma: Membrane Integration</text>
    
    <rect x="30" y="80" width="340" height="220" rx="8" fill="#0d1117" stroke="#30363d"/>
    <line x1="40" y1="250" x2="350" y2="250" stroke="#30363d" stroke-width="1"/>
    <line x1="40" y1="140" x2="350" y2="140" stroke="#f85149" stroke-width="2" stroke-dasharray="6,4"/>
    <text x="340" y="130" font-family="sans-serif" font-size="11" fill="#ff7b72" text-anchor="end">V_threshold</text>
    
    <path d="M 50 250 Q 80 230 110 200 Q 130 220 150 180 Q 180 150 210 140 L 210 90 L 215 270 Q 250 260 300 250" fill="none" stroke="#7ee787" stroke-width="3"/>
    <text x="200" y="330" font-family="monospace" font-size="13" fill="#f0883e" text-anchor="middle">τ (dV/dt) = -(V - V_rest) + I(t)</text>
    <text x="200" y="365" font-family="sans-serif" font-size="12" fill="#8b949e" text-anchor="middle">Continuous Leak &amp; Event Integration</text>
    <text x="200" y="400" font-family="sans-serif" font-size="12" fill="#8b949e" text-anchor="middle">Refractory Period Reset</text>
  </g>

  <g transform="translate(840, 120)">
    <rect width="280" height="440" rx="12" fill="#161b22" stroke="#30363d" stroke-width="2"/>
    <text x="140" y="45" font-family="sans-serif" font-size="18" font-weight="bold" fill="#7ee787" text-anchor="middle">Axon Output Spike</text>
    
    <rect x="30" y="90" width="220" height="160" rx="8" fill="#0d1117" stroke="#238636"/>
    <path d="M 40 200 L 90 200 L 95 120 L 100 200 L 150 200 L 155 120 L 160 200 L 230 200" fill="none" stroke="#3fb950" stroke-width="3"/>
    
    <text x="140" y="290" font-family="sans-serif" font-size="15" fill="#7ee787" font-weight="bold" text-anchor="middle">Digital 1-bit Event</text>
    <text x="140" y="325" font-family="sans-serif" font-size="12" fill="#8b949e" text-anchor="middle">AER (Address Event Rep.)</text>
    <text x="140" y="360" font-family="sans-serif" font-size="12" fill="#8b949e" text-anchor="middle">No computation if no spike</text>
    <text x="140" y="395" font-family="sans-serif" font-size="12" fill="#f0883e" text-anchor="middle">Zero Idle Static Power</text>
  </g>
</svg>""", encoding="utf-8")

# 2. diag_binary_vs_graded_003.svg
Path(IDIR / "diag_binary_vs_graded_003.svg").write_text("""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" width="1200" height="600">
  <rect width="1200" height="600" fill="#0d1117" rx="16"/>
  <text x="600" y="55" font-family="system-ui, sans-serif" font-size="26" font-weight="bold" fill="#58a6ff" text-anchor="middle">Digital Binary (Clocked) vs Neuromorphic Graded Spike Signaling</text>
  
  <g transform="translate(80, 110)">
    <rect width="490" height="440" rx="12" fill="#161b22" stroke="#ff7b72" stroke-width="2"/>
    <text x="245" y="45" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ff7b72" text-anchor="middle">Standard Von Neumann: Synchronous Digital</text>
    
    <rect x="30" y="70" width="430" height="160" rx="8" fill="#0d1117" stroke="#30363d"/>
    <path d="M 40 180 L 80 180 L 80 100 L 140 100 L 140 180 L 200 180 L 200 100 L 260 100 L 260 180 L 320 180 L 320 100 L 380 100 L 380 180 L 450 180" fill="none" stroke="#ff7b72" stroke-width="3"/>
    <text x="245" y="150" font-family="monospace" font-size="14" fill="#8b949e" text-anchor="middle">3.5 GHz Continuous Clock Pulse</text>

    <text x="50" y="270" font-family="sans-serif" font-size="14" fill="#c9d1d9">• High Switching Activity: Power consumed every tick</text>
    <text x="50" y="310" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Fixed Precision: 32-bit / 64-bit IEEE Floats</text>
    <text x="50" y="350" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Memory Wall: Millions of bus transfers per instruction</text>
    <text x="50" y="390" font-family="sans-serif" font-size="14" fill="#f85149" font-weight="bold">• High Thermal Dissipation (&gt; 300W)</text>
  </g>

  <g transform="translate(630, 110)">
    <rect width="490" height="440" rx="12" fill="#161b22" stroke="#3fb950" stroke-width="2"/>
    <text x="245" y="45" font-family="sans-serif" font-size="20" font-weight="bold" fill="#7ee787" text-anchor="middle">Neuromorphic: Event-Driven Sparse Spikes</text>
    
    <rect x="30" y="70" width="430" height="160" rx="8" fill="#0d1117" stroke="#30363d"/>
    <path d="M 40 180 L 150 180 L 155 90 L 160 180 L 320 180 L 325 100 L 330 180 L 450 180" fill="none" stroke="#3fb950" stroke-width="3"/>
    <text x="245" y="150" font-family="sans-serif" font-size="13" fill="#7ee787" text-anchor="middle">Asynchronous Spikes Only on Information Change</text>

    <text x="50" y="270" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Event Sparsity: &gt;95% of the network is silent</text>
    <text x="50" y="310" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Temporal Coding: Information in spike timing / latency</text>
    <text x="50" y="350" font-family="sans-serif" font-size="14" fill="#c9d1d9">• In-Memory Compute: Synaptic weights co-located</text>
    <text x="50" y="390" font-family="sans-serif" font-size="14" fill="#7ee787" font-weight="bold">• Ultra-Low Energy: Picojoules (pJ) per Synaptic Op</text>
  </g>
</svg>""", encoding="utf-8")

# 3. diag_materials_004.svg
Path(IDIR / "diag_materials_004.svg").write_text("""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" width="1200" height="600">
  <rect width="1200" height="600" fill="#0d1117" rx="16"/>
  <text x="600" y="55" font-family="system-ui, sans-serif" font-size="26" font-weight="bold" fill="#58a6ff" text-anchor="middle">Novel Nanomaterials: SiGe Heterostructures &amp; TaOx Memristors</text>
  
  <g transform="translate(80, 110)">
    <rect width="490" height="440" rx="12" fill="#161b22" stroke="#58a6ff" stroke-width="2"/>
    <text x="245" y="45" font-family="sans-serif" font-size="20" font-weight="bold" fill="#79c0ff" text-anchor="middle">Silicon-Germanium (SiGe) Superlattice</text>
    
    <rect x="45" y="90" width="400" height="50" rx="6" fill="#1f6feb"/>
    <text x="245" y="122" font-family="sans-serif" font-size="16" fill="#ffffff" font-weight="bold" text-anchor="middle">Silicon (Si) Capping Layer</text>

    <rect x="45" y="150" width="400" height="50" rx="6" fill="#8957e5"/>
    <text x="245" y="182" font-family="sans-serif" font-size="16" fill="#ffffff" font-weight="bold" text-anchor="middle">Si_0.7 Ge_0.3 Graded Quantum Well</text>

    <rect x="45" y="210" width="400" height="50" rx="6" fill="#1f6feb"/>
    <text x="245" y="242" font-family="sans-serif" font-size="16" fill="#ffffff" font-weight="bold" text-anchor="middle">Silicon (Si) Buffer / Substrate</text>

    <text x="50" y="310" font-family="sans-serif" font-size="14" fill="#c9d1d9">• High Electron Mobility: Carrier velocity boost &gt; 2.5×</text>
    <text x="50" y="350" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Terahertz Switching Speed for Neuromorphic Synapses</text>
    <text x="50" y="390" font-family="sans-serif" font-size="14" fill="#58a6ff" font-weight="bold">• Monolithic Integration with Standard CMOS Foundries</text>
  </g>

  <g transform="translate(630, 110)">
    <rect width="490" height="440" rx="12" fill="#161b22" stroke="#f0883e" stroke-width="2"/>
    <text x="245" y="45" font-family="sans-serif" font-size="20" font-weight="bold" fill="#f0883e" text-anchor="middle">Tantalum Oxide (TaO_x) Memristor</text>
    
    <rect x="65" y="90" width="360" height="35" rx="4" fill="#30363d" stroke="#d2a8ff"/>
    <text x="245" y="114" font-family="sans-serif" font-size="14" fill="#d2a8ff" text-anchor="middle">Top Electrode (Pt / TiN)</text>

    <rect x="65" y="135" width="360" height="60" rx="4" fill="#d29922"/>
    <text x="245" y="172" font-family="sans-serif" font-size="15" fill="#0d1117" font-weight="bold" text-anchor="middle">Ta₂O₅ (Insulating / Switching Matrix)</text>

    <rect x="65" y="205" width="360" height="45" rx="4" fill="#9e6a03"/>
    <text x="245" y="234" font-family="sans-serif" font-size="14" fill="#ffffff" text-anchor="middle">TaO_{2-x} (Oxygen Vacancy Reservoir)</text>

    <rect x="65" y="260" width="360" height="35" rx="4" fill="#30363d" stroke="#d2a8ff"/>
    <text x="245" y="284" font-family="sans-serif" font-size="14" fill="#d2a8ff" text-anchor="middle">Bottom Electrode (Ta / Pt)</text>

    <text x="50" y="340" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Non-Volatile Analog Synaptic Weight Storage</text>
    <text x="50" y="380" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Conductance modulated by pulsed voltage (STDP)</text>
    <text x="50" y="420" font-family="sans-serif" font-size="14" fill="#f0883e" font-weight="bold">• Crossbar Vector-Matrix Multiplier in 1 Clock Cycle</text>
  </g>
</svg>""", encoding="utf-8")

# 4. diag_spinnaker_005.svg
Path(IDIR / "diag_spinnaker_005.svg").write_text("""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" width="1200" height="650">
  <rect width="1200" height="650" fill="#0d1117" rx="16"/>
  <text x="600" y="55" font-family="system-ui, sans-serif" font-size="26" font-weight="bold" fill="#58a6ff" text-anchor="middle">SpiNNaker (Spiking Neural Network Architecture) Supercomputer</text>
  
  <g transform="translate(60, 110)">
    <rect width="520" height="480" rx="12" fill="#161b22" stroke="#58a6ff" stroke-width="2"/>
    <text x="260" y="40" font-family="sans-serif" font-size="18" font-weight="bold" fill="#58a6ff" text-anchor="middle">SpiNNaker Processing Node (Chip-Level)</text>
    
    <g transform="translate(30, 70)">
      <rect width="130" height="60" rx="6" fill="#21262d" stroke="#30363d"/>
      <text x="65" y="35" font-family="sans-serif" font-size="12" fill="#c9d1d9" text-anchor="middle">ARM968 Core 0</text>

      <rect x="165" width="130" height="60" rx="6" fill="#21262d" stroke="#30363d"/>
      <text x="230" y="35" font-family="sans-serif" font-size="12" fill="#c9d1d9" text-anchor="middle">ARM968 Core 1</text>

      <rect x="330" width="130" height="60" rx="6" fill="#21262d" stroke="#30363d"/>
      <text x="395" y="35" font-family="sans-serif" font-size="12" fill="#c9d1d9" text-anchor="middle">ARM968 ... 17</text>
    </g>

    <rect x="60" y="170" width="400" height="100" rx="10" fill="#15263a" stroke="#1f6feb" stroke-width="2"/>
    <text x="260" y="215" font-family="sans-serif" font-size="18" font-weight="bold" fill="#79c0ff" text-anchor="middle">Custom Spike Packet Multicast Router</text>
    <text x="260" y="245" font-family="sans-serif" font-size="13" fill="#8b949e" text-anchor="middle">Hardware routing of 1-billion spike packets / sec</text>

    <rect x="60" y="300" width="400" height="70" rx="8" fill="#21262d" stroke="#30363d"/>
    <text x="260" y="335" font-family="sans-serif" font-size="15" fill="#f0883e" text-anchor="middle" font-weight="bold">128 MB Shared SDRAM (Synaptic Storage)</text>
    <text x="260" y="358" font-family="sans-serif" font-size="12" fill="#8b949e" text-anchor="middle">Co-packaged wire-bonded die</text>

    <text x="260" y="420" font-family="sans-serif" font-size="13" fill="#7ee787" text-anchor="middle">18 ARM Cores per Chip · 1W Peak Power</text>
  </g>

  <g transform="translate(620, 110)">
    <rect width="520" height="480" rx="12" fill="#161b22" stroke="#3fb950" stroke-width="2"/>
    <text x="260" y="40" font-family="sans-serif" font-size="18" font-weight="bold" fill="#7ee787" text-anchor="middle">Million-Core Machine Scale (Univ. of Manchester)</text>
    
    <rect x="40" y="70" width="440" height="160" rx="8" fill="#0d1117" stroke="#238636"/>
    <text x="260" y="110" font-family="monospace" font-size="20" font-weight="bold" fill="#7ee787" text-anchor="middle">1,036,800 ARM968 Cores</text>
    <text x="260" y="145" font-family="sans-serif" font-size="15" fill="#c9d1d9" text-anchor="middle">57,600 SpiNNaker Nodes in 2D Torus Fabric</text>
    <text x="260" y="185" font-family="sans-serif" font-size="14" fill="#f0883e" font-weight="bold" text-anchor="middle">Simulates 1 Billion Neurons in Real-Time</text>

    <text x="50" y="270" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Asynchronous Communication: No global sync barrier</text>
    <text x="50" y="310" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Fault Tolerant: Packets drop gracefully under congestion</text>
    <text x="50" y="350" font-family="sans-serif" font-size="14" fill="#c9d1d9">• Total System Power: ~90 kW (vs GW Data Centers)</text>
    <text x="50" y="390" font-family="sans-serif" font-size="14" fill="#7ee787" font-weight="bold">• Efficiency: 10,000x gain over GPU simulations</text>
  </g>
</svg>""", encoding="utf-8")

# 5. diag_loihi2_006.svg
Path(IDIR / "diag_loihi2_006.svg").write_text("""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 650" width="1200" height="650">
  <rect width="1200" height="650" fill="#0d1117" rx="16"/>
  <text x="600" y="55" font-family="system-ui, sans-serif" font-size="26" font-weight="bold" fill="#58a6ff" text-anchor="middle">Intel® Loihi 2 Neuromorphic Research Chip (Intel 4 Process)</text>
  
  <g transform="translate(80, 110)">
    <rect width="500" height="480" rx="12" fill="#161b22" stroke="#58a6ff" stroke-width="2"/>
    <text x="250" y="40" font-family="sans-serif" font-size="18" font-weight="bold" fill="#58a6ff" text-anchor="middle">Architecture Specifications</text>
    
    <rect x="30" y="70" width="440" height="80" rx="8" fill="#21262d" stroke="#30363d"/>
    <text x="250" y="105" font-family="sans-serif" font-size="16" font-weight="bold" fill="#79c0ff" text-anchor="middle">128 Fully Programmable Neuromorphic Cores</text>
    <text x="250" y="130" font-family="sans-serif" font-size="13" fill="#8b949e" text-anchor="middle">Up to 1 Million Neurons per Single Chip</text>

    <rect x="30" y="170" width="440" height="80" rx="8" fill="#21262d" stroke="#30363d"/>
    <text x="250" y="205" font-family="sans-serif" font-size="16" font-weight="bold" fill="#79c0ff" text-anchor="middle">Generalized Microcode Neuron Models</text>
    <text x="250" y="230" font-family="sans-serif" font-size="13" fill="#8b949e" text-anchor="middle">Supports Resonator, Adaptive Threshold, Non-Linear SNNs</text>

    <rect x="30" y="270" width="440" height="80" rx="8" fill="#21262d" stroke="#30363d"/>
    <text x="250" y="305" font-family="sans-serif" font-size="16" font-weight="bold" fill="#79c0ff" text-anchor="middle">Graded Spike Messaging (32-bit Payload)</text>
    <text x="250" y="330" font-family="sans-serif" font-size="13" fill="#8b949e" text-anchor="middle">10x Faster Inter-Core Routing vs Loihi 1</text>

    <text x="250" y="400" font-family="sans-serif" font-size="14" fill="#7ee787" font-weight="bold" text-anchor="middle">Fabrication: Intel 4 (EUV Lithography · 31 mm² die)</text>
  </g>

  <g transform="translate(620, 110)">
    <rect width="500" height="480" rx="12" fill="#161b22" stroke="#f0883e" stroke-width="2"/>
    <text x="250" y="40" font-family="sans-serif" font-size="18" font-weight="bold" fill="#f0883e" text-anchor="middle">Performance vs Conventional GPUs</text>
    
    <g transform="translate(40, 80)">
      <rect width="420" height="70" rx="8" fill="#0d1117" stroke="#238636"/>
      <text x="210" y="30" font-family="sans-serif" font-size="14" fill="#8b949e" text-anchor="middle">ENERGY EFFICIENCY</text>
      <text x="210" y="55" font-family="sans-serif" font-size="20" font-weight="bold" fill="#7ee787" text-anchor="middle">100× Lower Power than Standard CPU/GPU</text>
    </g>

    <g transform="translate(40, 170)">
      <rect width="420" height="70" rx="8" fill="#0d1117" stroke="#1f6feb"/>
      <text x="210" y="30" font-family="sans-serif" font-size="14" fill="#8b949e" text-anchor="middle">LATENCY &amp; SPEED</text>
      <text x="210" y="55" font-family="sans-serif" font-size="20" font-weight="bold" fill="#79c0ff" text-anchor="middle">Up to 10× Faster Processing</text>
    </g>

    <g transform="translate(40, 260)">
      <rect width="420" height="70" rx="8" fill="#0d1117" stroke="#8957e5"/>
      <text x="210" y="30" font-family="sans-serif" font-size="14" fill="#8b949e" text-anchor="middle">SOFTWARE ECOSYSTEM</text>
      <text x="210" y="55" font-family="sans-serif" font-size="18" font-weight="bold" fill="#d2a8ff" text-anchor="middle">Lava Open-Source Neuromorphic Framework</text>
    </g>

    <text x="250" y="390" font-family="sans-serif" font-size="14" fill="#f0883e" font-weight="bold" text-anchor="middle">Optimized for Optimization, Robotics, &amp; Edge Audio/Vision</text>
  </g>
</svg>""", encoding="utf-8")

print("All 5 remaining SVGs written successfully!")
