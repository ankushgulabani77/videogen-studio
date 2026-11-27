// src/DreamsUntold/design.ts
// DESIGN BIBLE — Single source of truth for all Dreams Untold animations
// NEVER hardcode colors/fonts/timing anywhere else — always import from here

// ─── COLORS ────────────────────────────────────────────────────────────────
export const COLORS = {
  bgPrimary:   '#0A0A0F', // near-black — depth, not flat
  bgSecondary: '#111118', // card backgrounds
  teal:        '#00E5CC', // AI / technology / data
  amber:       '#F5A623', // human stories / India / hope
  red:         '#FF3B30', // crisis stats / danger / urgency
  textPrimary: '#F0F0F0', // never pure white — too harsh on dark
  textSecondary: '#8A8A9A', // subtitles, sources, secondary info
  white:       '#FFFFFF',
  black:       '#000000',
  overlay:     'rgba(10, 10, 15, 0.75)', // dark vignette
  cardBg:      'rgba(17, 17, 24, 0.90)',
} as const;

// ─── TYPOGRAPHY ────────────────────────────────────────────────────────────
export const FONTS = {
  headline: "'Inter', sans-serif",
  data:     "'JetBrains Mono', monospace",
  body:     "'Inter', sans-serif",
  source:   "'Inter', sans-serif",
} as const;

export const FONT_SIZES = {
  sectionTitle:  96,  // Full screen section titles
  statHuge:     120,  // "17,551" "INFINITELY" — the big moments
  statLarge:     72,  // Supporting data numbers
  headline:      56,  // Cards, callouts
  body:          36,  // Text overlays during narration
  lowerThird:    32,  // Location cards, lower third
  source:        22,  // Source citations (small, credibility)
  label:         18,  // Labels under stats
} as const;

// ─── ANIMATION RULES — 4 laws, never break ────────────────────────────────
export const ANIM = {
  // Durations in FRAMES (at 30fps)
  textEnter:    12,  // 400ms — text animations
  dataEnter:    24,  // 800ms — data/counter animations
  cardEnter:    18,  // 600ms — full card reveals
  hold:         75,  // 2.5s minimum hold before exit
  sourceFlash:  60,  // 2s for screenshot flashes
  longHold:    150,  // 5s for key moments (18 families, Infinitely)

  // Rule: everything enters from BOTTOM (translateY) or FADES IN
  // NEVER slides left/right (looks cheap)
  entryY:       24,  // pixels to travel upward on entry

  // Easing helpers (use with Remotion's interpolate)
  // entry: 'easeOut', exit: 'easeIn' — always
} as const;

// ─── VIDEO CONFIG ─────────────────────────────────────────────────────────
export const VIDEO = {
  fps:    30,
  width:  1920,
  height: 1080,
} as const;

// ─── ASSET PATHS ──────────────────────────────────────────────────────────
// All paths relative to the /public folder (Remotion serves from there)
export const ASSETS = {
  broll: {
    ruralNight:       '/footage_vault/india_video/final_assets/broll/rural_india_night.mp4',
    ruralNight2:      '/footage_vault/india_video/final_assets/broll/rural_india_night_opt2.mp4',
    ruralNight3:      '/footage_vault/india_video/final_assets/broll/rural_india_night_opt3.mp4',
    hospitalQueue:    '/footage_vault/india_video/final_assets/broll/hospital_queue.mp4',
    hospitalQueue2:   '/footage_vault/india_video/final_assets/broll/hospital_queue_opt2.mp4',
    hospitalQueue3:   '/footage_vault/india_video/final_assets/broll/hospital_queue_opt3.mp4',
    childFiles:       '/footage_vault/india_video/final_assets/broll/child_medical_files.mp4',
    childFiles2:      '/footage_vault/india_video/final_assets/broll/child_medical_files_opt2.mp4',
    chestXray:        '/footage_vault/india_video/final_assets/broll/chest_xray.mp4',
    chestXray2:       '/footage_vault/india_video/final_assets/broll/chest_xray_opt2.mp4',
    chestXray3:       '/footage_vault/india_video/final_assets/broll/chest_xray_opt3.mp4',
    brainScan:        '/footage_vault/india_video/final_assets/broll/brain_ct_scan.mp4',
    brainScan2:       '/footage_vault/india_video/final_assets/broll/brain_ct_scan_opt2.mp4',
    brainScan3:       '/footage_vault/india_video/final_assets/broll/brain_ct_scan_opt3.mp4',
    nurseTablet:      '/footage_vault/india_video/final_assets/broll/nurse_tablet_rural.mp4',
    nurseTablet2:     '/footage_vault/india_video/final_assets/broll/nurse_tablet_rural_opt2.mp4',
    hospitalExterior: '/footage_vault/india_video/final_assets/broll/hospital_exterior.mp4',
    hospitalExt2:     '/footage_vault/india_video/final_assets/broll/hospital_exterior_opt2.mp4',
    hospitalExt3:     '/footage_vault/india_video/final_assets/broll/hospital_exterior_opt3.mp4',
  },
  realFootage: {
    niramai:      '/footage_vault/india_video/final_assets/real_footage/niramai_thermalytix_demo.mp4',
    qure:         '/footage_vault/india_video/final_assets/real_footage/qure_qxr_demo.mp4',
    esanjeevani:  '/footage_vault/india_video/final_assets/real_footage/esanjeevani_explainer.mp4',
    suleyman:     '/footage_vault/india_video/final_assets/real_footage/mustafa_suleyman_reuters.mp4',
    ndtv:         '/footage_vault/india_video/final_assets/real_footage/ndtv_rural_crisis.mp4',
    wion:         '/footage_vault/india_video/final_assets/real_footage/wion_hospital_crisis.mp4',
    aiims:        '/footage_vault/india_video/final_assets/real_footage/aiims_delhi_crowds.mp4',
  },
  screenshots: {
    mohStats:       '/footage_vault/india_video/final_assets/screenshots/source_moh_rural_health_stats.png',
    sahiFramework:  '/footage_vault/india_video/final_assets/screenshots/sahi_framework_pib.png',
    qureFda:        '/footage_vault/india_video/final_assets/screenshots/qure_fda_clearance.png',
    qureLogo:       '/footage_vault/india_video/final_assets/screenshots/qure_ai_logo.png',
    openai:         '/footage_vault/india_video/final_assets/screenshots/openai_rare_disease.png',
    nejm:           '/footage_vault/india_video/final_assets/screenshots/nejm_ai_journal.png',
    boston40:       '/footage_vault/india_video/final_assets/screenshots/boston_childrens_40cases.png',
    deeprare:       '/footage_vault/india_video/final_assets/screenshots/deeprare_nature_paper.png',
    niraimaiLogo:   '/footage_vault/india_video/final_assets/screenshots/niramai_logo.png',
    niraimaiProof:  '/footage_vault/india_video/final_assets/screenshots/niramai_thermalytix_proof.png',
    qureTb:         '/footage_vault/india_video/final_assets/screenshots/tb_india_qure_hta.png',
    esanjeevaniBig: '/footage_vault/india_video/final_assets/screenshots/esanjeevani_zeebiz_318M.png',
    outbreak72hr:   '/footage_vault/india_video/final_assets/screenshots/ai_india_outbreak_72hrs.png',
    theprint:       '/footage_vault/india_video/final_assets/screenshots/theprint_rural_doctor_shortage.png',
  },
  stockV2: {
    villageNight1: '/footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_17812439.mp4',
    villageNight2: '/footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_37664921.mp4',
    villageNight3: '/footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_38278825.mp4',
    villageNight4: '/footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_4441056.mp4',
    villageNight5: '/footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_5293035.mp4',
    ruralRoad1: '/footage_vault/india_video/final_assets/stock_v2/02_rural_road/02_rural_road_10663551.mp4',
    ruralRoad2: '/footage_vault/india_video/final_assets/stock_v2/02_rural_road/02_rural_road_11302528.mp4',
    ruralRoad3: '/footage_vault/india_video/final_assets/stock_v2/02_rural_road/02_rural_road_11518669.mp4',
    ruralRoad4: '/footage_vault/india_video/final_assets/stock_v2/02_rural_road/02_rural_road_5468036.mp4',
    lampGlow1: '/footage_vault/india_video/final_assets/stock_v2/03_lamp_glow/03_lamp_glow_17670727.mp4',
    lampGlow2: '/footage_vault/india_video/final_assets/stock_v2/03_lamp_glow/03_lamp_glow_6719608.mp4',
    hospitalCrowd1: '/footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_10924096.mp4',
    hospitalCrowd2: '/footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_19314110.mp4',
    hospitalCrowd3: '/footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_19314112.mp4',
    hospitalCrowd4: '/footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_19314119.mp4',
    hospitalCrowd5: '/footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_35571993.mp4',
    doctorPatient1: '/footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_6129939.mp4',
    doctorPatient2: '/footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_7579843.mp4',
    doctorPatient3: '/footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_7580480.mp4',
    doctorPatient4: '/footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_8460071.mp4',
    govtHospital1: '/footage_vault/india_video/final_assets/stock_v2/06_govt_hospital/06_govt_hospital_19314112.mp4',
    govtHospital2: '/footage_vault/india_video/final_assets/stock_v2/06_govt_hospital/06_govt_hospital_28977543.mp4',
    govtHospital3: '/footage_vault/india_video/final_assets/stock_v2/06_govt_hospital/06_govt_hospital_35571993.mp4',
    cityAerial1: '/footage_vault/india_video/final_assets/stock_v2/07_city_aerial/07_city_aerial_19314111.mp4',
    cityAerial2: '/footage_vault/india_video/final_assets/stock_v2/07_city_aerial/07_city_aerial_31948241.mp4',
    cityAerial3: '/footage_vault/india_video/final_assets/stock_v2/07_city_aerial/07_city_aerial_36419911.mp4',
    womanWalking1: '/footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_18500972.mp4',
    womanWalking2: '/footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_4441094.mp4',
    womanWalking3: '/footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_4684304.mp4',
    womanWalking4: '/footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_5261190.mp4',
    waitingRoom1: '/footage_vault/india_video/final_assets/stock_v2/09_waiting_room/09_waiting_room_5203510.mp4',
    waitingRoom2: '/footage_vault/india_video/final_assets/stock_v2/09_waiting_room/09_waiting_room_6129924.mp4',
    waitingRoom3: '/footage_vault/india_video/final_assets/stock_v2/09_waiting_room/09_waiting_room_6129938.mp4',
    busJourney1: '/footage_vault/india_video/final_assets/stock_v2/10_bus_journey/10_bus_journey_16668714.mp4',
    busJourney2: '/footage_vault/india_video/final_assets/stock_v2/10_bus_journey/10_bus_journey_37932726.mp4',
    xrayScan1: '/footage_vault/india_video/final_assets/stock_v2/11_xray_scan/11_xray_scan_5724099.mp4',
    xrayScan2: '/footage_vault/india_video/final_assets/stock_v2/11_xray_scan/11_xray_scan_5724100.mp4',
    xrayScan3: '/footage_vault/india_video/final_assets/stock_v2/11_xray_scan/11_xray_scan_7579843.mp4',
    xrayScan4: '/footage_vault/india_video/final_assets/stock_v2/11_xray_scan/11_xray_scan_8771133.mp4',
    doctorXray1: '/footage_vault/india_video/final_assets/stock_v2/12_doctor_xray/12_doctor_xray_5453579.mp4',
    doctorXray2: '/footage_vault/india_video/final_assets/stock_v2/12_doctor_xray/12_doctor_xray_6036767.mp4',
    doctorXray3: '/footage_vault/india_video/final_assets/stock_v2/12_doctor_xray/12_doctor_xray_7579843.mp4',
    diagnosis1: '/footage_vault/india_video/final_assets/stock_v2/13_diagnosis/13_diagnosis_7579334.mp4',
    diagnosis2: '/footage_vault/india_video/final_assets/stock_v2/13_diagnosis/13_diagnosis_7579337.mp4',
    bostonCity1: '/footage_vault/india_video/final_assets/stock_v2/14_boston_city/14_boston_city_26838011.mp4',
    bostonCity2: '/footage_vault/india_video/final_assets/stock_v2/14_boston_city/14_boston_city_38127969.mp4',
    labResearch1: '/footage_vault/india_video/final_assets/stock_v2/15_lab_research/15_lab_research_8381327.mp4',
    labResearch2: '/footage_vault/india_video/final_assets/stock_v2/15_lab_research/15_lab_research_8485791.mp4',
    labResearch3: '/footage_vault/india_video/final_assets/stock_v2/15_lab_research/15_lab_research_8852700.mp4',
    childHospital1: '/footage_vault/india_video/final_assets/stock_v2/16_child_hospital/16_child_hospital_5867815.mp4',
    childHospital2: '/footage_vault/india_video/final_assets/stock_v2/16_child_hospital/16_child_hospital_6010955.mp4',
    medicalFiles1: '/footage_vault/india_video/final_assets/stock_v2/17_medical_files/17_medical_files_36903772.mp4',
    medicalFiles2: '/footage_vault/india_video/final_assets/stock_v2/17_medical_files/17_medical_files_7054942.mp4',
    aiScreen1: '/footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_34128971.mp4',
    aiScreen2: '/footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_38133088.mp4',
    aiScreen3: '/footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_8266175.mp4',
    aiScreen4: '/footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_852292.mp4',
    dataViz1: '/footage_vault/india_video/final_assets/stock_v2/19_data_viz/19_data_viz_38512646.mp4',
    dataViz2: '/footage_vault/india_video/final_assets/stock_v2/19_data_viz/19_data_viz_38905689.mp4',
    dataViz3: '/footage_vault/india_video/final_assets/stock_v2/19_data_viz/19_data_viz_8091892.mp4',
    brainScan1: '/footage_vault/india_video/final_assets/stock_v2/20_brain_scan/20_brain_scan_4316872.mp4',
    brainScan2: '/footage_vault/india_video/final_assets/stock_v2/20_brain_scan/20_brain_scan_5724101.mp4',
    brainScan3: '/footage_vault/india_video/final_assets/stock_v2/20_brain_scan/20_brain_scan_7088941.mp4',
    thermalCamera1: '/footage_vault/india_video/final_assets/stock_v2/21_thermal_camera/21_thermal_camera_29296279.mp4',
    thermalCamera2: '/footage_vault/india_video/final_assets/stock_v2/21_thermal_camera/21_thermal_camera_7859801.mp4',
    telemedicine1: '/footage_vault/india_video/final_assets/stock_v2/22_telemedicine/22_telemedicine_28950489.mp4',
    telemedicine2: '/footage_vault/india_video/final_assets/stock_v2/22_telemedicine/22_telemedicine_7195983.mp4',
    telemedicine3: '/footage_vault/india_video/final_assets/stock_v2/22_telemedicine/22_telemedicine_7195985.mp4',
    nurseTablet1: '/footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_30510691.mp4',
    nurseTablet2: '/footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_4487286.mp4',
    nurseTablet3: '/footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_8539791.mp4',
    indiaMap1: '/footage_vault/india_video/final_assets/stock_v2/24_india_map/24_india_map_10922578.mp4',
    indiaMap2: '/footage_vault/india_video/final_assets/stock_v2/24_india_map/24_india_map_3125396.mp4',
    stethoscope1: '/footage_vault/india_video/final_assets/stock_v2/25_stethoscope/25_stethoscope_12178360.mp4',
    stethoscope2: '/footage_vault/india_video/final_assets/stock_v2/25_stethoscope/25_stethoscope_5453380.mp4',
    stethoscope3: '/footage_vault/india_video/final_assets/stock_v2/25_stethoscope/25_stethoscope_8944156.mp4',
    bloodTest1: '/footage_vault/india_video/final_assets/stock_v2/26_blood_test/26_blood_test_3735731.mp4',
    bloodTest2: '/footage_vault/india_video/final_assets/stock_v2/26_blood_test/26_blood_test_5722114.mp4',
    heartbeat1: '/footage_vault/india_video/final_assets/stock_v2/27_heartbeat/27_heartbeat_6130125.mp4',
    heartbeat2: '/footage_vault/india_video/final_assets/stock_v2/27_heartbeat/27_heartbeat_6130551.mp4',
    microscope1: '/footage_vault/india_video/final_assets/stock_v2/28_microscope/28_microscope_8392607.mp4',
    microscope2: '/footage_vault/india_video/final_assets/stock_v2/28_microscope/28_microscope_9244192.mp4',
  },
  aiGenerated: {
    villageNight:   '/footage_vault/india_video/final_assets/ai_generated/ai_rural_village_night.jpg',
    xrayTeal:       '/footage_vault/india_video/final_assets/ai_generated/ai_xray_teal_detection.jpg',
    nurseTablet:    '/footage_vault/india_video/final_assets/ai_generated/ai_nurse_tablet_glow.jpg',
    mapDots:        '/footage_vault/india_video/final_assets/ai_generated/ai_india_map_dots.jpg',
    womanWalking:   '/footage_vault/india_video/final_assets/ai_generated/ai_woman_walking_village_road.jpg',
    hospitalCrowd:  '/footage_vault/india_video/final_assets/ai_generated/ai_hospital_crowd_india.jpg',
    barChart:       '/footage_vault/india_video/final_assets/ai_generated/ai_deeprare_barchart.jpg',
    bostonDawn:     '/footage_vault/india_video/final_assets/ai_generated/ai_boston_dawn_hospital.jpg',
  },
} as const;
