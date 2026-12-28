---
title: 'KrishokTech: A Bengali Agricultural Advisory System with Explicit Authorization Controls'
headline: Check before you answer
shortName: KrishokTech
oneLine: A farm advisor that checks before it answers
thread: grounded-retrieval
status: under-review # published, accepted, under-review or preprint
venue: EACL 2027 System Demonstrations
venueShort: EACL 2027
year: 2026
order: 4
figure: checks

authors:
  - Khan Raiyan Ibne Reza
  - Sanjana Aktar Maria
  - Shakil Ahmed
  - Faiyad Hossain
  - Sumaiya Tabassum Nimi

links:
  - { label: Paper, url: 'https://arxiv.org/abs/2610.32817' }
  - { label: Prototype, url: 'https://krishoktech.vercel.app' }
  - { label: Screencast, url: 'https://krishoktech.vercel.app/screencast' }
  - { label: Code, url: 'https://github.com/RaiyaanReza/KrishokChat-Agricultural-Advisory-System' }

citation: >-
  Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Shakil Ahmed, Faiyad Hossain, Sumaiya Tabassum
  Nimi. “KrishokTech: A Bengali Agricultural Advisory System with Explicit Authorization
  Controls.” arXiv:2610.32817, 2026.

inOneMinute:
  problem: A confident answer about the wrong crop, or with the wrong dose, can be acted on in the field.
  whatWeDid: We built a Bengali farm advisor that must pass checks before it answers.
  whatWeFound: In tests it stopped all 30 questions that named no crop, and caught 114 of 118 wrong doses we planted.

whyItMatters: Farmers often type short, everyday or romanised Bangla, and leave out the crop.

howItWorks:
  - title: Read the question
    text: Match Bangla, Banglish and dialect words. Send poisoning and risky chemical requests to help lines.
  - title: Fix the crop
    text: Ask if none is named. Ask to confirm if a photo and the text disagree.
  - title: Answer and check
    text: Draft from that crop’s guidance, then remove any dose the source does not support.

tryIt:
  kind: walkthrough
  heading: a preset walkthrough, not a live model
  user: Farmer
  system: Advisor
  steps:
    - - user: '“Patay holud dag hoyeche, ki bish dibo?”'
        gloss: The leaves have yellow spots; which pesticide should I use?
    - - check: is a crop named? No
        stop: true
      - system: Which crop is it?
    - - user: Rice (dhan)
      - check: crop fixed, so it searches rice guidance only
    - - check: any dose the source does not support is removed
      - system: Now it answers, from rice guidance.

results:
  tiles:
    - number: 30 / 30
      text: Questions with no crop stopped, and 170 of 170 with a crop let through.
    - number: 85 / 85
      text: High-risk requests written to slip past were caught; a formal-words filter caught 1.
    - number: 0 / 400
      text: Searches that pulled in another crop with the crop fixed and filtered (146 of 400 with no crop check).
    - number: 453 / 454
      text: Photo and text naming different crops flagged, with no false alarms.
    - number: 114 / 118
      text: Wrong doses planted in answers were caught.

limits:
  - 'It covers six crop groups: rice, potato, brassica, chili, corn and wheat.'
  - We wrote the attacks ourselves, and 400 of the 454 photo conflicts are synthetic.
  - The dose check reads numbers only, and missed 4 of 118.
  - 'The zero for other crops is partly by design: one list of crop names both filters and scores.'
  - There is no field study yet, so its effect on farmers is unknown.

myPart: ''
---
