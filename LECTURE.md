## React Basics

- A library provides reusable code. The `react` package provides React's component APIs and hooks such as `useState()`. JSX is the syntax used to describe the UI.
- The `react-dom` package renders React components in the browser.
- Start component names with an uppercase letter so JSX recognizes them as components. Match the filename to its main component, as in `App.jsx` and `Header.jsx`. Import `Header` and render it as `<Header />`.

### Fragments

- Use `<Fragment>...</Fragment>` or `<>...</>` to group JSX elements without adding a DOM element.

### Strict Mode

- Wrap the part of the app you want to check with `<StrictMode>`. In development, React calls component functions an extra time to help find impure rendering. This check runs only in development.

```jsx
<StrictMode>
  <App />
</StrictMode>
```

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

- A JSX prop written without a value is `true`. For example, `<Button disabled>Save</Button>` is equivalent to `<Button disabled={true}>Save</Button>`.
- React passes the content between a component's opening and closing tags through the `children` prop. In `<Button>Save</Button>`, `children` is the string `'Save'`.

### Input Events

- Pass a handler to an input's `onChange` prop. React calls it as the user edits the field.
- React passes a React event object that wraps the browser event. `event.target` is the element where the event originated. For an input, `event.target.value` is its current value as a string, even with `type="number"`.

## State with useState

- `useState()` preserves a value across renders. It returns the current value and a setter.

```jsx
const [value, setValue] = useState(initialValue)
```

- React uses `initialValue` when it initializes the state and retains the updated value on later renders.
- Call `setValue(nextValue)` to request a render with the new value. The current render still sees its existing state value.
- When the next value depends on the previous one, pass an updater function. React supplies the pending state to the updater.

## Refs

### useRef

- `useRef()` gives each component instance a ref that persists across renders. Changing `ref.current` does not trigger a render, so use state for values that should update the UI.
- Pass a ref to a DOM element to access it after React mounts it. For an input, read its text through `ref.current.value`.

```jsx
const playerName = useRef(null)

// In the returned JSX
<input ref={playerName} type="text" />

// In an event handler
const name = playerName.current.value
```

### useImperativeHandle

- Use `useImperativeHandle()` to expose specific methods through a ref. The parent calls `ref.current.open()`. The component uses a separate internal ref to access the actual dialog element.

```jsx
const dialog = useRef(null)

useImperativeHandle(ref, () => ({
  open() {
    dialog.current.showModal()
  },
}))
```

## JavaScript Basics

### Number Conversion

- When one operand of binary `+` is a string and the other is a number, JavaScript concatenates them. For example, `'10' + 5` returns `'105'`.
- Unary `+` converts a value to a number. For example, `+'10'` returns `10`, `+''` returns `0`, and `+'abc'` returns `NaN`.

### Template Literals

- Use backticks to create a template literal and `${...}` to insert an expression. In JSX, this can build a class name based on a condition.

### Nullish Coalescing

- `a ?? b` returns `b` when `a` is `null` or `undefined`. Otherwise, it returns `a`.

### Rest and Spread

- Use rest syntax in destructuring to collect the remaining items into an array or the remaining properties into an object.
- Use spread syntax in an object literal to copy properties into a new object. Properties written later override earlier ones.

```js
const user = { name: 'An', age: 20 }
const { name, ...details } = user // details is { age: 20 }
const updated = { ...user, age: 21 } // { name: 'An', age: 21 }
```

## Lists and Keys

- `map()` calls a function for each element of an array and returns a new array of the same length containing the returned values. The method itself leaves the original array unchanged.
- When rendering a list with `map()`, give each JSX element a stable `key` that is unique among its siblings. React uses keys to match items across renders.

## Styling in React

### Inline Styles and Class Names

- Use the `style` prop to apply inline styles. Pass a JavaScript object and write property names in camelCase, as in `<p style={{ color: 'red', textAlign: 'left' }}>Text</p>`.
- Use `className` to apply CSS classes. A template literal can add a class when a condition is true.

```jsx
<label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</label>
```

### CSS Modules

- Import a `.module.css` file as an object and use the generated class name in `className`. CSS Modules scope class names locally. A class selector matches elements with that class. Descendant selectors and inherited properties can also affect child elements.

```jsx
import styles from './Header.module.css'

<p className={styles.paragraph}>Some text</p>
```

### Styled Components

- `styled.h1` creates a React component that renders an `<h1>` with the specified CSS. It forwards normal DOM props such as `id` to the underlying element.

```jsx
const Title = styled.h1`
  color: red;
`

<Title id="page-title">Hello</Title>
```

- In nested selectors, `&` refers to the styled component's selector. Use `& img` to style descendant images, like `.abc123 img` in regular CSS.
- `:hover` matches an element under the pointer. `:active` matches an element while it is being activated, such as while the mouse button is held down. Use `.button:hover` in regular CSS and `&:hover` inside a styled component.

```jsx
const StyledHeader = styled.header`
  & img {
    width: 4rem;
  }

  &:hover {
    background-color: gold;
  }
`
```

- Prefix a styling-only prop with `$` to make it a transient prop. styled-components can read it in the CSS without forwarding it to the DOM.

```jsx
const Input = styled.input`
  color: ${({ $invalid }) => ($invalid ? 'red' : 'black')};
`

<Input $invalid={emailNotValid} />
```

### Tailwind CSS

- Apply styles with utility classes in `className`. For example, `className="flex items-center"` creates a flex container and centers its items along the cross axis.

## Dialogs and Portals

- Put a submit button inside `<form method="dialog">` to close the enclosing `<dialog>` when the form is submitted.
- Import `createPortal` from `react-dom`. Its first argument is the JSX to render and its second is the target DOM node. A portal changes the DOM location while keeping the JSX in the same React tree.

```jsx
return createPortal(
  <dialog ref={dialog} className="result-modal">
    <form method="dialog">
      <button>Close</button>
    </form>
  </dialog>,
  document.getElementById('modal')
)
```
