import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Every year, on your birthday, I open the same note.
"I'm sorry" — then I stop, because sorry
is a door I keep painting shut.
The first year it was three paragraphs: the fight,
the slammed door, the words I chose like knives
and meant like bandages.
The second year, two.
This year it is one line — "Happy birthday, Dad" —
and even that sits there, blinking,
while the cursor eats the hours.
I tell myself you'll read it wrong.
I tell myself the silence keeps us both safe.
But the truth is simpler, and worse:
I am afraid of the sound my own voice makes
when it says the thing it should have said
before the years learned to walk without me.
So I close the note. Unsent.
Another year folds itself into my pocket,
and somewhere, a phone that never rings
keeps your name like a lighthouse
that forgot how to shine.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
