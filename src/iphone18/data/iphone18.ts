export const IPHONE18_DATA = {
  processNode: {
    current: "TSMC N3E (3nm)",
    target: 'TSMC N2P / "A19" 2nm Gate-All-Around (GAA)',
    confidence: "High",
    source: "TSMC Roadmap / Ming-Chi Kuo",
    density: { n3e: 180, n2p: 300 }, // M/mm2
  },
  architecture: {
    current: "Monolithic Die",
    target: "Disaggregated / Chiplet Design (SoIC-mH)",
    confidence: "High",
    source: "The Information / DigiTimes",
  },
  memory: {
    current: "8GB LPDDR5X",
    target: "12GB LPDDR5X-9600",
    confidence: "Medium/High",
  },
  camera: {
    current: "48MP Main / 12MP UW / 5x Tetraprism",
    target: "48MP Main / 48MP UW / Variable Aperture / Periscope 10x Optical",
    confidence: "Medium",
    source: "Korean Supply Chain",
    aperture: { min: 1.4, max: 4.0 },
  },
  thermals: {
    current: "Graphite Sheet",
    target: "Vapor Chamber (VC) + Graphene Sheets",
    confidence: "High",
    source: "Analyst Consensus",
  },
  modem: {
    current: "Qualcomm X80 (Snapdragon)",
    target: 'Apple "Sinope" 5G Modem (Gen 2) + Wi-Fi 7',
    confidence: "High",
    source: "Gurman / Kuo",
  },
  design: {
    current: "Titanium Frame",
    target: "Thinner Bezels (BRS Tech) / Under-Display Face ID / Titanium/Aluminum Hybrid",
    confidence: "Medium",
  },
  launch: {
    current: "Sept 2025",
    target: "Sept 2026",
    confidence: "Certain",
  }
};
