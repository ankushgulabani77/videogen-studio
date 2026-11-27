import asyncio
import edge_tts
import os
import subprocess

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "+3%"

SCENES = [
    {
        "id": "vo_act3_scene1_cost_crisis",
        "text": "The games industry has come down from the artificial highs of the pandemic and zero interest rates. In their wake sits a brutal economic hangover. While Microsoft completed its sixty nine billion dollar acquisition of Activision Blizzard, development costs for high fidelity blockbusters quietly quadrupled. But production output collapsed. Across the industry, more than thirty thousand developers were laid off in just three years as studios realized that mediocre releases are no longer survivable."
    },
    {
        "id": "vo_act3_scene2_nuclear_wager",
        "text": "Crushing production budgets have cleaved the entire entertainment sector in two. One path is retreat: developing smaller, lower risk titles with tighter scope. The other is the nuclear wager: staking the entire balance sheet of a corporation on a single household superpower. Grand Theft Auto Six is the ultimate manifestation of that wager. A cultural singularity so immense that it draws in millions who have not touched a game console in over a decade."
    },
    {
        "id": "vo_act3_scene3_attention_blackhole",
        "text": "That cultural pull creates an unprecedented economic blast radius. The console software market represents nearly thirty percent of all video game spending. While Sony and Microsoft pray GTA Six drives hardware upgrades, rival publishers are paralyzed by fear. There are only twenty four hours in a day, and competing titles risk having their launches completely starved of attention. Across the board, major publishers are fleeing the calendar, pulling releases months forward or delaying them deep into twenty twenty seven."
    },
    {
        "id": "vo_act3_scene4_infinite_cash_engine",
        "text": "Treating Grand Theft Auto Six as a traditional launch misses the entire architecture of Rockstar's empire. The game that arrives in twenty twenty six is merely the entry ticket. The real long term economic titan arrives a year later with multiplayer. For thirteen consecutive years, GTA Online generated half a billion dollars in pure profit annually like clockwork. That is why Take Two could afford twelve years of uncompromising development."
    },
    {
        "id": "vo_act3_scene5_final_verdict",
        "text": "Grand Theft Auto Six is more than entertainment. It is a two billion dollar stress test on modern creative capitalism. If it succeeds, Rockstar proves that uncompromising artistic obsession still commands the world's attention. If it stumbles, it exposes the structural limits of an industry running out of runway. The curtain rises on Leonida. And the world is watching."
    }
]

async def generate_scene(scene):
    raw_mp3 = f"scratch/gta6/{scene['id']}_raw.mp3"
    norm_wav = f"public/gta6/assets/audio/{scene['id']}.wav"
    
    print(f"Generating {scene['id']}...")
    communicate = edge_tts.Communicate(scene['text'], VOICE, rate=RATE)
    await communicate.save(raw_mp3)
    
    # Broadcast standard: normalize strictly to -14.0 LUFS 48kHz stereo WAV
    subprocess.run([
        'ffmpeg', '-i', raw_mp3,
        '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7',
        '-ar', '48000', '-ac', '2',
        norm_wav, '-y'
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    # Probe duration
    res = subprocess.run([
        'ffprobe', '-v', 'error', '-show_entries', 'format=duration',
        '-of', 'default=noprint_wrappers=1:nokey=1', norm_wav
    ], capture_output=True, text=True)
    dur = float(res.stdout.strip())
    frames = int(round(dur * 30))
    print(f"-> {scene['id']}: {dur:.2f}s ({frames} frames @ 30fps)")

async def main():
    os.makedirs('scratch/gta6', exist_ok=True)
    os.makedirs('public/gta6/assets/audio', exist_ok=True)
    for sc in SCENES:
        await generate_scene(sc)
    print("All Act 3 VO tracks generated and normalized successfully!")

if __name__ == "__main__":
    asyncio.run(main())
