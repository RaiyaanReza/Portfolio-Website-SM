# Page copy

The words for all nine pages, in the order a visitor reads them, matched to the Figma design on 28 December 2026.

[Square brackets] mark facts that only Sanjana or Raiyan can give. A bracketed line never appears on the live site.

## How the story flows

Threads always come in the same order: small models, grounded retrieval, visual reasoning. The site says “we” for the paper work and “I” for Sanjana’s own part.

## Home

Header: Sanjana Maria · Research · Experience · About · CV · Contact

### Banner

- Status line: Open to PhD positions and ML roles
- Name: Sanjana Aktar Maria
- Headline: Making AI work for Bengali
- Under it: I work on small models, retrieval and visual reasoning, and I look for where they fail.
- Buttons: Read the research · See what I build
- Words around the banner: Education, Agriculture, Geometry

### Three questions I work on

Line under the heading: Each question leads to the papers that answer it.

| Card | Question | Papers on the card |
|---|---|---|
| Small models | Can a model under 1B parameters tutor a learner offline? | TRACE-BN (Accepted) |
| Grounded retrieval | Why does retrieval fail on everyday Bengali questions? | Where Does Retrieval Fail? (Preprint), Beyond Chunking (Published), KrishokTech (Under review) |
| Visual reasoning | Does a model read the diagram, or only the words? | ChitraMiti (Preprint) |

### Research map

Line under the heading: Tap a thread to see its methods and papers.

| Thread | Methods | Papers |
|---|---|---|
| Small models | LoRA, 4-bit | TRACE-BN |
| Grounded retrieval | BM25, dense search, field-aware index, answer checks | Where Does Retrieval Fail?, Beyond Chunking, KrishokTech |
| Visual reasoning | Vision-language model tests | ChitraMiti |

### What I build

One build goes on the site: KrishokTech, the capstone. The papers carry the rest.

| Card | Main line | Small line | Link |
|---|---|---|---|
| KrishokTech · my capstone | Farm advice that knows when to refer | ask → check → answer or refer · 2nd runner-up, ACM ECE Capstone 2026 | Open prototype, Code, Read the story |

### Experience and awards

- Timeline: Teaching assistant (Sep 2024), AI trainee at Nippon AI Dojo (Sep 2025), teaching assistant in ECE (Sep 2026)
- Awards: 2nd runner-up (ACM ECE Capstone 2026, among 200+ teams) · Finalist (SOLVIO AI Hackathon 2025, among 538 teams) · Champion (CyberFrames 2026, first of 183 teams)
- Link: See all experience

### What I am looking for

- Line: PhD positions and ML roles
- Email with a Copy button: sanjana.maria@northsouth.edu
- Button: Download CV

### Footer, on every page

PhD positions and ML roles, a large email address, then Google Scholar · LinkedIn · GitHub.

© [current year] Sanjana Aktar Maria · AI for Bengali

## Research page

- Small line above: Small models · Grounded retrieval · Visual reasoning
- Heading: Research
- Line: Five papers on three questions. Each page says what we found, where it fails and what I did. (Until every paper has its “My part” lines, the site says “what we found and where it fails”.)
- Three summary cards, one per thread: its name, number of papers and question
- Filters: All, Small models, Grounded retrieval, Visual reasoning; Published, Accepted, Under review, Preprint

Rows go in this order. Each row also shows the full title and authors from its page below, and “Second author”.

| Row | One line | Status shown |
|---|---|---|
| TRACE-BN | Teaching a 0.6B model to tutor English to Bangla speakers | Accepted · IEEE CSDE 2026 |
| Where Does Retrieval Fail? | One average score hides where search breaks | Preprint · arXiv |
| Beyond Chunking | Whole records beat chunks in Bengali agent memory | Published · NORA 2026 |
| KrishokTech | A farm advisor that checks before it answers | Under review · EACL 2027 |
| ChitraMiti | Does a model read the diagram, or only the words? | Preprint · arXiv |

## TRACE-BN page

Headline: Can a 0.6B model tutor English offline?

Paper: TRACE-BN: Transferring Bangla-English Tutoring Behavior to a Sub-1B Offline Language Model

Tags: Small models · Accepted · IEEE CSDE 2026

Authors: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Mohammad Tushar Abdullah, Asfee Bhuiyan Leen, Sumaiya Tabassum Nimi

Buttons: Paper · Data and code

### In one minute

- Problem: Learning English takes more than a translation. A Bangla speaker also needs grammar notes, likely mistakes and practice.
- What we did: A larger model wrote the tutoring examples, and 4,099 passed our checks. We trained a small one, Qwen3-0.6B, on them.
- What we found: Answers that keep the tutoring format rose from 85.4% to 95.8%.

### Why it matters

A model this small can run offline, so a learner does not need a connection.

### How it works

- Write examples. A larger teacher model (Gemini 3.5 Flash Lite) answers in seven parts: word meanings, literal translation, natural translation, grammar notes, a common mistake, a practice question and its answer.
- Clean them. Broken and near-duplicate examples are removed (4,450 down to 4,099).
- Train. The small model learns from 3,667 examples in a compressed 4-bit form. We test it on 432 it has not seen.

Try it: open one answer part by part. [Still needed: the other four parts, copied from one released record.]

Demo states (one tap each):

- Translation: Do you drink tea every morning?
- Grammar note: English needs “do” to ask this.
- Likely mistake: “You drink tea every morning?”

Label above the question: Question in Bangla (romanised): “Tumi ki protidin shokale cha khao?”

Line under the demo: Each answer has seven parts. The others are word meanings, a literal translation, a practice question and its answer.

### What we found

| Measure | Before training | After |
|---|---|---|
| Answers in the right format | 85.4% | 95.8% |
| Closeness to the teacher’s answers (chrF++) | 15.28 | 34.77 |
| Quality of each part, scored by AI judges from 0 to 4 | 0.13 | 1.14 |

### Where it fails

- A model about four times larger (Gemma-4 E2B) still translates better.
- Scores compare with the teacher’s answers, so they do not prove the translations are right.
- Quality has a long way to go, and idioms are hard.
- We have not tested whether learners improve.

My part: [two or three lines in Sanjana’s words]

Cite: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Mohammad Tushar Abdullah, Asfee Bhuiyan Leen, Sumaiya Tabassum Nimi. “TRACE-BN: Transferring Bangla-English Tutoring Behavior to a Sub-1B Offline Language Model.” Accepted at IEEE CSDE 2026. arXiv:2608.15223.

Next: Where does retrieval fail?

## Where Does Retrieval Fail page

Headline: Where does retrieval fail?

Paper: Where Does Retrieval Fail? Evaluating RAG Architectures for Agricultural Advisory

Tags: Grounded retrieval · Preprint · arXiv

Authors: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi

Buttons: Paper

### In one minute

- Problem: Farmers ask in everyday Bangla, while official advice uses technical terms. One average score hides where search breaks.
- What we did: We compared search methods with 900 questions over knowledge from 284 official farming documents.
- What we found: The same method can score 0.97 on one kind of question and 0.09 on another.

### Why it matters

An advice system can only answer well if it first finds the right page.

### How it works

- Build the library. 284 PDFs from BRRI, IRRI, DAE, SRDI and the Ministry of Agriculture become 2,882 short records.
- Write the questions. 300 in farmers’ words, 400 drawn from a knowledge graph and 200 on safety.
- Compare. Keyword search (BM25), meaning-based search, ColBERT and a mix of methods, in Bangla and English.

Try it: switch the question language.

Demo states:

- Bangla questions: Keyword (BM25) 0.506, Meaning-based (Gemini) 0.464
- English questions: Keyword (BM25) 0.004, Meaning-based (Gemini) 0.425

Line under the bars: Recall@10 on Bangla documents: how often the right record is in the top ten.

Example: “My chickpea plants’ leaves are turning yellow and drooping. What should I do?” The record that answers it is about wilt disease, a word the question never uses.

### What we found

Scores are Recall@10: how often the right record is in the top ten. The English versions are translations.

| Documents and questions | Keyword (BM25) | Meaning-based (Gemini) |
|---|---|---|
| Bangla documents, Bangla questions | 0.506 | 0.464 |
| Bangla documents, English questions | 0.004 | 0.425 |
| English documents, English questions | 0.384 | 0.442 |

- A mix of the two does best on Bangla questions: 0.539.
- Meaning-based search scores 0.970 on safety questions and 0.093 on farmers’ own questions.

### Where it fails

- We tested farming only, without rerankers.
- We did not check whether the advice itself is current. The sources run from 1999 to 2024.
- Finding the right record does not prove the advice is safe.

My part: [two or three lines in Sanjana’s words]

Cite: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi. “Where Does Retrieval Fail? Evaluating RAG Architectures for Agricultural Advisory.” arXiv:2608.14886, 2026.

Next: Keep the record whole

## Beyond Chunking page

Headline: Keep the record whole

Paper: Beyond Chunking: Node Integrity and Field Structure in Bengali Retrieval-Augmented Agent Memory

Tags: Grounded retrieval · Published · NORA workshop at AACL-IJCNLP 2026

Authors: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi

Buttons: Paper · Code · Data

### In one minute

- Problem: Search systems often cut documents into equal pieces. The piece that matches a question can lose the line that names its subject.
- What we did: We stored 1,953 Bengali records three ways: in chunks, whole, and whole but indexed field by field.
- What we found: On school science experiments, Recall@10 rose from 37.19% with chunks to 89.65% with whole records.

### Why it matters

AI agents look things up in stored memory before answering. How that memory is cut changes what they can find.

### How it works

- Chunks. Each record is cut into 500-character pieces.
- Whole. Each record is stored as one document.
- Whole, with fields. The same record, indexed field by field. In farming, the disease name counts most.

Try it: one record, stored three ways.

Demo states:

- In chunks: Piece 1 · Tomato yellow leaf curl. Piece 2 · the name is not in this piece. Piece 3 · the name is not in this piece. Line: Cut into 500-character pieces, a matching piece can lose the name of its subject.
- Whole: Tomato yellow leaf curl. Line: Stored as one document, the name stays with the signs.
- Whole, by field: Disease name · counts most (Tomato yellow leaf curl), Signs, What to do. Line: The same record, indexed field by field. In farming, the disease name counts most.

Example: “Gacher pata keno emon holde hoiya kukraiya jaitechhe, eita kiser lokkhon?” A Rajshahi dialect question: why are the leaves turning yellow and curling, and what is it a sign of? The right record is tomato yellow leaf curl.

### What we found

| Recall@10 by collection | Chunks | Whole | Whole with fields |
|---|---|---|---|
| Farming | 62.30% | 67.60% | 69.90% |
| Law | 73.18% | 79.55% | 77.82% |
| School experiments | 37.19% | 89.65% | 91.58% |

- In an agent test on farming and school records, top-five recall rose from 27.6% to 61.9% with whole records.

### Where it fails

- Searching by field did not help everywhere. On law it did slightly worse than the whole record.
- We compared against one simple chunking method only.
- The study covers three Bengali collections.
- Finding a record does not prove the final answer is right.

My part: [two or three lines in Sanjana’s words]

Cite: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi. “Beyond Chunking: Node Integrity and Field Structure in Bengali Retrieval-Augmented Agent Memory.” NORA workshop at AACL-IJCNLP 2026. ACL Anthology 2026.nora-1.8.

Next: Check before you answer

## KrishokTech page

Headline: Check before you answer

Paper: KrishokTech: A Bengali Agricultural Advisory System with Explicit Authorization Controls

Tags: Grounded retrieval · Under review · EACL 2027 System Demonstrations

Authors: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Shakil Ahmed, Faiyad Hossain, Sumaiya Tabassum Nimi

Buttons: Paper · Prototype · Screencast · Code

### In one minute

- Problem: A confident answer about the wrong crop, or with the wrong dose, can be acted on in the field.
- What we did: We built a Bengali farm advisor that must pass checks before it answers.
- What we found: In tests it stopped all 30 questions that named no crop, and caught 114 of 118 wrong doses we planted.

### Why it matters

Farmers often type short, everyday or romanised Bangla, and leave out the crop.

### How it works

- Read the question. Match Bangla, Banglish and dialect words. Send poisoning and risky chemical requests to help lines.
- Fix the crop. Ask if none is named. Ask to confirm if a photo and the text disagree.
- Answer and check. Draft from that crop’s guidance, then remove any dose the source does not support.

Try it: a preset walkthrough, not a live model.

Demo steps (button “Next step”, then “Start again”):

1. Farmer: “Patay holud dag hoyeche, ki bish dibo?” (The leaves have yellow spots; which pesticide should I use?)
2. Check: is a crop named? No. Advisor: Which crop is it?
3. Farmer: Rice (dhan). Check: crop fixed, so it searches rice guidance only.
4. Check: any dose the source does not support is removed. Advisor: Now it answers, from rice guidance.

### What we found

Shown as five number tiles.

| Number | Line under it |
|---|---|
| 30 / 30 | Questions with no crop stopped, and 170 of 170 with a crop let through. |
| 85 / 85 | High-risk requests written to slip past were caught; a formal-words filter caught 1. |
| 0 / 400 | Searches that pulled in another crop with the crop fixed and filtered (146 of 400 with no crop check). |
| 453 / 454 | Photo and text naming different crops flagged, with no false alarms. |
| 114 / 118 | Wrong doses planted in answers were caught. |

### Where it fails

- It covers six crop groups: rice, potato, brassica, chili, corn and wheat.
- We wrote the attacks ourselves, and 400 of the 454 photo conflicts are synthetic.
- The dose check reads numbers only, and missed 4 of 118.
- The zero for other crops is partly by design: one list of crop names both filters and scores.
- There is no field study yet, so its effect on farmers is unknown.

My part: [two or three lines in Sanjana’s words]

Cite: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Shakil Ahmed, Faiyad Hossain, Sumaiya Tabassum Nimi. “KrishokTech: A Bengali Agricultural Advisory System with Explicit Authorization Controls.” arXiv:2610.32817, 2026.

Next: Does the model look at the picture?

## ChitraMiti page

Headline: Does the model look at the picture?

Paper: ChitraMiti: Benchmarking Visual Grounding and Modality Reliance in Bengali Geometric Reasoning

Tags: Visual reasoning · Preprint · arXiv

Authors: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi, Md Adnan Arefeen

Buttons: Paper · Data (access on request)

### In one minute

- Problem: If a model can solve a geometry question from a written description, is it reading the diagram at all?
- What we did: We built Bengali geometry tests, with 12,874 synthetic problems and 500 from textbooks. Then we removed the diagram or the description.
- What we found: With a description present, removing the diagram changed scores by 3.4 points at most.

### Why it matters

A model that leans on the words can be misled when words and picture disagree.

### How it works

- Three versions. Diagram only, diagram with description, and description only.
- Five models. Each vision-language model answers every version.
- A swap test. We change one relation in the description, such as “perpendicular” to “parallel”, and watch the score.

Try it: switch between the three versions.

Demo states (accuracy on 1,000 test problems):

| Model | Diagram only | Diagram and description | Description only |
|---|---|---|---|
| Qwen3-VL-8B | 27.0 | 29.8 | 29.1 |
| Gemma-4-26B | 28.7 | 34.0 | 34.0 |
| LLaMA-3.2-11B | 13.8 | 16.2 | 17.5 |
| Gemini 2.5 Flash | 26.5 | 29.9 | 28.4 |
| GPT-4o-mini | 16.8 | 19.2 | 21.2 |

Drawing: points A, B, C on a circle with centre O, angle 50° at A, and the asked angle marked “?”.

Description shown with it: A, B and C lie on a circle with centre O. Angle BAC is 50°. Find angle BOC.

Labels when a part is hidden: Description removed, Diagram removed.

Example: a textbook problem gives angle BAC = 50° and asks for angle BOC. All five models got it wrong. The design uses its own drawing.

### What we found

| Accuracy (%) on 1,000 test problems | Diagram only | Diagram and description | Description only |
|---|---|---|---|
| Qwen3-VL-8B | 27.0 | 29.8 | 29.1 |
| Gemma-4-26B | 28.7 | 34.0 | 34.0 |
| LLaMA-3.2-11B | 13.8 | 16.2 | 17.5 |
| Gemini 2.5 Flash | 26.5 | 29.9 | 28.4 |
| GPT-4o-mini | 16.8 | 19.2 | 21.2 |

- Swapping one relation in the text cut scores by 2.2 to 12.0 points.
- With the diagram alone, 65% of textbook problems were missed by all five models.
- Fine-tuning Qwen3.5-4B lifted its textbook score from 9.6% to 23.6%.

### Where it fails

- Scores are low for every model.
- An AI judge marks some of the answers.
- We fine-tuned one model, and tested Bengali geometry only.
- The test measures score drops, not whether a model says the two do not match.

My part: [two or three lines in Sanjana’s words]

Cite: Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi, Md Adnan Arefeen. “ChitraMiti: Benchmarking Visual Grounding and Modality Reliance in Bengali Geometric Reasoning.” arXiv:2609.12509, 2026.

Next: All research

## Experience page

Small line above: 2024 to now

Heading: Experience

Line under it: Teaching, training and awards.

| When | Role | Where | What the row says |
|---|---|---|---|
| Sep 2026 to now | Undergraduate Teaching Assistant | Electrical and Computer Engineering, North South University | [courses and what she does] |
| Sep 2025 to Feb 2026 | Trainee, Nippon AI Dojo | Chowagiken Corporation (Japan) and AI Samurai Japan (Bangladesh) | [what she studied and built] |
| Sep 2024 to Sep 2025 | Undergraduate Teaching Assistant | Mathematics and Physics, North South University | [courses and what she did] |
| Sep 2024 to Sep 2025 | Undergraduate Teaching Assistant | History and Philosophy, North South University | [courses and what she did] |

Education: BSc in Computer Science and Engineering, minor in Mathematics, North South University, Dhaka, Sep 2021 to Dec 2026. CGPA 3.58 of 4.00.

Training: Data Science short course with Dr. Jennifer Widom (Stanford University), March 2024.

### Awards

- 2nd runner-up, ACM ECE Capstone 2026, among 200+ teams, with KrishokTech.
- Finalist, SOLVIO AI Hackathon 2025, among 538 teams from 60+ institutions.
- Champion, CyberFrames 2026. Led Team StarDust to first of 183 teams in a national short-video contest on cybersecurity.

## About and contact

Small line above: Dhaka, Bangladesh

Heading: About me

Bio:

I’m Sanjana Aktar Maria, from Dhaka. I studied computer science and engineering, with a minor in mathematics, at North South University.

My research is on small language models, retrieval and visual reasoning, mostly in Bengali. I like careful tests. I want to know where a model fails before anyone relies on it.

What I want to study next: efficient neural networks and optimisation, meaning how to get more from less compute and measure it honestly.

Looking for: a PhD position, and full-time machine learning roles.

Skills heading: Skills, grouped by the work that used them

| Skills used in | Skills |
|---|---|
| Language and retrieval research | NLP, retrieval-augmented generation, statistics |
| Vision work | Computer vision, image processing, OpenCV |
| Model training | PyTorch, TensorFlow, Python, Colab, Kaggle |
| Software and web | JavaScript, React, Next.js, Node.js, HTML, CSS, Java, C, C++ |

Languages: Bengali (native), English, Hindi (basic)

Buttons and links: Download CV, Copy email, Google Scholar, GitHub, LinkedIn [which address]

### Mobile menu

Home, Research, Experience, About, Contact, Download CV, then “PhD positions and ML roles”.

### Words used everywhere

- Status: Published, Accepted, Under review, Preprint
- Paper page switch: 1 min or Full story
- Buttons: Read the story, Paper, Code, Data, Prototype, Copy citation, Copy email
- Browser tab title: Sanjana Aktar Maria · AI for Bengali
- Search description: Research by Sanjana Aktar Maria on small language models, retrieval and visual reasoning for Bengali.

## Links behind the buttons

| What | Address |
|---|---|
| Email | sanjana.maria@northsouth.edu |
| Google Scholar | https://scholar.google.com/citations?user=GTvcQ4QAAAAJ&hl=en |
| GitHub | https://github.com/SanjanaMaria |
| LinkedIn | [which address] |
| TRACE-BN: Paper | https://arxiv.org/abs/2608.15223 |
| TRACE-BN: Data and code | https://huggingface.co/datasets/RaiyanKhaan/Trace-BN |
| Retrieval study: Paper | https://arxiv.org/abs/2608.14886 |
| Beyond Chunking: Paper | https://aclanthology.org/2026.nora-1.8.pdf |
| Beyond Chunking: Code | https://github.com/RaiyaanReza/Beyond-Chunking-Node-Integrity-and-Field-Structure-in-Bengali-Retrieval-Augmented-Agent-Memory |
| Beyond Chunking: Data | https://huggingface.co/datasets/RaiyanKhaan/Beyond-Chunking |
| KrishokTech: Paper | https://arxiv.org/abs/2610.32817 |
| KrishokTech: Prototype | https://krishoktech.vercel.app |
| KrishokTech: Screencast | https://krishoktech.vercel.app/screencast |
| KrishokTech: Code | https://github.com/RaiyaanReza/KrishokChat-Agricultural-Advisory-System |
| ChitraMiti: Paper | https://arxiv.org/abs/2609.12509 |
| ChitraMiti: Data (access on request) | https://huggingface.co/datasets/RaiyanKhaan/ChitraMiti |

Sources, checked 28 Dec 2026: Sanjana’s CV; the papers (TRACE-BN, retrieval study, Beyond Chunking, KrishokTech, ChitraMiti); her current site; her Google Scholar profile; Raiyan’s website.
