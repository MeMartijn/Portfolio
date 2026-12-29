# martijn.me

My personal website. Plain HTML, CSS and one small script. There is nothing to install or build.

| File | What it is |
| --- | --- |
| `index.html` | The homepage |
| `spec-driven-bet.html` | The story behind the spec-driven talk |
| `404.html` | Shown when a page doesn't exist |
| `style.css` | All styling. Colors are at the top |
| `script.js` | "Ask again", the filters and the big drawings |
| `drawings/` | The small drawings next to each tidbit |

## Add a tidbit

Open `index.html`, find the comment "Add new tidbits here" and paste this right below it:

```html
<a class="tidbit" data-kind="talk" href="https://example.com">
  <img src="drawings/coffee.svg" alt="" width="116" height="116">
  <div>
    <p class="meta"><span>1 January 2027</span><span>Talk in Amsterdam</span></p>
    <h3>Title</h3>
    <p>One sentence about it.</p>
  </div>
</a>
```

- `data-kind` decides which filter shows it: `talk`, `video`, `podcast` or `writing`.
- For the drawing, pick any file from `drawings/`, or copy one and change it.
- The big card with the duck is the featured tidbit. It sits just above the comment.

## Change the "Ask again" answers

They are at the top of `script.js`. The first one is also written in `index.html`.

## See it on your own computer

```sh
python3 -m http.server
```

Then open http://localhost:8000.

## Publish

The site runs on Netlify. Every push to `master` goes live within a few minutes. `netlify.toml` lists the files that Netlify copies to the website. New pages are included by themselves, new folders need to be added there.

The fonts are Albert Sans, Young Serif and Gochi Hand. Their licenses are in `fonts/LICENSE.txt`.
