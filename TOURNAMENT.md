# TOURNAMENT.md — 候选池淘汰赛记录（Your Mom's Most Repeated Line）

评委 brief 顺位（RULES.txt 原文）：1 在题、妈妈重复最多的一句话 → 2 真实感（她自己的词与节奏）→ 3 绑死确切重复时刻（吃饭/电话/出门/钱/学习）→ 4 只此一家的确切细节胜过泛泛 caring → 5 笑点来自从小听到大的真实。
判定规则：按顺位找第一个有差异的准则定胜负，除非后一准则差异大得多。无平局，margin 1–5。
字符/词/字节数全部由 node 脚本实测（`candidates-measure.mjs` 输出），非眼估；全部 18 条均在 1–200 字符门内、单行、无换行。

## 候选池（18 条）

| # | 字符 | 词 | 字节 | 候选行 |
|---|---|---|---|---|
| 1 | 103 | 22 | 103 | Eat now, the rice is getting cold, and I did not cook for three hours so you could stare at your phone. |
| 2 | 98 | 18 | 98 | Hello? Are you eating? You sound thin. Come home, I made soup, your father already ate your share. |
| 3 | 97 | 19 | 99 | Take an umbrella, wear a jacket, and call me the second you get there — not tomorrow, the second. |
| 4 | 104 | 20 | 104 | Money does not grow on trees, and neither does the electricity you leave on in every room of this house. |
| 5 | 97 | 17 | 97 | Turn off that game. Your cousin finished medical school while you were still stuck on level nine. |
| 6 | 86 | 19 | 86 | WHERE ARE YOU. CALL ME BACK. I AM NOT ANGRY, I AM JUST WORRIED, AND YOUR RICE IS COLD. |
| 7 | 98 | 22 | 98 | Put on a jacket, you will catch cold, and do not tell me you are not cold when your lips are blue. |
| 8 | 116 | 21 | 118 | Finish your rice, every grain — your uncle walked two hours to school on an empty stomach and never complained once. |
| 9 | 107 | 21 | 107 | Did you eat? Did you sleep? Why is your voice like that? Come home this weekend, I already bought the fish. |
| 10 | 105 | 24 | 107 | Shoes off at the door, bag on the hook, wash your hands — I am not running a hotel, I am running a house. |
| 11 | 110 | 22 | 110 | Close the fridge, you are not paying the bill, and stop standing there with the door open like it is a museum. |
| 12 | 110 | 22 | 112 | Your sister finished her soup, ate your dumplings too, and you are still on your phone — eat, before I eat it. |
| 13 | 109 | 22 | 109 | Five dollars for bubble tea? In my day five dollars fed the whole family for a week, and we still had change. |
| 14 | 109 | 22 | 109 | If you studied half as much as you text your friends, you would already be a doctor, a lawyer, and a teacher. |
| 15 | 104 | 20 | 104 | It is past midnight, the whole street is asleep, and only my child is still awake arguing with a screen. |
| 16 | 117 | 23 | 119 | Child, eat more, you are skin and bones — your grandfather ate three bowls a day and built this house with his hands. |
| 17 | 112 | 23 | 112 | CALL WHEN YOU LAND. NO, TEXTING IS NOT CALLING. I AM WAITING BY THE PHONE, AND THE SOUP IS ALREADY ON THE TABLE. |
| 18 | 99 | 18 | 101 | Keys, wallet, phone — check them now, because I am not driving across town again like last Tuesday. |

## 第 1 轮：准则 4（只此一家 vs 泛泛句）+ 准则 5（笑点是否落地）—— 淘汰 6 条，剩 12 条

- #4 OUT：开局即 "Money does not grow on trees"——全世界妈妈都会说的泛泛句，准则 4 明文判负；后半句电费也只是同一泛泛的续写。
- #6 OUT：全大写是 brief 点名的形态，但内容 "I AM NOT ANGRY, I AM JUST WORRIED" 是任何妈妈都会发的短信，无只此一家的细节，准则 4；且无结尾一击，准则 5。
- #7 OUT：穿外套/别感冒是通用叮嘱，"lips are blue" 是通用画面，无具体人名/食物/数字，准则 4。
- #8 OUT："uncle walked two hours to school on an empty stomach" 是代际忆苦的陈词滥调，任何家庭都能套用，准则 4；结尾 "never complained once" 是平铺道德收束，准则 5。
- #11 OUT：关冰箱/电费是通用唠叨，"like it is a museum" 是温和比喻而非反转，准则 4/5。
- #15 OUT：午夜/全街都睡了/孩子还在玩屏，是通用时代抱怨，无确切细节（无食物、无人名、无数字），准则 4。

剩：#1, #2, #3, #5, #9, #10, #12, #13, #14, #16, #17, #18。

## 第 2 轮：捉对，按 brief 顺位 —— 淘汰 6 条，剩 6 条

- #1 vs #10：准则 4——#1 的 "did not cook for three hours" 是具体 grievance + 手机一击；#10 的 "I am not running a hotel" 是人人会说的现成 idiom。#1 胜，#10 OUT。
- #2 vs #9：同为电话开头；准则 5——#2 的 "your father already ate your share" 是具体又好笑的结尾一击；#9 的 "I already bought the fish" 温暖但只是陈述，笑点弱一档。#2 胜，#9 OUT。
- #3 vs #18：同为出门时刻；准则 4——#18 的 "like last Tuesday" 是只此一家的回调（上周二真发生过）；#3 的 "not tomorrow, the second" 只是语气加重。#18 胜，#3 OUT。
- #5 vs #14：同为学习时刻；准则 4——#5 的 "cousin finished medical school / level nine" 是具体人名成就 + 具体游戏等级；#14 的 doctor-lawyer-teacher 三连是通用清单。#5 胜，#14 OUT。
- #12 vs #16：同为饭桌时刻；准则 5——#12 的 "eat, before I eat it" 是正在发生的饭桌威胁；#16 的 "built this house with his hands" 是通用祖辈功绩。#12 胜，#16 OUT。
- #13 vs #17：准则 4——#17 三个确切细节叠加（落地来电 + "texting is not calling" + 汤已上桌），且全大写是 brief 点名的形态；#13 只有一个数字细节（five dollars / bubble tea）。#17 胜，#13 OUT（#13 随后记为季军候选，见下）。

剩：#1, #2, #5, #12, #17, #18。

## 第 3 轮：捉对 —— 淘汰 3 条，剩 3 条

- #1 vs #12：同为饭桌；准则 5——#12 的 "eat, before I eat it" 把威胁落在当下这一秒；#1 的 "did not cook for three hours" 是抱怨，笑点弱一档。#12 胜，#1 OUT。
- #2 vs #18：准则 3——电话是重复频率最高的时刻（每次来电都开头），高于出门检查；准则 5——"father already ate your share" 比 "last Tuesday" 的回调更具体、更好笑。#2 胜，#18 OUT。
- #5 vs #17：准则 4——#17 的全大写短信形态是 brief 原文点名的三种细节形态之一，评委逐条核对时直接命中；#5 的表哥/九级虽具体，但仍是"别人家孩子"类通用结构。#17 胜，#5 OUT。

剩：#2, #12, #17。

## 决赛：#2 vs #12 vs #17

- #12 vs #17：准则 4——#17 三个细节（落地、"texting is not calling"、汤已上桌）多于 #12 的两个（姐姐、饺子）；准则 2——#17 的全大写节奏就是妈妈发短信的真实节奏。#17 胜 #12。
- #2 vs #17：准则 1/3 平（都在题：电话开头 vs 落地短信，都是确切重复时刻）；准则 2——#2 胜且差距明显："Hello? Are you eating? You sound thin." 是真妈妈打电话的口语节奏（问候-追问-诊断三拍），#17 全大写作为"说的话"读起来是喊叫，口语节奏弱一档；准则 4——#2 两个细节（汤、爸爸吃了你的份）少于 #17 的三个细节（落地、"texting is not calling"、汤已上桌），#17 领先一个细节；准则 5——#2 的结尾 "your father already ate your share" 让整句重读（她不是在催你回家吃饭，饭已经没了），比 #17 的 "soup is already on the table" 反转更深。**#2 胜 #17**。

### 决赛裁决加固说明（R4 复核，2026-12-10）

R3 指出决赛裁决"自洽但可争议"（M2），R4 逐字复核决赛两行后维持 #2 夺冠，冠军不换。复核按 brief 顺位逐条如下：

- 准则 1 平：两行都在题，都是妈妈重复的一句话、单行直接引语。
- 准则 2——#2 胜，差异真实存在：#2 是说出口的电话开场白，"Hello? Are you eating? You sound thin." 是问候提问—关心提问—诊断三拍口语节奏，句长有变化（1 词 / 3 词 / 3 词），疑问转陈述，像真妈妈每次来电的开头；#17 是全大写短信，念出来是喊叫，四句命令/陈述份量均匀、节奏扁平。关键一点：brief 把"全大写短信"列在准则 4 的细节清单里（"the one she texts in all caps"），即全大写归准则 4 管，不归准则 2 的"她自己的词与节奏"管；若把全大写同时算进准则 2，就是把同一形态在两条准则下重复计分。差距约 margin 2（真实但不压倒），#17 仍是真妈妈的短信口吻，不是准则 2 不及格。
- 准则 3——#2 不弱于 #17，且略占优：#2 绑死"每次来电开头"，#17 绑死"落地时刻"；两者都是确切重复时刻，但来电开头每次通话都重复，比偶尔才有的落地更贴合"重复一万遍"。此条只作支撑，不作胜负手。
- 准则 4——#17 胜，3 个细节 > #2 的 2 个。R2 决赛原文"大体相当"有误，此处订正。但 brief 的判定规则是"按顺位找第一个有差异的准则定胜负，除非后一准则差异大得多"：准则 2 已先分出胜负，准则 4 只差一个细节，不构成"大得多"，不能翻盘。
- 准则 5——#2 胜（"your father already ate your share" 反转全句，饭已没了；#17 的"汤已上桌"只是陈述），未进入胜负手，仅作佐证。
- 结论：维持 #2 为冠军，#17 为亚军。残余风险如实记录：若评委把全大写短信本身当作妈妈的"说话节奏"（即把准则 4 的形态误读进准则 2），准则 2 的差距可能被抹平，准则 4 的 3>2 会翻盘——这是评委解读风险，不是本裁决的错误；按 brief 原文的分类，全大写归准则 4，该解读不成立于 brief 字面。

## 冠军行

> Hello? Are you eating? You sound thin. Come home, I made soup, your father already ate your share.

- 字符数（脚本实测）：98 字符，门内（1–200）。
- 词数（脚本实测）：18 词；字节：98。
- 逐条覆盖核查：准则 1——妈妈每次电话开头重复的一句话，直接引语，单行 ✓；准则 2——"Hello? Are you eating? You sound thin." 三拍口语节奏，像真妈妈说了一万遍 ✓；准则 3——绑死电话时刻（每次来电开头）✓；准则 4——两个只此一家的细节：她做的汤、爸爸已经吃了你的份，泛泛的 caring 句无法匹配 ✓；准则 5——结尾 "your father already ate your share" 让整句重读时更好笑（催回家吃饭，饭已没了）✓。
- 亚军：#17 "CALL WHEN YOU LAND. NO, TEXTING IS NOT CALLING. I AM WAITING BY THE PHONE, AND THE SOUP IS ALREADY ON THE TABLE."（112 字符）——决赛惜败，准则 2 口语节奏一档之差。
- 季军候选：#13 "Five dollars for bubble tea? In my day five dollars fed the whole family for a week, and we still had change."（109 字符）——第 2 轮惜败于亚军，钱时刻 + 确切数字 $5，代际反差强。
