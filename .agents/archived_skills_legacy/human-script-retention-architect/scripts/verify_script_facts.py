#!/usr/bin/env python3
"""
verify_script_facts.py
-----------------------
Automated script auditor for Dreams Untold YouTube documentaries.
Audits scripts for:
1. Historical / temporal risk keywords ('decade', 'years ago', etc.) to prevent AI hallucinations.
2. Contraction density (flags robotic uncontracted phrases like 'it is', 'does not').
3. Sentence length / spoken beat rhythm (flags sentences > 18 words).
4. Calculates a Human Spoken Index (0 - 100).
"""

import sys
import os
import re
import argparse

if sys.stdout.encoding and sys.stdout.encoding.lower() != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    except Exception:
        pass

TEMPORAL_RISK_WORDS = [
    'decade', 'decades', 'fifty years', 'forty years', 'thirty years', 
    'twenty years', 'century', 'ancient', 'ago', 'in the past', 'historically'
]

UNCONTRACTED_PHRASES = [
    (r'\bit is\b', "it's"),
    (r'\bdoes not\b', "doesn't"),
    (r'\bcannot\b', "can't"),
    (r'\bthey have\b', "they've"),
    (r'\bwe will\b', "we'll"),
    (r'\bthere is\b', "there's"),
    (r'\bwe have\b', "we've"),
    (r'\byou are\b', "you're"),
    (r'\bthat is\b', "that's"),
    (r'\bdo not\b', "don't"),
]

CONVERSATIONAL_SIGNPOSTS = [
    'think about', 'watch what happens', 'now why does', 'here is the problem',
    "here's the problem", 'tell me if', 'now let\'s', "here's why", "honestly",
    'the second you', 'take a look'
]

def audit_text(text: str, filename: str = "Script"):
    print(f"\n{'='*70}")
    print(f"AUDITING: {filename}")
    print(f"{'='*70}")
    
    # Clean up
    paragraphs = [p.strip() for p in text.split('\n') if p.strip()]
    full_text = ' '.join(paragraphs)
    words = full_text.split()
    word_count = len(words)
    
    # 1. Temporal Risk Scan
    print("\n[1] TEMPORAL & HISTORICAL RISK KEYWORDS:")
    risk_found = 0
    for kw in TEMPORAL_RISK_WORDS:
        matches = list(re.finditer(rf'\b{kw}\b', full_text, re.IGNORECASE))
        for m in matches:
            risk_found += 1
            start = max(0, m.start() - 35)
            end = min(len(full_text), m.end() + 35)
            snippet = full_text[start:end].replace('\n', ' ')
            print(f"  [WARN] POTENTIAL RISK '{kw}': ...{snippet}...")
            
    if risk_found == 0:
        print("  [PASS] Zero temporal risk keywords detected.")
    else:
        print(f"  [INFO] Found {risk_found} temporal references. Verify each refers to software history (Fortran, C, Chromium) and NOT AI.")

    # 2. Uncontracted Phrase Scan
    print("\n[2] UNCONTRACTED ROBOTIC PHRASES (Should use contractions):")
    uncontracted_found = 0
    for pattern, replacement in UNCONTRACTED_PHRASES:
        matches = list(re.finditer(pattern, full_text, re.IGNORECASE))
        for m in matches:
            uncontracted_found += 1
            start = max(0, m.start() - 25)
            end = min(len(full_text), m.end() + 25)
            snippet = full_text[start:end].replace('\n', ' ')
            matched_str = m.group(0)
            print(f"  [ROBOTIC] '{matched_str}' -> Prefer '{replacement}': ...{snippet}...")
            
    if uncontracted_found == 0:
        print("  [PASS] 100% natural contraction density.")

    # 3. Sentence Length Audit (5-to-8 Word Spoken Beat Standard)
    print("\n[3] SENTENCE LENGTH AUDIT (Spoken Beat Cadence):")
    sentences = re.split(r'[.!?]+', full_text)
    sentences = [s.strip() for s in sentences if s.strip()]
    
    long_sentences = []
    total_sentence_words = 0
    for s in sentences:
        swords = len(s.split())
        total_sentence_words += swords
        if swords > 18:
            long_sentences.append((swords, s))
            
    avg_sentence_len = total_sentence_words / max(1, len(sentences))
    print(f"  Average sentence length: {avg_sentence_len:.1f} words (Target: 8 - 14 words)")
    
    if long_sentences:
        print(f"  [INFO] Found {len(long_sentences)} long sentences (>18 words). Consider breaking into 5-8 word spoken beats:")
        for wlen, s in long_sentences[:5]:
            print(f"    - [{wlen} words]: \"{s[:80]}...\"")
    else:
        print("  [PASS] All sentences fit natural human breath rhythm.")

    # 4. Conversational Signposts Scan
    print("\n[4] CONVERSATIONAL CREATOR SIGNPOSTS:")
    signposts_found = 0
    for sp in CONVERSATIONAL_SIGNPOSTS:
        if sp.lower() in full_text.lower():
            signposts_found += 1
            print(f"  [HUMAN TURN] Found conversational turn: \"{sp}\"")
            
    # 5. Score Calculation
    score = 100
    score -= min(30, uncontracted_found * 3)
    score -= min(25, len(long_sentences) * 2)
    if avg_sentence_len > 16:
        score -= 15
    if signposts_found < 2:
        score -= 15
        
    print(f"\n{'='*70}")
    print(f"HUMAN SPOKEN INDEX SCORE: {score}/100")
    if score >= 85:
        print("GRADE: S-TIER HUMAN CONVERSATIONAL (Broadcast Ready)")
    elif score >= 70:
        print("GRADE: B-TIER (Acceptable, minor tweaks recommended)")
    else:
        print("GRADE: C-TIER ROBOTIC TEXTBOOK (Needs human rewrite)")
    print(f"{'='*70}\n")
    return score

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description="Audit script for fact accuracy and human spoken rhythm.")
    parser.add_argument("file", help="Path to text or JSON script file")
    args = parser.parse_args()
    
    if not os.path.exists(args.file):
        print(f"File not found: {args.file}")
        sys.exit(1)
        
    with open(args.file, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
        
    audit_text(content, filename=os.path.basename(args.file))
