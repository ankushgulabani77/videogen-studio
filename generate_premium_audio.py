import numpy as np
import wave
from pathlib import Path

TARGET_DIR = Path(r"C:\Users\dell\Downloads\videogen-studio\dreams-untold-03-premium\assets\audio")
TARGET_DIR.mkdir(parents=True, exist_ok=True)

SR = 44100  # 44.1 kHz broadcast standard

def save_wav(filename, samples_left, samples_right=None):
    if samples_right is None:
        samples_right = samples_left
    max_val = max(np.max(np.abs(samples_left)), np.max(np.abs(samples_right)), 1e-6)
    left_norm = (samples_left / max_val * 31000).astype(np.int16)
    right_norm = (samples_right / max_val * 31000).astype(np.int16)
    
    out_path = TARGET_DIR / filename
    with wave.open(str(out_path), 'w') as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        interleaved = np.empty((len(left_norm) * 2,), dtype=np.int16)
        interleaved[0::2] = left_norm
        interleaved[1::2] = right_norm
        wf.writeframes(interleaved.tobytes())
    print(f"Generated: {filename} ({len(left_norm)/SR:.2f}s, 44.1kHz 16-bit stereo)")

# 1. neural_spike_1.wav (Single Action Potential)
t = np.linspace(0, 0.4, int(SR * 0.4))
spike1 = np.exp(-((t - 0.05)**2) / (2 * (0.0012**2))) - 0.45 * np.exp(-((t - 0.054)**2) / (2 * (0.0035**2)))
spike1 += 0.03 * (np.random.rand(len(t)) - 0.5) * np.exp(-t * 20)
save_wav("neural_spike_1.wav", spike1)

# 2. neural_spike_2.wav (Doublet Action Potential)
t = np.linspace(0, 0.4, int(SR * 0.4))
spike2 = (np.exp(-((t - 0.04)**2) / (2 * (0.0011**2))) - 0.4 * np.exp(-((t - 0.043)**2) / (2 * (0.003**2))))
spike2 += 0.85 * (np.exp(-((t - 0.065)**2) / (2 * (0.0012**2))) - 0.4 * np.exp(-((t - 0.069)**2) / (2 * (0.0035**2))))
spike2 += 0.03 * (np.random.rand(len(t)) - 0.5) * np.exp(-t * 15)
save_wav("neural_spike_2.wav", spike2)

# 3. neural_spike_3.wav (Burst Spike Train)
t = np.linspace(0, 0.5, int(SR * 0.5))
spike3 = (np.exp(-((t - 0.04)**2) / (2 * (0.0010**2))) - 0.4 * np.exp(-((t - 0.043)**2) / (2 * (0.003**2))))
spike3 += 0.9 * (np.exp(-((t - 0.060)**2) / (2 * (0.0011**2))) - 0.4 * np.exp(-((t - 0.064)**2) / (2 * (0.003**2))))
spike3 += 0.75 * (np.exp(-((t - 0.082)**2) / (2 * (0.0012**2))) - 0.4 * np.exp(-((t - 0.086)**2) / (2 * (0.0035**2))))
spike3 += 0.04 * (np.random.rand(len(t)) - 0.5) * np.exp(-t * 12)
save_wav("neural_spike_3.wav", spike3)

# 4. transformer_hum_1.wav (60Hz Industrial Core Loop - 4s)
dur = 4.0
t = np.linspace(0, dur, int(SR * dur), endpoint=False)
hum1_l = (
    1.0 * np.sin(2 * np.pi * 60 * t) +
    0.65 * np.sin(2 * np.pi * 120 * t + 0.2) +
    0.45 * np.sin(2 * np.pi * 180 * t + 0.4) +
    0.30 * np.sin(2 * np.pi * 240 * t + 0.1) +
    0.18 * np.sin(2 * np.pi * 360 * t + 0.5) +
    0.10 * np.sin(2 * np.pi * 480 * t)
)
hum1_r = (
    1.0 * np.sin(2 * np.pi * 60 * t + 0.05) +
    0.65 * np.sin(2 * np.pi * 120 * t + 0.25) +
    0.45 * np.sin(2 * np.pi * 180 * t + 0.35) +
    0.30 * np.sin(2 * np.pi * 240 * t + 0.15) +
    0.18 * np.sin(2 * np.pi * 360 * t + 0.45) +
    0.10 * np.sin(2 * np.pi * 480 * t + 0.1)
)
buzz = np.random.normal(0, 0.04, len(t))
hum1_l += buzz
hum1_r += np.random.normal(0, 0.04, len(t))
save_wav("transformer_hum_1.wav", hum1_l, hum1_r)

# 5. transformer_hum_2.wav (Electrical Substation 50Hz/100Hz + Corona - 4s)
t = np.linspace(0, dur, int(SR * dur), endpoint=False)
hum2_l = (
    1.0 * np.sin(2 * np.pi * 50 * t) +
    0.8 * np.sin(2 * np.pi * 100 * t + 0.3) +
    0.5 * np.sin(2 * np.pi * 150 * t + 0.6) +
    0.35 * np.sin(2 * np.pi * 250 * t) +
    0.2 * np.sin(2 * np.pi * 350 * t)
)
corona = (np.random.rand(len(t)) > 0.992) * (np.random.rand(len(t)) - 0.5) * 1.5
hum2_l += corona
hum2_r = hum2_l.copy() + (np.random.rand(len(t)) > 0.992) * (np.random.rand(len(t)) - 0.5) * 1.5
save_wav("transformer_hum_2.wav", hum2_l, hum2_r)

# 6. transformer_hum_3.wav (Deep Sub-Bass Grid Resonance - 4s)
t = np.linspace(0, dur, int(SR * dur), endpoint=False)
modulation = 0.85 + 0.15 * np.sin(2 * np.pi * 0.5 * t)
hum3_l = (
    1.2 * np.sin(2 * np.pi * 30 * t) +
    1.0 * np.sin(2 * np.pi * 60 * t) +
    0.4 * np.sin(2 * np.pi * 120 * t + 0.2)
) * modulation
hum3_r = (
    1.2 * np.sin(2 * np.pi * 30 * t + 0.1) +
    1.0 * np.sin(2 * np.pi * 60 * t + 0.15) +
    0.4 * np.sin(2 * np.pi * 120 * t + 0.35)
) * modulation
save_wav("transformer_hum_3.wav", hum3_l, hum3_r)

# 7. heartbeat_slow.wav (60 BPM Cinematic Cardiac Pulse - 4s)
dur = 4.0
t = np.linspace(0, dur, int(SR * dur))
hb_slow = np.zeros_like(t)
for beat_time in [0.2, 1.2, 2.2, 3.2]:
    dt1 = np.maximum(0, t - beat_time)
    s1 = np.sin(2 * np.pi * 42 * dt1) * np.exp(-((dt1 - 0.04)**2) / (2 * (0.035**2))) * (t >= beat_time)
    dt2 = np.maximum(0, t - (beat_time + 0.28))
    s2 = 0.7 * np.sin(2 * np.pi * 56 * dt2) * np.exp(-((dt2 - 0.03)**2) / (2 * (0.025**2))) * (t >= (beat_time + 0.28))
    hb_slow += s1 + s2
save_wav("heartbeat_slow.wav", hb_slow)

# 8. heartbeat_medium.wav (90 BPM Cinematic - 4s)
dur = 4.0
t = np.linspace(0, dur, int(SR * dur))
hb_med = np.zeros_like(t)
for beat_time in np.arange(0.1, 3.8, 0.667):
    dt1 = np.maximum(0, t - beat_time)
    s1 = np.sin(2 * np.pi * 48 * dt1) * np.exp(-((dt1 - 0.035)**2) / (2 * (0.030**2))) * (t >= beat_time)
    dt2 = np.maximum(0, t - (beat_time + 0.22))
    s2 = 0.75 * np.sin(2 * np.pi * 64 * dt2) * np.exp(-((dt2 - 0.025)**2) / (2 * (0.022**2))) * (t >= (beat_time + 0.22))
    hb_med += s1 + s2
save_wav("heartbeat_medium.wav", hb_med)

# 9. heartbeat_fast.wav (120 BPM Crisis - 4s)
dur = 4.0
t = np.linspace(0, dur, int(SR * dur))
hb_fast = np.zeros_like(t)
for beat_time in np.arange(0.05, 3.9, 0.5):
    dt1 = np.maximum(0, t - beat_time)
    s1 = np.sin(2 * np.pi * 55 * dt1) * np.exp(-((dt1 - 0.030)**2) / (2 * (0.025**2))) * (t >= beat_time)
    dt2 = np.maximum(0, t - (beat_time + 0.16))
    s2 = 0.8 * np.sin(2 * np.pi * 72 * dt2) * np.exp(-((dt2 - 0.022)**2) / (2 * (0.018**2))) * (t >= (beat_time + 0.16))
    hb_fast += s1 + s2
save_wav("heartbeat_fast.wav", hb_fast)

# 10. server_fan_clean.wav (Clean Turbofan Airflow Loop - 4s)
dur = 4.0
t = np.linspace(0, dur, int(SR * dur), endpoint=False)
noise = np.random.normal(0, 1.0, len(t))
b1 = 0.35 * np.sin(2 * np.pi * 180 * t)
b2 = 0.18 * np.sin(2 * np.pi * 360 * t + 0.2)
b3 = 0.08 * np.sin(2 * np.pi * 720 * t + 0.4)
fan_l = (noise * 0.4 + b1 + b2 + b3)
fan_r = (np.random.normal(0, 1.0, len(t)) * 0.4 + b1 + b2 + b3)
save_wav("server_fan_clean.wav", fan_l, fan_r)

# 11. keyboard_typing.wav (Tactile Mechanical Switches - 3.5s)
dur = 3.5
t = np.linspace(0, dur, int(SR * dur))
kb = np.zeros_like(t)
click_times = [0.15, 0.32, 0.48, 0.71, 0.92, 1.14, 1.30, 1.58, 1.85, 2.10, 2.38, 2.65, 2.92, 3.18]
for ct in click_times:
    dt = np.maximum(0, t - ct)
    active = (t >= ct) & (t < ct + 0.15)
    click = np.sin(2 * np.pi * 2400 * dt) * np.exp(-dt * 45) * active
    thud = 0.6 * np.sin(2 * np.pi * 180 * dt) * np.exp(-dt * 20) * active
    ping = 0.2 * np.sin(2 * np.pi * 4200 * dt) * np.exp(-dt * 30) * active
    kb += click + thud + ping
save_wav("keyboard_typing.wav", kb)

# 12. wind_turbine_whoosh.wav (Aerodynamic Rotor Whoosh - 3.5s)
dur = 3.5
t = np.linspace(0, dur, int(SR * dur))
env = np.exp(-((t - 1.75)**2) / (2 * (0.45**2)))
freq = 30 + 90 * env
whoosh = np.sin(2 * np.pi * freq * t) * env
whoosh += 0.3 * np.random.normal(0, 1, len(t)) * env
save_wav("wind_turbine_whoosh.wav", whoosh)

# 13. soldering_iron.wav (Rosin Sizzle & Thermal Crackle - 3.0s)
dur = 3.0
t = np.linspace(0, dur, int(SR * dur))
sizzle = (
    0.5 * (np.random.rand(len(t)) - 0.5) * np.sin(2 * np.pi * 3200 * t) +
    0.3 * (np.random.rand(len(t)) - 0.5) * np.sin(2 * np.pi * 5800 * t) +
    0.2 * (np.random.rand(len(t)) - 0.5) * np.sin(2 * np.pi * 8400 * t)
)
bursts = (np.random.rand(len(t)) > 0.996) * (np.random.rand(len(t)) - 0.5) * 2.0
solder = (sizzle + bursts) * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t))
save_wav("soldering_iron.wav", solder)

print("\nAll 13 audio files generated cleanly!")
