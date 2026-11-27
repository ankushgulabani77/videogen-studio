import json

with open(r"D:\videogen-studio\scratch\claude_fable_hardware\full_second_by_second_audit.json", "r", encoding="utf-8") as f:
    audit = json.load(f)

# 1. Cost sync audit
print("=== COST AUDIT ===")
cost_moments = [r for r in audit if r["is_cost_focused"]]
print(f"Total cost-focused seconds: {len(cost_moments)}")
for r in cost_moments:
    print(f"[{r['timestamp']} | F:{r['frame']:05d}] {r['scene']}")
    print(f"   VO: \"{r['spoken']}\"")
    print(f"   Visual: {r['visual']}")
    print(f"   Badge: {r['badge']}")
    print("-" * 50)

# 2. 4-Step Pattern Audit
print("\n=== 4-STEP PATTERN AUDIT ===")
pattern_moments = [r for r in audit if r["is_pattern"]]
print(f"Total 4-step pattern seconds: {len(pattern_moments)}")
steps_found = set()
for r in pattern_moments:
    steps_found.add(r['badge'])
    print(f"[{r['timestamp']} | F:{r['frame']:05d}] {r['badge']}")
    print(f"   VO: \"{r['spoken']}\"")
    print(f"   Visual: {r['visual']}")
    print("-" * 50)

print(f"Steps found: {steps_found}")
