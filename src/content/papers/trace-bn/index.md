---
title: 'TRACE-BN: Transferring Bangla-English Tutoring Behavior to a Sub-1B Offline Language Model'
headline: Can a 0.6B model tutor English offline?
shortName: TRACE-BN
oneLine: Teaching a 0.6B model to tutor English to Bangla speakers
thread: small-models
status: accepted # published, accepted, under-review or preprint
venue: IEEE CSDE 2026
venueShort: IEEE CSDE 2026
year: 2026
order: 1
figure: list

authors:
  - Khan Raiyan Ibne Reza
  - Sanjana Aktar Maria
  - Mohammad Tushar Abdullah
  - Asfee Bhuiyan Leen
  - Sumaiya Tabassum Nimi

links:
  - { label: Paper, url: 'https://arxiv.org/abs/2608.15223' }
  - { label: Data and code, url: 'https://huggingface.co/datasets/RaiyanKhaan/Trace-BN' }

citation: >-
  Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Mohammad Tushar Abdullah, Asfee Bhuiyan Leen,
  Sumaiya Tabassum Nimi. “TRACE-BN: Transferring Bangla-English Tutoring Behavior to a Sub-1B
  Offline Language Model.” Accepted at IEEE CSDE 2026. arXiv:2608.15223.

inOneMinute:
  problem: Learning English takes more than a translation. A Bangla speaker also needs grammar notes, likely mistakes and practice.
  whatWeDid: A larger model wrote the tutoring examples, and 4,099 passed our checks. We trained a small one, Qwen3-0.6B, on them.
  whatWeFound: Answers that keep the tutoring format rose from 85.4% to 95.8%.

whyItMatters: A model this small can run offline, so a learner does not need a connection.

howItWorks:
  - title: Write examples
    text: 'A larger teacher model (Gemini 3.5 Flash Lite) answers in seven parts: word meanings, literal translation, natural translation, grammar notes, a common mistake, a practice question and its answer.'
  - title: Clean them
    text: Broken and near-duplicate examples are removed (4,450 down to 4,099).
  - title: Train
    text: The small model learns from 3,667 examples in a compressed 4-bit form. We test it on 432 it has not seen.

tryIt:
  kind: parts
  heading: open one answer part by part
  label: Question in Bangla (romanised)
  question: '“Tumi ki protidin shokale cha khao?”'
  parts:
    - { name: Translation, answer: Do you drink tea every morning? }
    - { name: Grammar note, answer: English needs “do” to ask this. }
    - { name: Likely mistake, answer: '“You drink tea every morning?”' }
  note: Each answer has seven parts. The others are word meanings, a literal translation, a practice question and its answer.

results:
  columns: [Measure, Before training, After]
  rows:
    - label: Answers in the right format
      values: ['85.4%', '95.8%']
      chartLabel: Right format (%)
    - label: Closeness to the teacher’s answers (chrF++)
      values: ['15.28', '34.77']
      chartLabel: chrF++
    - label: Quality of each part, scored by AI judges from 0 to 4
      values: ['0.13', '1.14']
      chartLabel: Judge score (0 to 4)
      chartMax: 4
  chart:
    max: 100
    series: [Before training, After training]
    colours: [muted, thread]

limits:
  - A model about four times larger (Gemma-4 E2B) still translates better.
  - Scores compare with the teacher’s answers, so they do not prove the translations are right.
  - Quality has a long way to go, and idioms are hard.
  - We have not tested whether learners improve.

myPart: '' # two or three lines in Sanjana's words; empty hides the section
---
