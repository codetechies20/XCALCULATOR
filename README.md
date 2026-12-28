# React Calculator

A compact, responsive calculator with button-driven arithmetic input and
operator precedence.

## Run locally

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:3000`, matching the Crio assessment
URL.

## Implementation and logic

- `src/App.jsx` keeps the expression and result in React state. The display is
  a single read-only text input, the result is shown in one `<div>`, and the
  16 calculator controls are native `<button>` elements.
- The `C` button clears both the expression and result. Any digit or operator
  appends to the expression and clears an old result.
- `=` evaluates expressions with a small recursive-descent parser instead of
  JavaScript `eval`. Multiplication and division are evaluated before addition
  and subtraction, and unary signs are supported.
- Invalid or empty expressions display `Error`. JavaScript numeric arithmetic
  naturally displays `Infinity` for division by zero and `NaN` for `0/0`.
- `src/App.css` styles the calculator to match the supplied button grid and
  adapts the grid for narrow screens.

## Validation

Run `npm run lint` and `npm run build`. The Crio assessment can be run with
`./run_assessment.sh` when the assessment script and its `assessment` folder
are available in the project.

After deployment, create `submit.txt` in this project folder with only the
deployed URL on its single line, then run the provided assessment script.
