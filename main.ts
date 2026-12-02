// Entry for make.fun competition:
// "The Worst Excuse for Replying k to a Three-Paragraph Message"
//
// The program writes one fixed one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). No network, no input, standard library only.
//
// Candidate shortlist (judged on: funny one-line excuse about replying "k" to a
// three-paragraph message; sharper comic payoff; specific concrete detail;
// vivid scene; punchline landing on the final beat):
//  1. "My phone autocorrected 'I read every word and I'm thinking about it' into k."
//  2. "I read all three paragraphs twice, then my thumb slipped and hit send on the only letter I hadn't typed."
//  3. "I was mid-reply when my cat sat on my phone and typed the most honest thing I've ever said: k."
//  4. "I spent twenty minutes drafting a reply, then my battery died at 1% and the phone sent k as its dying wish."
//  5. "I read your three paragraphs out loud to my goldfish and he just blinked, so I passed his verdict along: k."
//  6. "My therapist said to stop overthinking my texts, so I took it literally and replied with the smallest possible letter."
//  7. "I tried to send a voice note but sneezed mid-sentence and the phone transcribed the whole thing as k."
//  8. "I was three paragraphs deep in my feelings when the bus hit a pothole and my thumb chose violence: k."
//  9. "I wrote you a whole essay back, then autocorrect ate it and left only the letter k standing."
// 10. "I read it during my job interview, panicked, and replied the way my brain replies to everything under pressure: k."
// 11. "I read all three paragraphs while stuck in an elevator and k was the only letter that fit through the bars."
// 12. "My grandma taught me that if you can't say something nice, say as little as possible, so: k."
// 13. "I dictated a heartfelt reply to Siri while driving and she heard every word, considered it, and sent k."
// 14. "I read your message three times, cried once, and then my toddler grabbed the phone and replied on my behalf: k."
// 15. "I was going to reply properly but then I remembered I left the stove on and k was all I could manage before running."
// 16. "My phone fell in the toilet mid-reply and k was the last gasp of a drowning keyboard."
// 17. "I read it on my smartwatch while swimming and k was the only letter my wet finger could hit."
// 18. "I spent an hour composing the perfect response, then my dog ate my phone and left me with k."
// 19. "I read all three paragraphs twice, felt everything, and replied k because my brain only had one letter left in it."
// 20. "I dictated a three-paragraph reply to Siri and she listened to all of it, nodded, and sent k."
//
// Picked: #20, revised — "nodded along" tightens the beat so the twist (she heard
// every word and still sent k) lands harder on the final word.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I dictated a three-paragraph reply to Siri and she heard every word, nodded along, and sent k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
