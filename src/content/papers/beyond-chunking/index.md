---
title: 'Beyond Chunking: Node Integrity and Field Structure in Bengali Retrieval-Augmented Agent Memory'
headline: Keep the record whole
shortName: Beyond Chunking
oneLine: Whole records beat chunks in Bengali agent memory
thread: grounded-retrieval
status: published # published, accepted, under-review or preprint
venue: NORA workshop at AACL-IJCNLP 2026
venueShort: NORA 2026
year: 2026
order: 3
figure: chunks

authors:
  - Khan Raiyan Ibne Reza
  - Sanjana Aktar Maria
  - Sumaiya Tabassum Nimi

links:
  - { label: Paper, url: 'https://aclanthology.org/2026.nora-1.8.pdf' }
  - { label: Code, url: 'https://github.com/RaiyaanReza/Beyond-Chunking-Node-Integrity-and-Field-Structure-in-Bengali-Retrieval-Augmented-Agent-Memory' }
  - { label: Data, url: 'https://huggingface.co/datasets/RaiyanKhaan/Beyond-Chunking' }

citation: >-
  Khan Raiyan Ibne Reza, Sanjana Aktar Maria, Sumaiya Tabassum Nimi. “Beyond Chunking: Node
  Integrity and Field Structure in Bengali Retrieval-Augmented Agent Memory.” NORA workshop at
  AACL-IJCNLP 2026. ACL Anthology 2026.nora-1.8.

inOneMinute:
  problem: Search systems often cut documents into equal pieces. The piece that matches a question can lose the line that names its subject.
  whatWeDid: 'We stored 1,953 Bengali records three ways: in chunks, whole, and whole but indexed field by field.'
  whatWeFound: On school science experiments, Recall@10 rose from 37.19% with chunks to 89.65% with whole records.

whyItMatters: AI agents look things up in stored memory before answering. How that memory is cut changes what they can find.

howItWorks:
  - title: Chunks
    text: Each record is cut into 500-character pieces.
  - title: Whole
    text: Each record is stored as one document.
  - title: Whole, with fields
    text: The same record, indexed field by field. In farming, the disease name counts most.

tryIt:
  kind: record-views
  heading: one record, stored three ways
  name: Tomato yellow leaf curl
  chunks:
    tab: In chunks
    missing: the name is not in this piece
    note: Cut into 500-character pieces, a matching piece can lose the name of its subject.
  whole:
    tab: Whole
    note: Stored as one document, the name stays with the signs.
  fields:
    tab: Whole, by field
    nameField: Disease name · counts most
    otherFields: [Signs, What to do]
    note: The same record, indexed field by field. In farming, the disease name counts most.

example:
  quote: '“Gacher pata keno emon holde hoiya kukraiya jaitechhe, eita kiser lokkhon?”'
  note: 'A Rajshahi dialect question: why are the leaves turning yellow and curling, and what is it a sign of? The right record is tomato yellow leaf curl.'

results:
  columns: [Recall@10 by collection, Chunks, Whole, Whole with fields]
  rows:
    - { label: Farming, values: ['62.30%', '67.60%', '69.90%'] }
    - { label: Law, values: ['73.18%', '79.55%', '77.82%'] }
    - { label: School experiments, values: ['37.19%', '89.65%', '91.58%'] }
  chart:
    max: 100
    colours: [muted, thread, violet]
  notes:
    - In an agent test on farming and school records, top-five recall rose from 27.6% to 61.9% with whole records.

limits:
  - Searching by field did not help everywhere. On law it did slightly worse than the whole record.
  - We compared against one simple chunking method only.
  - The study covers three Bengali collections.
  - Finding a record does not prove the final answer is right.

myPart: ''
---
