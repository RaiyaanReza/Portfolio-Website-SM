---
title: 'ChitraMiti: Benchmarking Visual Grounding and Modality Reliance in Bengali Geometric Reasoning'
headline: Does the model look at the picture?
shortName: ChitraMiti
oneLine: Does a model read the diagram, or only the words?
thread: visual-reasoning
status: preprint # published, accepted, under-review or preprint
venue: arXiv
venueShort: arXiv
year: 2026
order: 5
figure: circle

authors:
  - Khan Raiyan Ibne Reza
  - Sanjana Aktar Maria
  - Sumaiya Tabassum Nimi
  - Md Adnan Arefeen

links:
  - { label: Paper, url: 'https://arxiv.org/abs/2609.12509' }
  - { label: Data (access on request), url: 'https://huggingface.co/datasets/RaiyanKhaan/ChitraMiti' }

citation: >-
  Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi, Md Adnan Arefeen.
  “ChitraMiti: Benchmarking Visual Grounding and Modality Reliance in Bengali Geometric
  Reasoning.” arXiv:2609.12509, 2026.

inOneMinute:
  problem: If a model can solve a geometry question from a written description, is it reading the diagram at all?
  whatWeDid: We built Bengali geometry tests, with 12,874 synthetic problems and 500 from textbooks. Then we removed the diagram or the description.
  whatWeFound: With a description present, removing the diagram changed scores by 3.4 points at most.

whyItMatters: A model that leans on the words can be misled when words and picture disagree.

howItWorks:
  - title: Three versions
    text: Diagram only, diagram with description, and description only.
  - title: Five models
    text: Each vision-language model answers every version.
  - title: A swap test
    text: We change one relation in the description, such as “perpendicular” to “parallel”, and watch the score.

tryIt:
  kind: versions # the three versions and their scores come from "results" below
  heading: switch between the three versions
  description: A, B and C lie on a circle with centre O. Angle BAC is 50°. Find angle BOC.
  note: Accuracy (%) on 1,000 test problems.

example:
  quote: A textbook problem gives angle BAC = 50° and asks for angle BOC.
  note: All five models got it wrong.

results:
  columns: ['Accuracy (%) on 1,000 test problems', Diagram only, Diagram and description, Description only]
  rows:
    - { label: Qwen3-VL-8B, values: ['27.0', '29.8', '29.1'] }
    - { label: Gemma-4-26B, values: ['28.7', '34.0', '34.0'] }
    - { label: LLaMA-3.2-11B, values: ['13.8', '16.2', '17.5'] }
    - { label: Gemini 2.5 Flash, values: ['26.5', '29.9', '28.4'] }
    - { label: GPT-4o-mini, values: ['16.8', '19.2', '21.2'] }
  notes:
    - Swapping one relation in the text cut scores by 2.2 to 12.0 points.
    - With the diagram alone, 65% of textbook problems were missed by all five models.
    - Fine-tuning Qwen3.5-4B lifted its textbook score from 9.6% to 23.6%.

limits:
  - Scores are low for every model.
  - An AI judge marks some of the answers.
  - We fine-tuned one model, and tested Bengali geometry only.
  - The test measures score drops, not whether a model says the two do not match.

myPart: ''
---
