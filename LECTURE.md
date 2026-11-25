# React Lecture Notes

Notes from building the Investment Calculator while learning React.

## React Basics

- A library provides reusable code. The `react` package provides React's component APIs and hooks such as `useState()`. JSX is the syntax used to describe the UI.
- The `react-dom` package renders React components in the browser.
- Start component names with an uppercase letter so JSX recognizes them as components. Match the filename to its main component, as in `App.jsx` and `Header.jsx`. Import `Header` and render it as `<Header />`.

## Props

- Pass props to a component through JSX attributes, as in `<Card name="Alex" />`. React supplies them in a props object.
- Destructure the props you need in the function parameter.

```jsx
function Card({ name }) {
  return <p>Name {name}</p>
}
```

- You can also receive the whole object and read a property directly.

```jsx
function Card(props) {
  return <p>Name {props.name}</p>
}
```

## State with useState

- `useState()` preserves a value across renders. It returns the current value and a setter.

```jsx
const [value, setValue] = useState(initialValue)
```

- React uses `initialValue` when it initializes the state and retains the updated value on later renders.
- Call `setValue(nextValue)` to request a render with the new value. The current render still sees its existing state value.
- When the next value depends on the previous one, pass an updater function. React supplies the pending state to the updater.

## Input Events

- Pass a handler to an input's `onChange` prop. React calls it as the user edits the field.
- React passes a React event object that wraps the browser event. `event.target` is the element where the event originated. For an input, `event.target.value` is its current value as a string, even with `type="number"`.

## JavaScript Number Conversion

- When one operand of binary `+` is a string and the other is a number, JavaScript concatenates them. For example, `'10' + 5` returns `'105'`.
- Unary `+` converts a value to a number. For example, `+'10'` returns `10`, `+''` returns `0`, and `+'abc'` returns `NaN`.

## Lists and Keys

- `map()` calls a function for each element of an array and returns a new array of the same length containing the returned values. The method itself leaves the original array unchanged.
- When rendering a list with `map()`, give each JSX element a stable `key` that is unique among its siblings. React uses keys to match items across renders.
