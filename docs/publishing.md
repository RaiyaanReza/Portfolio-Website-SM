# Publishing

The finished site is published with GitHub Pages from Sanjana's GitHub account. It costs nothing.

- Address: `https://i-am-sanjana-maria.github.io`
- Repository: `i-am-sanjana-maria.github.io`, in her account, public (a free account publishes only from public repositories)
- Publishing: GitHub builds and publishes every change to `main`

## Copy the finished site to her account

1. She creates an empty repository named exactly `i-am-sanjana-maria.github.io`, public, without a README. She can do the next step herself or add Raiyan as a collaborator.
2. Copy the `main` branch into it:

   ```sh
   git clone https://github.com/RaiyaanReza/Portfolio-Website-SM.git
   cd Portfolio-Website-SM
   git push https://github.com/i-am-sanjana-maria/i-am-sanjana-maria.github.io.git main
   ```

3. In her repository, open Settings, then Pages, and set Source to GitHub Actions.
4. Open the Actions tab and run the publish workflow once.

After that, make changes in her repository only, so there is one copy to keep up to date.

Anyone can read a public repository, including old versions of its files. Only put in what is fine to be public.

## Before it goes live

- [ ] The CV for download has no phone number, gender, nationality or referees' details
- [ ] No "To add" or bracketed text on any page
- [ ] Every link opens
- [ ] Citation lines match the official records
- [ ] Both themes look right on a real phone
- [ ] Lighthouse run on Home and one paper page
