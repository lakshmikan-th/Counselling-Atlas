# Counselling Atlas

A practice site for exploring 192 counselling techniques, comparing responses and preparing for mock sessions.

## Preview your changes

Download the repository as a ZIP and extract it. Open `index.html` in a browser. For a local web server, run the following command in the extracted folder and open [the preview](http://127.0.0.1:8000).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## Work together

Create a branch for each change. Test the wheel, worksheets and case navigation, then open a pull request for review. Include only fictional examples. Keep private information out of code, screenshots, issues and comments.

This repository starts from the Atlas sandbox. Changes here do not automatically publish to either hosted site.

## Find the code

- The home page uses `index.html`, `app.js` and `style.css`.
- The technique guides use `data.js`, the catalogue scripts and `review.js`.
- The Learning Hub uses `learning.js` and `reflection.js`.
- Case Explorer uses `practice-tools.js`, `session-review.js` and `safeguards.js`.
- Keep the files inside `media/` together so the videos and previews work.

Atlas uses word matching and can miss important context. Use fictional cases for practice. Seek qualified supervision for clinical decisions.
