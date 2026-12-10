/**
 * Your Mom's Most Repeated Line — make.fun bounty entry
 * Slug: u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7
 *
 * CANDIDATE POOL (18 candidates, all single-line direct quotes of a mom's
 * most repeated sentence; char/word/byte counts measured by script, see
 * TOURNAMENT.md):
 *  1. (22w/103c) Eat now, the rice is getting cold, and I did not cook for
 *     three hours so you could stare at your phone.
 *  2. (18w/98c) Hello? Are you eating? You sound thin. Come home, I made
 *     soup, your father already ate your share.
 *  3. (19w/97c) Take an umbrella, wear a jacket, and call me the second
 *     you get there — not tomorrow, the second.
 *  4. (20w/104c) Money does not grow on trees, and neither does the
 *     electricity you leave on in every room of this house.
 *  5. (17w/97c) Turn off that game. Your cousin finished medical school
 *     while you were still stuck on level nine.
 *  6. (19w/86c) WHERE ARE YOU. CALL ME BACK. I AM NOT ANGRY, I AM JUST
 *     WORRIED, AND YOUR RICE IS COLD.
 *  7. (22w/98c) Put on a jacket, you will catch cold, and do not tell me
 *     you are not cold when your lips are blue.
 *  8. (21w/116c) Finish your rice, every grain — your uncle walked two
 *     hours to school on an empty stomach and never complained once.
 *  9. (21w/107c) Did you eat? Did you sleep? Why is your voice like that?
 *     Come home this weekend, I already bought the fish.
 * 10. (24w/105c) Shoes off at the door, bag on the hook, wash your hands
 *     — I am not running a hotel, I am running a house.
 * 11. (22w/110c) Close the fridge, you are not paying the bill, and stop
 *     standing there with the door open like it is a museum.
 * 12. (22w/110c) Your sister finished her soup, ate your dumplings too,
 *     and you are still on your phone — eat, before I eat it.
 * 13. (22w/109c) Five dollars for bubble tea? In my day five dollars fed
 *     the whole family for a week, and we still had change.
 * 14. (22w/109c) If you studied half as much as you text your friends,
 *     you would already be a doctor, a lawyer, and a teacher.
 * 15. (20w/104c) It is past midnight, the whole street is asleep, and only
 *     my child is still awake arguing with a screen.
 * 16. (23w/117c) Child, eat more, you are skin and bones — your
 *     grandfather ate three bowls a day and built this house with his
 *     hands.
 * 17. (23w/112c) CALL WHEN YOU LAND. NO, TEXTING IS NOT CALLING. I AM
 *     WAITING BY THE PHONE, AND THE SOUP IS ALREADY ON THE TABLE.
 * 18. (18w/99c) Keys, wallet, phone — check them now, because I am not
 *     driving across town again like last Tuesday.
 *
 * ELIMINATION TOURNAMENT (judged in the judge brief's own order 1->5:
 * 1 on-topic mom's repeated sentence, 2 authenticity of her own words and
 * rhythm, 3 tied to one exact recurring moment, 4 only-your-mom detail
 * beats any-mom generic, 5 humour from the truth of growing up hearing it).
 * Full per-round reasons: TOURNAMENT.md.
 * Round 1 (criteria 4+5): #4, #6, #7, #8, #11, #15 out — generic mom
 *   lines any family could say, or flat endings with no exact detail.
 * Round 2: #1 beats #10, #2 beats #9, #18 beats #3, #5 beats #14,
 *   #12 beats #16, #17 beats #13.
 * Round 3: #12 beats #1, #2 beats #18, #17 beats #5.
 * Final: #17 beats #12 (three exact details vs two, caps text is the
 *   brief's own named form), then #2 beats #17: the phone-call rhythm
 *   ("Hello? Are you eating? You sound thin.") is a real mom's spoken
 *   rhythm, and "your father already ate your share" re-reads the whole
 *   line — she is urging you home for soup that is already gone.
 * R4 re-check of the final (see TOURNAMENT.md, "决赛裁决加固说明"):
 *   criterion 2 decides before criterion 4 — #2's spoken call-opening
 *   rhythm (greeting question, concern question, diagnosis) against
 *   #17's all-caps text read aloud as shouting; the brief itself files
 *   all-caps texting under criterion 4's detail inventory, not
 *   criterion 2's rhythm. Criterion 4 is 3 details (#17) vs 2 (#2), a
 *   one-detail gap, not "much more", so it does not override the
 *   criterion 2 decision. Champion unchanged.
 *
 * CHAMPION (entry): #2
 * RUNNER-UP:        #17 — "CALL WHEN YOU LAND. NO, TEXTING IS NOT CALLING.
 *                   I AM WAITING BY THE PHONE, AND THE SOUP IS ALREADY ON
 *                   THE TABLE."
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Hello? Are you eating? You sound thin. Come home, I made soup, your father already ate your share.";

// R4 revision: pin the entry byte-for-byte to the tournament champion.
// The anchor gates below guard the line's parts; this pin guards the whole
// line, so a future edit cannot silently swap the champion while keeping
// the anchors. The champion text itself is unchanged (98 chars, 18 words).
const CHAMPION: string =
  "Hello? Are you eating? You sound thin. Come home, I made soup, your father already ate your share.";

// Regression guards for the current champion entry: the entry must stay
// anchored in the phone-call opening, the soup, and the father — the two
// only-this-family details — so a future edit cannot drift into a generic
// mom line. All three sets use words the champion line actually contains.
const PHONE_ANCHORS: readonly string[] = ["Hello?", "Are you eating?"];
const SOUP_ANCHORS: readonly string[] = ["soup"];
const FAMILY_ANCHORS: readonly string[] = ["your father"];
// The kicker is the whole win (judge criterion 5): "your father already ate
// your share" re-reads the invitation home — the soup is already gone.
// Guard it explicitly so no future edit can keep the setup and drop the
// landing. (Round-2 revision: added after the first full write.)
const LANDING_ANCHORS: readonly string[] = ["already ate your share"];

function gate(entry: string): void {
  const chars: number = entry.length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry !== CHAMPION) {
    throw new Error(
      "gate fail: entry is not the tournament champion line (byte-exact)",
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 200) {
    throw new Error(`gate fail: char count ${chars} outside 1-200`);
  }
  const lower: string = entry.toLowerCase();
  if (!PHONE_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no phone-call opening anchor (Hello?/Are you eating?)",
    );
  }
  if (!SOUP_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error("gate fail: entry has no soup anchor");
  }
  if (!FAMILY_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error("gate fail: entry has no father detail anchor");
  }
  if (!LANDING_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry lost its landing line (already ate your share)",
    );
  }
}

gate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
