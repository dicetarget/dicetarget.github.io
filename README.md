# Dice Target invitation website

Static pages that open duel invitations sent from the Dice Target app, and the
public association files that let iOS and Android open these links in the app.

- `i.html`, `c.html`: show an invite or confirmation code from the link and the store links.
- `.well-known/`: the Apple and Android association files.
- No cookies, no analytics, no external scripts. The code in a link is read in
  the browser and is not sent to this website.

This repository contains no application source code.
