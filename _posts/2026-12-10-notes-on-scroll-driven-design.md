---
title: "Notes on scroll-driven design"
subtitle: "What the shutter on the front page is doing."
kind: Note
tags: [design, web]
---

The front page opens like a window blind. The cover is cut into horizontal slats, and each one turns on its top edge as you scroll. Each slat starts a little after the one above it, so the reveal moves down the page.

## How it works

1. A tall section holds a *sticky* stage that stays fixed to the viewport.
2. Scroll progress through that section becomes a number from 0 to 1.
3. Each slat maps its own part of that range to an angle from 0° to 90°.

When a slat reaches 90° it is edge-on and disappears. Readers who ask for reduced motion skip the animation and see the open page straight away.
