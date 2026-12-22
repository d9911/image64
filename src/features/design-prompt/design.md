# Design: light passing through a picture

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://image64.d9911.org/

## Idea

Rays of light bend through diagonal slats behind a colourless interface. The interface is only black, white and glass; every colour on the page comes from the light, and the light takes its colours from the picture the visitor has opened. One working frame stands in front of it.

## Tokens

```css
:root {
  --bg: #07080b;
  --glass: rgb(10 12 17 / 0.66);
  --solid: rgb(20 23 30 / 0.94);
  --raised: #1b1f28;
  --line: rgb(255 255 255 / 0.17);
  --control-line: #757c8a;
  --ink: #f3f4f8;
  --muted: #aeb4c1;
  --main: #ffffff;
  --main-ink: #0a0b0e;
  --error: #ffb1a6;
  color-scheme: dark;
}

:root[data-theme='light'] {
  --bg: #f1f2f6;
  --glass: rgb(255 255 255 / 0.6);
  --solid: rgb(255 255 255 / 0.94);
  --raised: #ffffff;
  --line: rgb(16 20 32 / 0.18);
  --control-line: #757c8b;
  --ink: #11141c;
  --muted: #4b5262;
  --main: #11141c;
  --main-ink: #ffffff;
  --error: #a3211a;
  color-scheme: light;
}
```

Do not add an accent colour. The main button is white in the dark theme and black in the light one.

## Light

- One WebGL fragment shader on a fixed canvas behind the page, without libraries.
- Rings spread from a point at 70% of the width and 80% of the height. Seven diagonal slats bend them, so every ring breaks into steps. Three colours are shifted by 0.055, like a ray after a prism.
- Start palette: blue `(0.25, 0.5, 1)`, almost white `(0.94, 0.95, 1)`, amber `(1, 0.6, 0.18)`. After a picture is opened: its two strongest hues with an almost white middle; a grey picture gives silver. The change takes 1.4s.
- A finished action sends one soft wave from the source for 2.2s.
- The light is dimmer on the left, under the title. In the light theme the canvas is multiplied with the page.
- 30 frames a second, at most 1100px on the longer side, paused in a hidden tab. Reduced motion shows one still frame. High contrast hides the light. Without WebGL a CSS gradient stays.

## Typography

- Onest for everything, JetBrains Mono only for code. Both are SIL OFL; host them with the project.
- Title `clamp(2.3rem, 6vw, 4.4rem)`, weight 600, tracking -0.035em, line height 1.04, left aligned, at most 15 characters wide.
- Body 1rem, labels 0.9375rem, figures 1.2rem at weight 600. Sentence case.

## Layout

- Up to 1240px: header, title with one sentence, the working frame, a line of facts, footer.
- The frame has two sides of the same thing. The left side is glass and lets the light through; the right side is solid, for reading. The border between them leans by 4.5rem, like the slats.
- Below 860px the sides stand one above the other and the border is straight.
- Footer: years on the left, the project icon in the centre, the author on the right.

## Components

- Buttons and choices are 44px high and fully round with a 1px outline; one button is filled.
- The outer corners of the frame are 26px, fields 14px, pictures 6px.
- Scrollbars are rays of the same light: a 1px rail, lit from the top to the thumb; a thumb of 4px with leaning ends and the three colours of the light, 7px on hover and while scrolling, 9px when grabbed. In the light theme the colours are mixed with 28% of `--ink`. The area to catch is 18px wide.
- A new picture is wiped in along the diagonal in 0.5s. Nothing else in the interface moves by itself.

## Accessibility

- Text contrast of at least 4.5:1 over the brightest ray, targets 44px, visible focus.
- Long text never stands directly on the light: it needs the solid side.
- Results and errors are announced through `role="status"`.
