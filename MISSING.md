# Missing items & placeholders

Everything on the site is built from real archive material; nothing is fabricated. These are the gaps where a placeholder stands in, or where the site would get stronger with material that doesn't exist in the archive yet.

## Placeholders currently in use

- **Personal headshot / portrait** — the About page is text-only. A good portrait would noticeably raise trust. *(Placeholder: none shown, layout ready for one.)*
- **Personal brand mark** — the favicon is a generated "S" monogram on charcoal. A real Suede/Stuart Paul mark should replace it.
- **Project imagery for 10 projects with no discoverable live deployment** — these still show their GitHub social-preview card: Spore, Claude Remote, CMPRSSN Signal, Telegram Knowledge Graph, Contact Enrichment Agent, Trading Research Agent, Regen Pioneers, Landon Ridge, LexStack, Nrvana Literature. Each is legitimately a CLI tool, background agent, config library, or unshipped scaffold with nothing to screenshot — a diagram or terminal-output graphic would read better than the GitHub card if one gets made later.
- **Open Graph share image** — the site uses text-only OG tags. A branded 1200×630 card would improve link sharing.

## Live screenshots (added after v1)

34 projects that had a real live deployment now show an actual screenshot of the product instead of a GitHub card — found by rendering the SpiritTree hub (spirittree.dev) and its linked *.spirittree.dev subdomains, plus repo `homepage` fields via the GitHub API. Every project detail page also links to its live site (not just GitHub) where one exists. Regenerate via `scripts/build-images.py` (deck assets) then a screenshot pass + `scripts/apply-screenshots.py` (live-site captures layered on top) — see README.

## Missing information (not fabricated, so omitted)

- **Tergar Retreats live URL** — the copy says the site shipped, but no public URL is in the archive.
- **Rumi App TestFlight / App Store link** — private beta; nothing public to link.
- **Live/demo URLs for Delegate Match, Skungkwurks, Pocket Arbitrage, POKT collateral** — deck-only in the archive.
- **Client testimonials** — none exist in the source material; even 3 short quotes (RaidGuild, Tergar, Rumi) would be a major credibility add.
- **Project dates** — most deck projects have no year attached; the site intentionally omits per-project dates rather than guess.

## Deferred by design (see PRD §7)

- Custom domain (site runs at suede0619.github.io/folio; a CNAME can be added anytime)
- Contact form backend (mailto links used instead)
- Analytics
