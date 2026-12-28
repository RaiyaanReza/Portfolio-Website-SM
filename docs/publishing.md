# Publishing

## Choosing a host

The built site is plain files, so any static host works and you can move later.

| Host | Cost for this site | Note |
|---|---|---|
| Cloudflare (Workers static assets) | Free. Static requests are unlimited, with 3,000 build minutes a month | Recommended. A private repository is fine. No non-commercial rule was found for the free plan |
| Vercel | Free on the Hobby plan | Hobby is for non-commercial personal use only. Being paid to build the site counts as commercial use and needs a paid plan |
| GitHub Pages | Free only for a public repository | A private repository needs a paid GitHub plan |

Checked 28 December 2026. Read the current terms before launch, starting with [Vercel's fair use rule](https://vercel.com/docs/limits/fair-use-guidelines).

## Steps only the account owner can do

1. Create the host account.
2. Connect this repository. This gives the host access to it.
3. Buy a domain, if wanted, and point it at the host.

After step 2, every push gets a preview link and every merge into `main` goes live.

## Domain and ownership

A domain of your own keeps the address the same if the host changes. It is best if the domain and the host account are in Sanjana's name, so the site stays hers.

## Launch checklist

- [ ] CV: "Al Samurai" reads "AI Samurai", and "Degital" reads "Digital"
- [ ] CV: the KrishokTech entry shows its arXiv number once, and its link has no `utm_source=chatgpt.com`
- [ ] The CV for download has no phone number, gender, nationality or referees' details
- [ ] The current site's résumé PDF, which shows referees' contact details, is taken down
- [ ] The retrieval study's data page is public (then add its Data button), or stays off
- [ ] No "To add" or bracketed text on any page
- [ ] Every link clicked
- [ ] Citation lines checked against the official records
- [ ] Both themes checked on a real phone
- [ ] Lighthouse run on Home and one paper page
