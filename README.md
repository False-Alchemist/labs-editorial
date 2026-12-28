# Kasongoless Labs

[Open the lab](https://kasongoless.github.io/labs/) · [Research Digest](https://kasongoless.github.io/labs/#digest) · [Experiments](https://kasongoless.github.io/labs/#experiments)

A Kenyan research studio by Rooney Otieno. This project lives in its own repository. The [Gambit portfolio](https://kasongoless.github.io/) remains independent.

## Issue 01 · December 2026

| Story | Foundation and frontier | Interactive model |
| --- | --- | --- |
| [How does a machine know which words matter?](https://kasongoless.github.io/labs/#digest/attention) | Vaswani et al. (2017) and Qiu et al. (2025) | Attention mixer |
| [What does a ward know before an alarm sounds?](https://kasongoless.github.io/labs/#digest/ward) | Subbe et al. (2001) and Rossetti et al. (2025), with 2026 correction | The alert paradox |
| [When do two trades behave like one?](https://kasongoless.github.io/labs/#digest/risk) | Markowitz (1952) and Pellegrino et al. (2026, preprint) | Correlation bench |

Models are educational and use illustrative inputs. Original research is linked in each article.

## Running locally

Run `python3 -m http.server 8000` in the repository root and open http://localhost:8000/. There is no build step. GitHub Pages serves the root of main. The site uses local fonts, native JavaScript, WebGL and a 2D canvas fallback. The sculpture responds to dragging, keyboard arrows and reduced-motion preferences.

## Editorial workflow

1. Choose one practical question. Check the primary papers, versions, corrections and study population. Label preprints and distinguish association from experimental evidence.
2. Add an entry to the issues array in `papers.js`. Preserve existing IDs to keep shared links working. Use reviewed, trusted editorial text only. The templates render HTML directly.
3. Include a concrete example, a use case, an important limit and a source link for each paper. Clearly distinguish examples from measured results.
4. Add an original cover in plate() and the corresponding model in initBench() in `app.js`. Check both slider endpoints, the default example and reset. Update the issue label and index when releasing another edition.
5. Preview narrow and wide layouts, keyboard navigation and the shared story URLs. Publish reviewed changes to main.

The digest is manually curated. It has no feed, tracker or automated publishing job.

## Type

DM Sans, DM Mono and Space Grotesk are distributed under the SIL Open Font License. Their license texts accompany the WOFF files in `fonts/`.
