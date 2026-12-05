# Strategy

## The angle

The poem is built on one counter-intuitive idea: an apology that gets *shorter* every year instead of braver. The speaker opens the same draft note on his father's birthday — three paragraphs the first year, two the second, one line this year ("Happy birthday, Dad") — and still cannot send it. Shrinking the message while the fear stays the same size is the whole emotional argument: the reader watches a real draft decay year by year. Free verse fits because the speaker is not performing a poem — he is thinking aloud in a notes app — and concrete detail is chosen over explanation on purpose: the poem never says "I feel guilty" or "I miss you", it shows the cursor, the door, and the shrinking draft, so the feeling lands without being labelled.

## How the poem meets the judging criteria

1. **A poem about the last message never sent.** The draft itself is the subject — the poem lives inside the note, the blinking cursor, and the act of closing it unsent.
2. **Strength of feeling.** Shown through behaviour, not named: rewriting, deleting, telling himself the silence keeps them safe. The final image — a phone that never rings, keeping a name like a lighthouse that forgot how to shine — carries the grief the speaker cannot say out loud.
3. **Craft and imagery.** Concrete, lived details do the work: the slammed door, words chosen like knives and meant like bandages, the cursor eating the hours, a year folding itself into a pocket.
4. **Rhythm and language.** Free verse with short, plainspoken lines and a steady yearly cadence (first year / second year / this year), so the poem sounds like thinking aloud rather than performing.
5. **Originality.** Most unsent-message poems grow more dramatic with time; this one does the opposite — the message erodes, and the fear of the speaker's own voice is the real confession.

## How the program works

`main.ts` holds the poem as a single string and writes it to `entry.txt` inside the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). No network, no dependencies, no randomness — the output is deterministic, so the poem the judges read is exactly the poem written.
