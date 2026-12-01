# 🎓 teaching-scaffold · DSH Skill (Teaching Scaffold)

[![license](https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-blue.svg)](LICENSE)
[![Chinese](https://img.shields.io/badge/README-中文-blue.svg)](README.md)

> Make AI a real teacher: **define symbols first → teach prerequisites first → derive every step (no skipped b between a→c) → predict students' sticking points and answer them before they ask.**
> Author: **千萱 (Qianxuan)** · GitHub: [@Qianxuan0222](https://github.com/Qianxuan0222)

## Why

Most AI explanations suffer from two flaws: **symbols used before being defined**, and **skipped steps (a→c without b)**.
Students lack not conclusions, but the "unknown unknowns": prerequisites, intermediate steps, and common mistakes.
**That is exactly the teacher's job — predict and remove those sticking points in advance.**

## Before / After

❌ **Before** — "N=8, write the three representations of the exchange permutation E." (E and bit numbering were never taught.)

✅ **After (this skill)** — define E (flip bit 0, the rightmost bit) → teach 3-bit numbering (b₂b₁b₀, weights 4/2/1) → full 0~7 table → cycle notation (0 1)(2 3)(4 5)(6 7) → functional form E(b₂b₁b₀)=b₂b₁¬b₀ → common mistake (bit 0 is the rightmost, flipping the leftmost is Cube2).

## The 7 rules

1. 🔤 **Symbols first** — define every symbol/unit before first use;
2. 🧱 **Prerequisites first** — list "what you need to know" and teach missing items;
3. 🪜 **No skipped steps** — write b between a and c; each step: what → why → result;
4. 📊 **Full enumeration** — complete tables, never "and so on";
5. 🎯 **Worked example** — full example → faded variant → self-explanation prompt;
6. ⚠️ **Common mistakes** — at least one "易错" callout per section;
7. 💬 **Predict doubts** — ask before each step: does the student know this symbol / is this a skip / where will they get stuck.

Every section ships with ≥2 "students often ask" Q&As and ≥1 "typical mistake" counter-example; a **zero-basis student walkthrough** is required before publishing.

## Install (DSH)

```bash
~/.dsh/skills/teaching-scaffold/SKILL.md
```

## License

© 2026 千萱 (Qianxuan0222) · [CC BY-NC-SA 4.0](LICENSE)
Attribution required · Non-commercial · Share alike.
