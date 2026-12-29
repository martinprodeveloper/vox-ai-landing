# AGENTS.md

Static landing page and legal pages of the Vox AI app. Structure and editing rules are in [README.md](README.md). Published with GitHub Pages from `main`: every push updates the site.

## Source of truth

- The pages describe what the **app** does, not everything the backend offers. Before changing or reviewing a text, read `AGENTS.md` and `README.md` of the app repository (`us_vox_ai`). Do not propose texts for backend features the app does not use.
- Notes, pending lists and local branches go out of date. Before saying that something is missing in the app or the backend, fetch both repositories and check their latest commits and release tags. If it cannot be checked, say it is not verified, and ask.
- A hypothesis from a test run is not a fact: say how it was checked.

## Writing

- English and Spanish say the same: same facts, same order, same names, same date.
- Button and menu names are the ones the app shows in each language (`lib/l10n/app_en.arb` and `app_es.arb`), never the English ones on a Spanish page.
- Update "Last updated" in both languages when a legal text changes.
