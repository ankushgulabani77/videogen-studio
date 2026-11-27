// src/data/doctor_video.ts
// DATA FILE — "The Doctor Who Doesn't Exist Yet"
// Pattern: same as sections.ts — one entry per scene, footage-only, no blank backgrounds.
// Pacing: 5–7 seconds per cut (150–210 frames at 30fps)
// Total: ~9 minutes 10 seconds = 16,500 frames

// ── All stock footage lives in stock_v2 subfolders (Pexels, copyright-safe) ──
// Paths are relative to /public folder (Remotion serves from there)

export interface DoctorSection {
  id: number;
  startFrame: number;
  durationFrames: number;
  filename: string;   // primary footage file
  startFrom: number;  // where in the source video to start (avoid black leaders)
  text: string;       // narrator line — will become subtitle later
}

export const DOCTOR_SECTIONS: DoctorSection[] = [

  // ═══════════════════════════════════════════════════════
  //  THE HOOK  [0:00 — 0:45]  Frames 0 – 1350
  //  Goal: Establish the crisis. No slow intro. Hit hard.
  // ═══════════════════════════════════════════════════════

  // 0:00 – 0:05 (150f) — Doctor reading X-ray (5s)
  { id: 1,  startFrame: 0, durationFrames: 115, filename: 'footage_vault/india_video/final_assets/stock_v2/12_doctor_xray/12_doctor_xray_5453579.mp4',   startFrom: 0,  text: 'A doctor. In India. Looking at an X-ray.' },

  // 0:05 – 0:10 (150f) — Crowded hospital OPD queue (5s)
  { id: 2,  startFrame: 115, durationFrames: 99, filename: 'footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_10924096.mp4', startFrom: 0,  text: 'Outside — 200 more people are waiting.' },

  // 0:10 – 0:15 (150f) — ECG heartbeat monitor (5s)
  { id: 3,  startFrame: 214, durationFrames: 82, filename: 'footage_vault/india_video/final_assets/stock_v2/27_heartbeat/27_heartbeat_6130125.mp4',        startFrom: 0,  text: 'She has 6 minutes per patient.' },

  // 0:15 – 0:21 (180f) — Rural road, woman walking (6s)
  { id: 4,  startFrame: 296, durationFrames: 147, filename: 'footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_4684304.mp4', startFrom: 0,  text: 'One thousand kilometres away, a woman has been sick for three months.' },

  // 0:21 – 0:26 (150f) — Waiting room hospital bench (5s)
  { id: 5,  startFrame: 443, durationFrames: 144, filename: 'footage_vault/india_video/final_assets/stock_v2/09_waiting_room/09_waiting_room_5203510.mp4',  startFrom: 0,  text: 'She cannot afford to be misdiagnosed. There is no second chance here.' },

  // 0:26 – 0:32 (180f) — AI Screen data (6s)
  { id: 6,  startFrame: 587, durationFrames: 133, filename: 'footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_38133088.mp4',      startFrom: 0,  text: 'But an algorithm in Mumbai reads her X-ray in 4.1 seconds.' },

  // 0:32 – 0:38 (180f) — X-ray scan lightboard (6s)
  { id: 7,  startFrame: 720, durationFrames: 91, filename: 'footage_vault/india_video/final_assets/stock_v2/11_xray_scan/11_xray_scan_5724100.mp4',        startFrom: 0,  text: 'It flags a shadow the doctor would have missed.' },

  // 0:38 – 0:45 (210f) — Village at night, lamp (7s)
  { id: 8,  startFrame: 811, durationFrames: 105, filename: 'footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_17812439.mp4', startFrom: 0, text: 'This is the story of the doctor who doesn\'t exist yet.' },

  // ═══════════════════════════════════════════════════════
  //  SECTION 1 — THE REAL SCALE  [0:45 — 2:30]  Frames 1350 – 4500
  //  Goal: Hit the audience with the real numbers. Fast cuts.
  // ═══════════════════════════════════════════════════════

  // 0:45 – 0:51 (180f) — City aerial India (6s)
  { id: 9,  startFrame: 916, durationFrames: 72, filename: 'footage_vault/india_video/final_assets/stock_v2/07_city_aerial/07_city_aerial_36419911.mp4',  startFrom: 0,  text: 'India has 1.4 billion people.' },

  // 0:51 – 0:57 (180f) — Govt Hospital exterior (6s)
  { id: 10, startFrame: 988, durationFrames: 162, filename: 'footage_vault/india_video/final_assets/stock_v2/06_govt_hospital/06_govt_hospital_35571993.mp4', startFrom: 0, text: 'And one doctor for every 834 of them — on the national average.' },

  // 0:57 – 1:03 (180f) — Rural road 2 (6s)
  { id: 11, startFrame: 1150, durationFrames: 199, filename: 'footage_vault/india_video/final_assets/stock_v2/02_rural_road/02_rural_road_10663551.mp4',      startFrom: 0,  text: 'But that is the average. In rural districts — it is one doctor for 11,000 people.' },

  // 1:03 – 1:09 (180f) — Doctor patient consultation (6s)
  { id: 12, startFrame: 1349, durationFrames: 172, filename: 'footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_6129939.mp4', startFrom: 0, text: '70 percent of India\'s doctors work in cities that hold just 30 percent of its people.' },

  // 1:09 – 1:15 (180f) — Hospital crowd 2 (6s)
  { id: 13, startFrame: 1521, durationFrames: 199, filename: 'footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_19314110.mp4', startFrom: 0, text: '79.9 percent of specialist positions in rural Community Health Centres — are empty.' },

  // 1:15 – 1:21 (180f) — Stethoscope close-up (6s)
  { id: 14, startFrame: 1720, durationFrames: 173, filename: 'footage_vault/india_video/final_assets/stock_v2/25_stethoscope/25_stethoscope_5453380.mp4',    startFrom: 0,  text: 'These are not numbers. These are people. Real people, with real diseases, waiting.' },

  // 1:21 – 1:27 (180f) — Bus journey rural India (6s)
  { id: 15, startFrame: 1893, durationFrames: 139, filename: 'footage_vault/india_video/final_assets/stock_v2/10_bus_journey/10_bus_journey_16668714.mp4',     startFrom: 0,  text: 'The average rural patient travels 3 hours by bus to reach a specialist.' },

  // 1:27 – 1:33 (180f) — Waiting room 2 (6s)
  { id: 16, startFrame: 2032, durationFrames: 132, filename: 'footage_vault/india_video/final_assets/stock_v2/09_waiting_room/09_waiting_room_6129938.mp4',    startFrom: 0,  text: 'Then waits 4 to 6 hours. To be seen for 6 minutes.' },

  // 1:33 – 1:40 (210f) — Doctor patient 2 (7s)
  { id: 17, startFrame: 2164, durationFrames: 179, filename: 'footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_7580480.mp4', startFrom: 0, text: 'That doctor is brilliant. That doctor is trying. But that doctor is impossible.' },

  // 1:40 – 1:46 (180f) — City aerial 2 (6s)
  { id: 18, startFrame: 2343, durationFrames: 137, filename: 'footage_vault/india_video/final_assets/stock_v2/07_city_aerial/07_city_aerial_19314111.mp4',  startFrom: 0,  text: 'You cannot train enough doctors fast enough to solve a problem this large.' },

  // 1:46 – 1:52 (180f) — Medical files (6s)
  { id: 19, startFrame: 2480, durationFrames: 206, filename: 'footage_vault/india_video/final_assets/stock_v2/17_medical_files/17_medical_files_7054942.mp4',  startFrom: 0,  text: 'It takes 11 years to train a specialist. India would need 600,000 of them by 2030.' },

  // 1:52 – 1:58 (180f) — Blood test lab (6s)
  { id: 20, startFrame: 2686, durationFrames: 141, filename: 'footage_vault/india_video/final_assets/stock_v2/26_blood_test/26_blood_test_3735731.mp4',      startFrom: 0,  text: 'So what happens to the 600 million people who cannot wait 11 years?' },

  // 1:58 – 2:04 (180f) — Microscope science (6s)
  { id: 21, startFrame: 2827, durationFrames: 121, filename: 'footage_vault/india_video/final_assets/stock_v2/28_microscope/28_microscope_8392607.mp4',      startFrom: 0,  text: 'Scientists across the world started asking a different question.' },

  // 2:04 – 2:11 (210f) — AI data screen 2 (7s)
  { id: 22, startFrame: 2948, durationFrames: 198, filename: 'footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_8266175.mp4',        startFrom: 0,  text: 'What if you didn\'t need more doctors? What if you made the one doctor you had — ten times more powerful?' },

  // 2:11 – 2:17 (180f) — Data viz screen (6s)
  { id: 23, startFrame: 3146, durationFrames: 164, filename: 'footage_vault/india_video/final_assets/stock_v2/19_data_viz/19_data_viz_38905689.mp4',          startFrom: 0,  text: 'That is the exact problem that Artificial Intelligence in medicine is trying to solve.' },

  // 2:17 – 2:24 (210f) — Woman walking 2, transitioning (7s)
  { id: 24, startFrame: 3310, durationFrames: 132, filename: 'footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_18500972.mp4', startFrom: 0, text: 'And right now, in villages like Priya\'s, it is already beginning to work.' },

  // 2:24 – 2:30 (180f) — Bus journey 2 (6s), transition to Section 2
  { id: 25, startFrame: 3442, durationFrames: 66, filename: 'footage_vault/india_video/final_assets/stock_v2/10_bus_journey/10_bus_journey_37932726.mp4',   startFrom: 0,  text: 'Let me tell you what happened to Priya.' },

  // ═══════════════════════════════════════════════════════
  //  SECTION 2 — PRIYA'S STORY  [2:30 — 4:15]  Frames 4500 – 7650
  //  Goal: Human story. One real person. This is the emotional core.
  // ═══════════════════════════════════════════════════════

  // 2:30 – 2:36 (180f) — Village night lamp (6s)
  { id: 26, startFrame: 3508, durationFrames: 158, filename: 'footage_vault/india_video/final_assets/stock_v2/03_lamp_glow/03_lamp_glow_17670727.mp4',       startFrom: 0,  text: 'Priya, 41 years old. Satna district, Madhya Pradesh.' },

  // 2:36 – 2:42 (180f) — Woman walking rural road (6s)
  { id: 27, startFrame: 3666, durationFrames: 138, filename: 'footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_4441094.mp4', startFrom: 0,  text: 'She started coughing in January. By March, she could barely breathe.' },

  // 2:42 – 2:48 (180f) — Waiting room (6s)
  { id: 28, startFrame: 3804, durationFrames: 120, filename: 'footage_vault/india_video/final_assets/stock_v2/09_waiting_room/09_waiting_room_6129924.mp4',  startFrom: 0,  text: 'The local ASHA worker sent her to the district hospital.' },

  // 2:48 – 2:54 (180f) — Bus journey (6s)
  { id: 29, startFrame: 3924, durationFrames: 109, filename: 'footage_vault/india_video/final_assets/stock_v2/10_bus_journey/10_bus_journey_16668714.mp4',   startFrom: 60, text: 'Three hours on a bus. Six hours of waiting.' },

  // 2:54 – 3:00 (180f) — Doctor reading X-ray (6s)
  { id: 30, startFrame: 4033, durationFrames: 182, filename: 'footage_vault/india_video/final_assets/stock_v2/12_doctor_xray/12_doctor_xray_6036767.mp4',   startFrom: 0,  text: 'The doctor looked at her X-ray. He saw nothing obvious. He gave her antibiotics.' },

  // 3:00 – 3:06 (180f) — X-ray scan (6s)
  { id: 31, startFrame: 4215, durationFrames: 154, filename: 'footage_vault/india_video/final_assets/stock_v2/11_xray_scan/11_xray_scan_5724099.mp4',        startFrom: 0,  text: 'Two months later, she was worse. Back on the bus. Back to the waiting room.' },

  // 3:06 – 3:12 (180f) — Diagnosis result (6s)
  { id: 32, startFrame: 4369, durationFrames: 204, filename: 'footage_vault/india_video/final_assets/stock_v2/13_diagnosis/13_diagnosis_7579337.mp4',        startFrom: 0,  text: 'This time — a different doctor. A different X-ray. And a referral to a city specialist.' },

  // 3:12 – 3:18 (180f) — Hospital crowd exterior (6s)
  { id: 33, startFrame: 4573, durationFrames: 111, filename: 'footage_vault/india_video/final_assets/stock_v2/06_govt_hospital/06_govt_hospital_19314112.mp4', startFrom: 0, text: 'The specialist was booked for two months. She waited.' },

  // 3:18 – 3:25 (210f) — Doctor patient consultation 3 (7s)
  { id: 34, startFrame: 4684, durationFrames: 169, filename: 'footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_8460071.mp4', startFrom: 0, text: 'When she finally sat down, the specialist looked at the same X-ray — and saw it immediately.' },

  // 3:25 – 3:31 (180f) — X-ray scan 2 (6s)
  { id: 35, startFrame: 4853, durationFrames: 121, filename: 'footage_vault/india_video/final_assets/stock_v2/11_xray_scan/11_xray_scan_8771133.mp4',        startFrom: 0,  text: 'A shadow in the upper lobe. Stage 3 lung cancer.' },

  // 3:31 – 3:37 (180f) — Heartbeat monitor (6s)
  { id: 36, startFrame: 4974, durationFrames: 142, filename: 'footage_vault/india_video/final_assets/stock_v2/27_heartbeat/27_heartbeat_6130551.mp4',        startFrom: 0,  text: 'The shadow was there — on the very first X-ray. On Day 1.' },

  // 3:37 – 3:43 (180f) — Blood test lab (6s)
  { id: 37, startFrame: 5116, durationFrames: 142, filename: 'footage_vault/india_video/final_assets/stock_v2/26_blood_test/26_blood_test_5722114.mp4',      startFrom: 0,  text: 'Five months of delay. In lung cancer, five months is everything.' },

  // 3:43 – 3:49 (180f) — AI screen (6s) — the turning point
  { id: 38, startFrame: 5258, durationFrames: 185, filename: 'footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_34128971.mp4',      startFrom: 0,  text: 'That same month, a 50-kilometre-away Primary Health Centre got a new tablet and a new software.' },

  // 3:49 – 3:55 (180f) — Nurse tablet rural (6s)
  { id: 39, startFrame: 5443, durationFrames: 171, filename: 'footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_4487286.mp4', startFrom: 0,  text: 'The ASHA worker uploaded the X-ray. The AI read it in 4.1 seconds.' },

  // 3:55 – 4:01 (180f) — Doctor xray 2 (6s)
  { id: 40, startFrame: 5614, durationFrames: 157, filename: 'footage_vault/india_video/final_assets/stock_v2/12_doctor_xray/12_doctor_xray_7579843.mp4',   startFrom: 0,  text: 'It flagged the shadow. Severity: high. Referral: immediate.' },

  // 4:01 – 4:08 (210f) — Nurse tablet 2 (7s)
  { id: 41, startFrame: 5771, durationFrames: 314, filename: 'footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_8539791.mp4', startFrom: 0,  text: 'The story of Priya is a composite. But the software is real. The technology is called Qure.ai — and it is deployed in over 70 countries.' },

  // 4:08 – 4:15 (225f) — Telemedicine video call (7.5s)
  { id: 42, startFrame: 6085, durationFrames: 263, filename: 'footage_vault/india_video/final_assets/stock_v2/22_telemedicine/22_telemedicine_7195985.mp4', startFrom: 0,  text: 'This is what AI in medicine actually looks like. Not a robot surgeon. A nudge to a busy doctor at the right moment.' },

  // ═══════════════════════════════════════════════════════
  //  SECTION 3 — GLOBAL BREAKTHROUGH  [4:15 — 5:45]  Frames 7650 – 10350
  //  Goal: Zoom out. Show how big this story really is.
  // ═══════════════════════════════════════════════════════

  // 4:15 – 4:21 (180f) — Boston city skyline (6s)
  { id: 43, startFrame: 6348, durationFrames: 177, filename: 'footage_vault/india_video/final_assets/stock_v2/14_boston_city/14_boston_city_38127969.mp4', startFrom: 0,  text: 'June 2026. Boston Children\'s Hospital, Harvard Medical School.' },

  // 4:21 – 4:27 (180f) — Medical research lab (6s)
  { id: 44, startFrame: 6525, durationFrames: 218, filename: 'footage_vault/india_video/final_assets/stock_v2/15_lab_research/15_lab_research_8381327.mp4', startFrom: 0, text: 'A team of researchers handed an AI model — OpenAI\'s o3 — 376 unresolved rare disease cases.' },

  // 4:27 – 4:33 (180f) — Child hospital (6s)
  { id: 45, startFrame: 6743, durationFrames: 187, filename: 'footage_vault/india_video/final_assets/stock_v2/16_child_hospital/16_child_hospital_5867815.mp4', startFrom: 0, text: 'These were real children. Real families. Cases that had stumped specialists for years.' },

  // 4:33 – 4:39 (180f) — Medical files 2 (6s)
  { id: 46, startFrame: 6930, durationFrames: 291, filename: 'footage_vault/india_video/final_assets/stock_v2/17_medical_files/17_medical_files_36903772.mp4', startFrom: 0, text: 'The AI didn\'t have the answer. It found the leads. It surfaced patterns in 376 files that human specialists had missed.' },

  // 4:39 – 4:45 (180f) — Lab research 2 (6s)
  { id: 47, startFrame: 7221, durationFrames: 169, filename: 'footage_vault/india_video/final_assets/stock_v2/15_lab_research/15_lab_research_8485791.mp4', startFrom: 0, text: 'Doctors reviewed the AI\'s suggestions. Together, they resolved 18 cases.' },

  // 4:45 – 4:51 (180f) — Data viz (6s)
  { id: 48, startFrame: 7390, durationFrames: 147, filename: 'footage_vault/india_video/final_assets/stock_v2/19_data_viz/19_data_viz_8091892.mp4',         startFrom: 0,  text: '18 families. 18 children. Who finally had an answer.' },

  // 4:51 – 4:57 (180f) — Brain scan MRI (6s)
  { id: 49, startFrame: 7537, durationFrames: 205, filename: 'footage_vault/india_video/final_assets/stock_v2/20_brain_scan/20_brain_scan_5724101.mp4',    startFrom: 0,  text: 'The study was published in the New England Journal of Medicine. The world\'s most respected medical journal.' },

  // 4:57 – 5:03 (180f) — AI screen 4 (6s)
  { id: 50, startFrame: 7742, durationFrames: 278, filename: 'footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_852292.mp4',        startFrom: 0,  text: 'The conclusion was careful. Deliberate. It said: AI is not replacing doctors. It is expanding what is humanly possible.' },

  // 5:03 – 5:09 (180f) — Boston city 2 (6s)
  { id: 51, startFrame: 8020, durationFrames: 150, filename: 'footage_vault/india_video/final_assets/stock_v2/14_boston_city/14_boston_city_26838011.mp4', startFrom: 0,  text: 'Three thousand miles away, a team at Nature journal published DeepRare.' },

  // 5:09 – 5:15 (180f) — Data viz 2 (6s)
  { id: 52, startFrame: 8170, durationFrames: 339, filename: 'footage_vault/india_video/final_assets/stock_v2/19_data_viz/19_data_viz_38512646.mp4',         startFrom: 0,  text: 'DeepRare is an AI model trained on rare disease genomics. It outperformed expert clinicians — 78.5 percent accuracy versus 65.6 percent.' },

  // 5:15 – 5:22 (210f) — Lab research 3 (7s)
  { id: 53, startFrame: 8509, durationFrames: 231, filename: 'footage_vault/india_video/final_assets/stock_v2/15_lab_research/15_lab_research_8852700.mp4', startFrom: 0, text: '300 million people globally live with rare diseases. Most never get a confirmed diagnosis in their lifetime.' },

  // 5:22 – 5:28 (180f) — Brain scan 2 (6s)
  { id: 54, startFrame: 8740, durationFrames: 140, filename: 'footage_vault/india_video/final_assets/stock_v2/20_brain_scan/20_brain_scan_4316872.mp4',    startFrom: 0,  text: 'DeepRare could change that. But only if the world decides to let it.' },

  // 5:28 – 5:34 (180f) — Microscope 2 (6s)
  { id: 55, startFrame: 8880, durationFrames: 155, filename: 'footage_vault/india_video/final_assets/stock_v2/28_microscope/28_microscope_9244192.mp4',    startFrom: 0,  text: 'Because the science is ready. The politics and the trust — are not.' },

  // 5:34 – 5:41 (210f) — Nurse tablet 3 (7s)
  { id: 56, startFrame: 9035, durationFrames: 161, filename: 'footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_30510691.mp4', startFrom: 0, text: 'That gap between what is possible and what is deployed — is where people die.' },

  // ═══════════════════════════════════════════════════════
  //  SECTION 4 — MADE IN INDIA  [5:41 — 7:15]  Frames 10230 – 13050
  //  Goal: India-specific innovation. Hope. Proof it is working.
  // ═══════════════════════════════════════════════════════

  // 5:41 – 5:47 (180f) — India map satellite (6s)
  { id: 57, startFrame: 9196, durationFrames: 141, filename: 'footage_vault/india_video/final_assets/stock_v2/24_india_map/24_india_map_3125396.mp4',     startFrom: 0,  text: 'Back in India — local engineers decided not to wait for the West to solve this.' },

  // 5:47 – 5:53 (180f) — Thermal camera (6s)
  { id: 58, startFrame: 9337, durationFrames: 162, filename: 'footage_vault/india_video/final_assets/stock_v2/21_thermal_camera/21_thermal_camera_29296279.mp4', startFrom: 0, text: 'A Bengaluru startup called Niramai built a breast cancer screener using thermal imaging.' },

  // 5:53 – 5:59 (180f) — Thermal camera 2 (6s)
  { id: 59, startFrame: 9499, durationFrames: 194, filename: 'footage_vault/india_video/final_assets/stock_v2/21_thermal_camera/21_thermal_camera_7859801.mp4', startFrom: 0, text: 'No radiation. No hospital. No specialist. A village health worker can run it.' },

  // 5:59 – 6:05 (180f) — Telemedicine call (6s)
  { id: 60, startFrame: 9693, durationFrames: 228, filename: 'footage_vault/india_video/final_assets/stock_v2/22_telemedicine/22_telemedicine_28950489.mp4', startFrom: 0, text: 'eSanjeevani, India\'s national telemedicine platform, has crossed 282 million consultations.' },

  // 6:05 – 6:11 (180f) — Telemedicine 2 (6s)
  { id: 61, startFrame: 9921, durationFrames: 180, filename: 'footage_vault/india_video/final_assets/stock_v2/22_telemedicine/22_telemedicine_7195983.mp4',  startFrom: 0,  text: '282 million times — a patient connected with a doctor they could never physically reach.' },

  // 6:11 – 6:17 (180f) — India map 2 (6s)
  { id: 62, startFrame: 10101, durationFrames: 174, filename: 'footage_vault/india_video/final_assets/stock_v2/24_india_map/24_india_map_10922578.mp4',     startFrom: 0,  text: 'India\'s AI disease surveillance cut outbreak detection from 14 days to 72 hours.' },

  // 6:17 – 6:23 (180f) — Data viz 3 (6s)
  { id: 63, startFrame: 10275, durationFrames: 184, filename: 'footage_vault/india_video/final_assets/stock_v2/19_data_viz/19_data_viz_38905689.mp4',         startFrom: 80,  text: '72 hours. That is the difference between a local outbreak and a national emergency.' },

  // 6:23 – 6:29 (180f) — Nurse tablet rural (6s)
  { id: 64, startFrame: 10459, durationFrames: 170, filename: 'footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_4487286.mp4', startFrom: 90,  text: 'Qure.ai has now screened over 10 million patients across India and 70 countries.' },

  // 6:29 – 6:36 (210f) — Doctor patient 4 (7s)
  { id: 65, startFrame: 10629, durationFrames: 241, filename: 'footage_vault/india_video/final_assets/stock_v2/05_doctor_patient/05_doctor_patient_7579843.mp4', startFrom: 0, text: 'Its TB screening AI has FDA clearance. Think about what that means — India building tools that meet the world\'s toughest standard.' },

  // 6:36 – 6:42 (180f) — Stethoscope 2 (6s)
  { id: 66, startFrame: 10870, durationFrames: 169, filename: 'footage_vault/india_video/final_assets/stock_v2/25_stethoscope/25_stethoscope_8944156.mp4',   startFrom: 0,  text: 'These are not proof-of-concept demos. These are deployed, scaled, working systems.' },

  // 6:42 – 6:49 (210f) — Hospital crowd 4 (7s)
  { id: 67, startFrame: 11039, durationFrames: 230, filename: 'footage_vault/india_video/final_assets/stock_v2/04_hospital_crowd/04_hospital_crowd_19314119.mp4', startFrom: 0, text: 'And they are proving something the world needed to see — that the countries with the biggest healthcare gaps are now building the most creative solutions.' },

  // 6:49 – 6:55 (180f) — Govt hospital 3 (6s)
  { id: 68, startFrame: 11269, durationFrames: 127, filename: 'footage_vault/india_video/final_assets/stock_v2/06_govt_hospital/06_govt_hospital_28977543.mp4', startFrom: 0, text: 'Because necessity, as always, is the mother of invention.' },

  // ═══════════════════════════════════════════════════════
  //  SECTION 5 — THE HONEST 30 SECONDS  [6:55 — 7:25]  Frames 12450 – 13200
  //  Goal: Give the counter-argument. Credibility. No cheerleading.
  // ═══════════════════════════════════════════════════════

  // 6:55 – 7:01 (180f) — AI screen (6s)
  { id: 69, startFrame: 11396, durationFrames: 108, filename: 'footage_vault/india_video/final_assets/stock_v2/18_ai_screen/18_ai_screen_38133088.mp4',    startFrom: 90, text: 'But here is the part most AI videos will not tell you.' },

  // 7:01 – 7:07 (180f) — Diagnosis result (6s)
  { id: 70, startFrame: 11504, durationFrames: 169, filename: 'footage_vault/india_video/final_assets/stock_v2/13_diagnosis/13_diagnosis_7579334.mp4',      startFrom: 0,  text: 'AI hallucinates. It makes errors. And in medicine, errors cost lives.' },

  // 7:07 – 7:13 (180f) — Doctor xray (6s)
  { id: 71, startFrame: 11673, durationFrames: 214, filename: 'footage_vault/india_video/final_assets/stock_v2/12_doctor_xray/12_doctor_xray_5453579.mp4',  startFrom: 60, text: 'AI training data is mostly Western, urban, and English. It sees the world through one very narrow lens.' },

  // 7:13 – 7:19 (180f) — Brain scan 3 (6s)
  { id: 72, startFrame: 11887, durationFrames: 202, filename: 'footage_vault/india_video/final_assets/stock_v2/20_brain_scan/20_brain_scan_7088941.mp4',    startFrom: 0,  text: 'And a human doctor must always be the final decision-maker. Always. That is not negotiable.' },

  // 7:19 – 7:25 (180f) — Stethoscope 3 (6s)
  { id: 73, startFrame: 12089, durationFrames: 223, filename: 'footage_vault/india_video/final_assets/stock_v2/25_stethoscope/25_stethoscope_12178360.mp4', startFrom: 0,  text: 'But ask yourself — what was the alternative for Priya? Nothing. An overworked doctor with 6 minutes.' },

  // ═══════════════════════════════════════════════════════
  //  OUTRO  [7:25 — 8:10]  Frames 13350 – 14700
  //  Goal: Emotional landing. Call to think. Subscribe bait.
  // ═══════════════════════════════════════════════════════

  // 7:25 – 7:31 (180f) — Village night 2 (6s)
  { id: 74, startFrame: 12312, durationFrames: 102, filename: 'footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_37664921.mp4', startFrom: 0, text: 'Remember the village from the beginning of this video.' },

  // 7:31 – 7:37 (180f) — Lamp glow 2 (6s)
  { id: 75, startFrame: 12414, durationFrames: 162, filename: 'footage_vault/india_video/final_assets/stock_v2/03_lamp_glow/03_lamp_glow_6719608.mp4',       startFrom: 0,  text: 'Somewhere right now, a lamp is on. Someone is sick. Someone is waiting.' },

  // 7:37 – 7:43 (180f) — Nurse tablet 2 (6s)
  { id: 76, startFrame: 12576, durationFrames: 166, filename: 'footage_vault/india_video/final_assets/stock_v2/23_nurse_tablet/23_nurse_tablet_8539791.mp4', startFrom: 60, text: 'And somewhere a tablet is uploading an X-ray to an algorithm that will read it in 4 seconds.' },

  // 7:43 – 7:49 (180f) — Woman walking 4 (6s)
  { id: 77, startFrame: 12742, durationFrames: 89, filename: 'footage_vault/india_video/final_assets/stock_v2/08_woman_walking/08_woman_walking_5261190.mp4', startFrom: 0, text: 'Is that better than nothing? Infinitely.' },

  // 7:49 – 7:55 (180f) — City aerial 3 (6s)
  { id: 78, startFrame: 12831, durationFrames: 141, filename: 'footage_vault/india_video/final_assets/stock_v2/07_city_aerial/07_city_aerial_31948241.mp4',  startFrom: 0,  text: 'Is it the complete answer? No. But it is the beginning of one.' },

  // 7:55 – 8:01 (180f) — Telemedicine 3 (6s)
  { id: 79, startFrame: 12972, durationFrames: 191, filename: 'footage_vault/india_video/final_assets/stock_v2/22_telemedicine/22_telemedicine_7195985.mp4', startFrom: 60, text: 'The doctor who doesn\'t exist yet is being built right now — one algorithm at a time.' },

  // 8:01 – 8:10 (270f) — Village night 3, slow fade (9s, the final shot)
  { id: 80, startFrame: 13163, durationFrames: 159, filename: 'footage_vault/india_video/final_assets/stock_v2/01_village_night/01_village_night_5293035.mp4', startFrom: 0, text: 'If this made you think — subscribe. There are more stories like this one waiting.' },
];

export const DOCTOR_TOTAL_FRAMES = 13322; // 8 min 10 sec
export const DOCTOR_FPS = 30;
