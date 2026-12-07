# ParhamAvrLabReport · Experiments 01–09

Persian RTL React/Vite lab reports for the ATmega8535. Experiment 01 uses an original BASCOM program to blink eight LEDs together. Experiment 02 compares the two supplied active-low LED programs side by side. Experiment 03 covers the traffic-light cycle. Experiment 04 covers the multiplexed HELP display and uses the supplied regfile.pdf listing and page 14 of the lab manual. Experiment 05 covers two hexadecimal rotary switches using rotary swith.pdf and page 15 of the manual. Experiment 06 covers the 4×4 key matrix using the supplied az6.pdf listing and the lab manual, page 16. Experiment 07 covers external interrupts using az7 (1).pdf and page 17 of the manual. Experiment 08 shows a name and student ID on a 16×2 LCD, then switches to GOOD BYE. Its BASCOM download uses the editable sample fields. Experiment 09 counts elapsed seconds on a 16×2 LCD using Timer1 compare matches. The browser shows expected states computed from the source.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

For a production check, run `npm run build` followed by `npm run preview`. Vite emits a static website in `dist/`.

## Controls

Scroll through the dark cycle section to scrub 0–30 seconds. Choose manual control or focus the time slider and use the arrow keys to step by half a second. Reduced-motion users start in manual mode. At 30 seconds the visualization holds the final frame before the BASCOM loop repeats.

The report's text, table rows, figures and chapter index animate as they enter the viewport. The BASCOM lines also respond to scrolling inside the code panel. The report respects the system's reduced-motion preference. Experiment 04 has a separate 0–1800 ms scrubber. Use manual control to step through 10 ms slots with the keyboard. Experiment 06 lets you press any of the 16 indexed keys or release the active key while the output remains latched.

The seven report scenes each use a distinct SVG composition. Scroll position operates each illustrated workshop mechanism, from the parts tray to the paper plotter. These are decorative graphics. The electrical schematic and the timing diagram use the program's separate technical model.

## Add another report

Register its number, title, and React component in `chapters.js`. The app renders ready chapters in numerical order with stable anchors. Empty entries remain visible in the index. Move chapter-specific navigation to the appropriate section as new chapters are added.

`model.js` drives the lamps, active-low circuit highlights, timeline and results. `traffic-light.bas` is transcribed from the uploaded PDF. No hardware measurements or Proteus runs are included.










