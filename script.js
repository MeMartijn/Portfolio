// Every answer has its own colors and two drawings. Add, change or remove them here.
// The first answer is also written in index.html, for visitors without JavaScript.
const ANSWERS = [
  { text: "I'm an AI engineer at Adyen, working on AI in payments.", tone: "#00694b", soft: "#0e8c67", left: "card", right: "coins" },
  { text: "I make unpredictable systems predictable enough to ship.", tone: "#4b22d6", soft: "#7450f2", left: "dieA", right: "dieB" },
  { text: "I wrote 50 daily lessons on AI engineering. Daily is a big word.", tone: "#b3135f", soft: "#d93d86", left: "calendar", right: "moustache" },
  { text: "I once co-founded a startup that used AI to recommend whisky.", tone: "#8a4b00", soft: "#b86c10", left: "whisky", right: "bottle" },
  { text: "I discuss the future of software over roast duck.", tone: "#c4360f", soft: "#e2602f", left: "duck", right: "bowl" },
  { text: "I digitize businesses. (So said my old website.)", tone: "#1238d6", soft: "#4468f5", left: "screen", right: "floppy" },
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

// "Ask again"
let current = 0;
let typing;

function showDrawing(side, name) {
  $(side + " .shape").setAttribute("d", DRAWINGS[name].shape);
  $(side + " .line").setAttribute("d", DRAWINGS[name].line);
}

function askAgain() {
  current = (current + 1) % ANSWERS.length;
  const { text, tone, soft, left, right } = ANSWERS[current];

  document.documentElement.style.setProperty("--tone", tone);
  document.documentElement.style.setProperty("--tone-soft", soft);
  showDrawing("#left", left);
  showDrawing("#right", right);
  $("#answer-spoken").textContent = text;

  clearInterval(typing);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("#answer").textContent = text;
    return;
  }
  let length = 0;
  $("#answer").textContent = "";
  typing = setInterval(() => {
    $("#answer").textContent = text.slice(0, ++length);
    if (length >= text.length) clearInterval(typing);
  }, 22);
}

$("#ask")?.addEventListener("click", askAgain);

// Tidbit filters
$$("[data-show]").forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.show;
    $$("[data-show]").forEach((other) => other.setAttribute("aria-pressed", other === button));
    $$(".tidbit").forEach((tidbit) => { tidbit.hidden = kind !== "all" && tidbit.dataset.kind !== kind; });
  });
});

// Chart on the spec-driven page: show the week under the mouse
const readout = $("#readout");
if (readout) {
  const resting = readout.textContent;
  $$(".bars i").forEach((bar) => {
    bar.addEventListener("mouseenter", () => {
      readout.textContent = "Week of " + bar.dataset.week + ": " + bar.style.getPropertyValue("--n").trim();
    });
  });
  $(".groups").addEventListener("mouseleave", () => { readout.textContent = resting; });
}

// The big drawings, as SVG paths. "shape" is the color, "line" is the ink on top.
const DRAWINGS = {
  "card": {
    shape: "M-60 240 L250 160 Q276 154 283 180 L336 390 Q342 416 316 422 L6 500 Q-20 506 -26 480 L-84 268 Q-88 246 -60 240Z",
    line: "M-60 240 L250 160 Q276 154 283 180 L336 390 Q342 416 316 422 L6 500 Q-20 506 -26 480 L-84 268 Q-88 246 -60 240Z M-74 306 L298 210 M-62 356 L310 258 M60 440 L150 416 M180 130 q34 -40 76 0 M150 96 q64 -72 136 0 M120 62 q96 -104 196 0",
  },
  "coins": {
    shape: "M122 170 a108 108 0 1 0 216 0 a108 108 0 1 0 -216 0 M42 380 a78 78 0 1 0 156 0 a78 78 0 1 0 -156 0 M234 460 a96 96 0 1 0 192 0 a96 96 0 1 0 -192 0",
    line: "M122 170 a108 108 0 1 0 216 0 a108 108 0 1 0 -216 0 M272.4 136.4 A47.599999999999994 47.599999999999994 0 1 0 272.4 203.6 M168.8 157.4 h72.8 M168.8 182.6 h64.39999999999999 M42 380 a78 78 0 1 0 156 0 a78 78 0 1 0 -156 0 M150 356 A34 34 0 1 0 150 404 M76 371 h52 M76 389 h46 M234 460 a96 96 0 1 0 192 0 a96 96 0 1 0 -192 0 M365.2 431.2 A40.8 40.8 0 1 0 365.2 488.8 M276.4 449.2 h62.4 M276.4 470.8 h55.199999999999996",
  },
  "dieA": {
    shape: "M150 130 L330 210 L170 310 L-20 220Z",
    line: "M150 130 L330 210 L170 310 L-20 220Z M-20 220 L-4 430 L176 530 L170 310 M176 530 L322 416 L330 210 M137 218 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M23 312 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0 M59 384 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0 M101 458 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0 M201 350 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M269 398 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M269 296 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M205 446 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0",
  },
  "dieB": {
    shape: "M110 190 L380 130 Q410 126 416 154 L470 400 Q474 430 446 436 L186 492 Q158 498 152 470 L94 226 Q88 196 110 190Z",
    line: "M110 190 L380 130 Q410 126 416 154 L470 400 Q474 430 446 436 L186 492 Q158 498 152 470 L94 226 Q88 196 110 190Z M148 252 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M338 210 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M258 312 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M184 418 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M372 376 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0",
  },
  "calendar": {
    shape: "M-20 170 L290 130 L330 470 L20 510Z",
    line: "M-20 170 L290 130 L330 470 L20 510Z M-10 246 L300 206 M50 130 v66 M136 118 v66 M222 108 v66 M126 300 L60 308 L66 366 Q132 348 138 400 Q138 446 78 442 M232 288 Q176 292 184 366 Q192 438 236 430 Q288 420 278 350 Q270 284 232 288Z",
  },
  "moustache": {
    shape: "M 285.0 290 C 259.2 210 190.4 220 156.0 290 C 130.2 340 95.8 340 70.0 310 C 70.0 400 130.2 450 199.0 420 C 242.0 402 273.0 370 285.0 334 C 298.8 370 328.0 402 371.0 420 C 439.8 450 500.0 400 500.0 310 C 474.2 340 439.8 340 414.0 290 C 379.6 220 310.8 210 285.0 290 Z",
    line: "M 285.0 290 C 259.2 210 190.4 220 156.0 290 C 130.2 340 95.8 340 70.0 310 C 70.0 400 130.2 450 199.0 420 C 242.0 402 273.0 370 285.0 334 C 298.8 370 328.0 402 371.0 420 C 439.8 450 500.0 400 500.0 310 C 474.2 340 439.8 340 414.0 290 C 379.6 220 310.8 210 285.0 290 Z",
  },
  "whisky": {
    shape: "M10 170 L320 170 L286 480 Q282 506 256 506 L74 506 Q48 506 44 480Z",
    line: "M10 170 L320 170 L286 480 Q282 506 256 506 L74 506 Q48 506 44 480Z M28 320 Q100 296 166 320 T302 320 M96 280 L176 256 L200 336 L120 360Z M190 362 L262 346 L276 416 L206 432Z",
  },
  "bottle": {
    shape: "M200 100 L200 210 Q112 250 110 330 L110 540 Q110 560 130 560 L330 560 Q350 560 350 540 L350 330 Q348 250 260 210 L260 100Z",
    line: "M200 100 L200 210 Q112 250 110 330 L110 540 Q110 560 130 560 L330 560 Q350 560 350 540 L350 330 Q348 250 260 210 L260 100Z M190 60 L270 60 L270 100 L190 100Z M110 360 L350 360 M110 480 L350 480 M150 446 L190 396 L226 446 L262 396 L306 446",
  },
  "duck": {
    shape: "M 94.1 176 C 84.0 100 176.4 66 213.4 128 C 231.8 162 226.8 200 206.6 222 C 277.2 250 319.2 250 344.4 200 C 366.2 330 302.4 480 168.0 480 C 50.4 480 8.4 380 50.4 280 C 63.8 250 87.4 226 94.1 176 Z",
    line: "M 94.1 176 C 84.0 100 176.4 66 213.4 128 C 231.8 162 226.8 200 206.6 222 C 277.2 250 319.2 250 344.4 200 C 366.2 330 302.4 480 168.0 480 C 50.4 480 8.4 380 50.4 280 C 63.8 250 87.4 226 94.1 176 Z M 94.1 162 C 58.8 150 16.8 170 0.0 196 C 33.6 220 75.6 222 99.1 208 M 131.0 330 C 184.8 300 243.6 310 268.8 330 C 243.6 400 168.0 410 131.0 330 ZM136 144 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M80 500 L60 546 M210 484 L214 546",
  },
  "bowl": {
    shape: "M60 330 L420 330 Q412 500 290 520 L190 520 Q70 500 60 330Z",
    line: "M60 330 L420 330 Q412 500 290 520 L190 520 Q70 500 60 330Z M170 520 L160 556 L320 556 L310 520 M110 326 C120 250 200 260 210 300 C230 230 320 240 330 326 M250 236 L400 40 M290 246 L450 70 M150 210 q-24 -30 0 -60 t0 -60",
  },
  "screen": {
    shape: "M-20 160 Q-20 140 0 140 L290 130 Q314 130 316 152 L326 400 Q326 424 302 426 L4 434 Q-16 434 -16 414Z",
    line: "M-20 160 Q-20 140 0 140 L290 130 Q314 130 316 152 L326 400 Q326 424 302 426 L4 434 Q-16 434 -16 414Z M20 180 L276 172 L284 380 L24 388Z M120 434 L104 510 L224 506 L206 430 M60 516 L270 508 M64 232 L64 330 M64 280 L120 280 M120 232 L120 330 M156 282 L156 330 M156 246 L156 250 M196 226 L196 336",
  },
  "floppy": {
    shape: "M110 150 L390 150 L440 200 L440 480 L110 480Z",
    line: "M110 150 L390 150 L440 200 L440 480 L110 480Z M170 150 L170 260 L370 260 L370 150 M310 176 L310 234 M160 480 L160 330 L390 330 L390 480 M200 380 L350 380 M200 426 L300 426",
  },
};
