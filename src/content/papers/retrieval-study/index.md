---
title: 'Where Does Retrieval Fail? Evaluating RAG Architectures for Agricultural Advisory'
headline: Where does retrieval fail?
shortName: Where Does Retrieval Fail?
oneLine: One average score hides where search breaks
thread: grounded-retrieval
status: preprint # published, accepted, under-review or preprint
venue: arXiv
venueShort: arXiv
year: 2026
order: 2
figure: bars

authors:
  - Khan Raiyan Ibne Reza
  - Sanjana Aktar Maria
  - Sumaiya Tabassum Nimi

links:
  - { label: Paper, url: 'https://arxiv.org/abs/2608.14886' }

citation: >-
  Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi. “Where Does Retrieval Fail?
  Evaluating RAG Architectures for Agricultural Advisory.” arXiv:2608.14886, 2026.

inOneMinute:
  problem: Farmers ask in everyday Bangla, while official advice uses technical terms. One average score hides where search breaks.
  whatWeDid: We compared search methods with 900 questions over knowledge from 284 official farming documents.
  whatWeFound: The same method can score 0.97 on one kind of question and 0.09 on another.

whyItMatters: An advice system can only answer well if it first finds the right page.

howItWorks:
  - title: Build the library
    text: 284 PDFs from BRRI, IRRI, DAE, SRDI and the Ministry of Agriculture become 2,882 short records.
  - title: Write the questions
    text: 300 in farmers’ words, 400 drawn from a knowledge graph and 200 on safety.
  - title: Compare
    text: Keyword search (BM25), meaning-based search, ColBERT and a mix of methods, in Bangla and English.

tryIt:
  kind: compare-bars
  heading: switch the question language
  choices:
    - name: Bangla questions
      values: ['0.506', '0.464']
    - name: English questions
      values: ['0.004', '0.425']
  bars:
    - { label: Keyword (BM25), colour: thread }
    - { label: Meaning-based (Gemini), colour: violet }
  note: 'Recall@10 on Bangla documents: how often the right record is in the top ten.'

example:
  quote: '“My chickpea plants’ leaves are turning yellow and drooping. What should I do?”'
  note: The record that answers it is about wilt disease, a word the question never uses.

results:
  caption: 'Scores are Recall@10: how often the right record is in the top ten. The English versions are translations.'
  columns: [Documents and questions, Keyword (BM25), Meaning-based (Gemini)]
  rows:
    - { label: 'Bangla documents, Bangla questions', values: ['0.506', '0.464'] }
    - { label: 'Bangla documents, English questions', values: ['0.004', '0.425'] }
    - { label: 'English documents, English questions', values: ['0.384', '0.442'] }
  chart:
    max: 1
    colours: [thread, violet]
  notes:
    - 'A mix of the two does best on Bangla questions: 0.539.'
    - Meaning-based search scores 0.970 on safety questions and 0.093 on farmers’ own questions.

limits:
  - We tested farming only, without rerankers.
  - We did not check whether the advice itself is current. The sources run from 1999 to 2024.
  - Finding the right record does not prove the advice is safe.

myPart: ''
---
