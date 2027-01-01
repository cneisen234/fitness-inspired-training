@AGENTS.md

## Decided for this site

- The 404 page stands still: no beating dot, and no "Page not found" tag over the numbers (Chris, 2027-01-01).
- A purchase is saved as unpaid, then the card is charged. It counts once Stripe says it's paid; a refused one is removed (Chris, 2026-12-29).
- A customer's reply to their email goes to `CONTACT_TO_EMAIL`, Ashley's inbox (Chris, 2026-12-29).
- `/admin` sends people to Pilot Light: the old dashboard is gone, the redirect stays (Chris).
- **The look (Chris, 2027-01-01).** Everything comes from her logo, her coaching notes and a real gym. What moves does it once,
  the way the real thing would, and comes to rest: nothing bounces, and nothing moves on load except her pen and the heartbeat.
  The approved preview and the scripts that cut up her logo are in
  `~/.claude/projects/-Users-christopherneisen-Desktop-client-websites-fitness-inspired/approved-design/`.
  - **Her notes** (`Hero`): her photo taped up, her dumbbell faint behind it, and words marked as if by pen: a stroke is drawn,
    never wiped in. Her photo is at the top of Home only; "Hi, I'm Ashley." further down has the page from her notebook.
  - **The gym** (`Gym`), Home: one picture that tells the story, where each plate brings its own part into the room. It opens
    standing still. No words on the bar's height: the tape measure says it. The wall's certificates show only her name and
    the certification. The real ones, on About and in the window, are never changed.
  - **The letter** (`look="letter"` in `form.tsx`): the contact form, on Contact and never on Home, and the review form. It reads
    like a letter and fills its lines. The writing and the underlines stand on the rules (`--on`).
  - **The training log** (`TrainingLog`), Plans: what she saves in Pilot Light. Every plan shows equally, never behind tabs.
  - **Blog and review cards** (`look="sheet"` in `Card`): each on a page of her notebook, with the words on the lines (`.ruled`).
    Only the cards: the pages and the full posts keep their look.
  - **The steps** (`Steps`), About: a heavier dumbbell for each.
  - **The divider** (`Heartbeat`): one beat where two sections meet. A new kind of section needs its color in the `--above` list.
  - **Rejected, don't bring back:** the dumbbell that does reps, the week of dumbbells (it took away from 1 on 1), a steel bar
    between sections, torn page edges, "On the bar" where a plate was, and the logo tilting when it's pointed at.
- Her blog keeps its Tab indents and the height of blank lines: don't undo that (Chris).
