/* Runnable companions to the React cheat sheet (/react).

   The reference cards in react.ts are syntax; each entry here is an
   *editable* JSON-free component source that ReactLiveExample compiles
   with Babel and renders live in the card. Keys are "Section / Card" —
   the exact strings the contents sidebar shows — so duplicate card titles
   across sections can never collide.

   Every source follows one convention: define a component named `App`.
   React and the hooks (useState, useEffect, useRef, …) are already in
   scope, so examples start with `function App() { … }` and may call
   `React.useState(...)` or destructure `const { useState } = React;`. */

export type ReactLiveExample = {
  /** Editable JSX source compiled with @babel/standalone. */
  source: string;
  /** Short hint shown under the editor. */
  hint?: string;
};

export const REACT_LIVE_EXAMPLES: Record<string, ReactLiveExample> = {
  /* --------------------------------------------------------- Getting Started */
  "Getting Started / Rendering": {
    source: `function App() {
  const title = "Hello, React!";
  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <h1 style={{ color: "#16a34a", margin: "0 0 4px" }}>{title}</h1>
      <p style={{ color: "#667085", margin: 0 }}>
        This card is a live React component — edit the code, then press Run.
      </p>
    </div>
  );
}`,
    hint: "React renders whatever your App component returns.",
  },

  /* -------------------------------------------------------------- Components */
  "Components / Components": {
    source: `function Tile({ label }) {
  return (
    <strong
      style={{
        display: "inline-block",
        margin: "4px 6px 0 0",
        padding: "6px 14px",
        borderRadius: 999,
        background: "#dff5e6",
        color: "#166534",
        fontSize: 13,
      }}
    >
      {label}
    </strong>
  );
}

function App() {
  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <p style={{ margin: "0 0 4px" }}>A page built from small components:</p>
      <Tile label="Header" />
      <Tile label="Sidebar" />
      <Tile label="Content" />
      <Tile label="Footer" />
    </div>
  );
}`,
  },
  "Components / Props": {
    source: `function UserCard({ name, role, online }) {
  return (
    <div
      style={{
        fontFamily: "sans-serif",
        border: "1px solid #e4e8ec",
        borderRadius: 12,
        padding: "10px 14px",
        display: "inline-flex",
        gap: 10,
        alignItems: "center",
      }}
    >
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: online ? "#16a34a" : "#94a3b8",
        }}
      />
      <span>
        <strong style={{ display: "block" }}>{name}</strong>
        <span style={{ color: "#667085", fontSize: 13 }}>{role}</span>
      </span>
    </div>
  );
}

function App() {
  return (
    <div style={{ fontFamily: "sans-serif", display: "flex", gap: 10 }}>
      <UserCard name="Ada" role="Engineer" online />
      <UserCard name="Lin" role="Designer" online={false} />
    </div>
  );
}`,
  },
  "Components / Children": {
    source: `function Panel({ title, children }) {
  return (
    <section
      style={{
        fontFamily: "sans-serif",
        border: "1px solid #e4e8ec",
        borderRadius: 12,
        padding: 14,
        maxWidth: 340,
      }}
    >
      <h4 style={{ margin: "0 0 8px", color: "#16a34a" }}>{title}</h4>
      <div style={{ color: "#44474d", lineHeight: 1.5 }}>{children}</div>
    </section>
  );
}

function App() {
  return (
    <Panel title="Composition">
      Anything between the tags becomes <code>children</code> — text,
      elements, even other components.
    </Panel>
  );
}`,
  },
/* --------------------------------------------------------------------- JSX */
  "JSX / Conditional JSX": {
    source: `function App() {
  const [loggedIn, setLoggedIn] = React.useState(false);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      {loggedIn ? (
        <p>Welcome back, <strong>Ada</strong>!</p>
      ) : (
        <p>You are browsing as a guest.</p>
      )}

      {loggedIn && (
        <small style={{ color: "#667085" }}>You have 3 unread messages.</small>
      )}

      <br />
      <button
        onClick={() => setLoggedIn(!loggedIn)}
        style={{
          background: "#16a34a",
          color: "#fff",
          border: 0,
          borderRadius: 8,
          padding: "8px 16px",
          cursor: "pointer",
        }}
      >
        {loggedIn ? "Sign out" : "Sign in"}
      </button>
    </div>
  );
}`,
    hint: "Ternary ? : and && both decide what JSX renders.",
  },
  "JSX / Lists": {
    source: `function App() {
  const fruits = ["apple", "banana", "cherry", "date"];

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <ul style={{ paddingLeft: 22, margin: 0 }}>
        {fruits.map((fruit, i) => (
          <li key={fruit}>
            #{i + 1} {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
}`,
    hint: "keys are stable per fruit, so reorders keep state intact.",
  },

  /* ------------------------------------------------------------------ Hooks */
  "Hooks / useState": {
    source: `function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <p style={{ fontSize: 30, fontWeight: 700, margin: "0 0 8px" }}>
        {count}
      </p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button onClick={() => setCount((n) => n - 1)}>- 1</button>
        <button onClick={() => setCount(0)}>reset</button>
        <button onClick={() => setCount((n) => n + 1)}>+ 1</button>
      </div>
    </div>
  );
}`,
    hint: "setCount(0) vs setCount((n) => n + 1) — two update styles.",
  },
  "Hooks / useEffect": {
    source: `function App() {
  const [now, setNow] = React.useState(new Date().toLocaleTimeString());

  React.useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(id);     // cleanup on unmount
  }, []);

  return (
    <div style={{ fontFamily: "monospace", fontSize: 24, textAlign: "center" }}>
      <p style={{ margin: 0 }}>Local time</p>
      <p style={{ margin: "4px 0 0", color: "#16a34a" }}>{now}</p>
    </div>
  );
}`,
    hint: "the effect runs once; the cleanup clears the interval.",
  },
  "Hooks / useRef": {
    source: `function App() {
  const inputRef = React.useRef(null);
  const renders = React.useRef(0);
  renders.current += 1;                 // never triggers a render

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <input
        ref={inputRef}
        placeholder="Type here..."
        style={{ padding: 6, borderRadius: 6, border: "1px solid #ccc" }}
      />
      <button
        onClick={() => inputRef.current && inputRef.current.focus()}
        style={{ marginLeft: 8, padding: "6px 12px", cursor: "pointer" }}
      >
        Focus the input
      </button>
      <p style={{ color: "#667085", fontSize: 12, marginBottom: 0 }}>
        Render count: {renders.current}
      </p>
    </div>
  );
}`,
    hint: "the ref is a persistent box, not a state update.",
  },
"Hooks / useReducer": {
    source: `const initial = { todos: [], nextId: 1 };

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return {
        nextId: state.nextId + 1,
        todos: [
          ...state.todos,
          { id: state.nextId, text: action.text, done: false },
        ],
      };
    case "toggle":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.id ? { ...t, done: !t.done } : t
        ),
      };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = React.useReducer(reducer, initial);
  const [text, setText] = React.useState("");

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 340, margin: "0 auto" }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) dispatch({ type: "add", text });
          setText("");
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New todo"
          style={{ padding: 6, marginRight: 6 }}
        />
        <button type="submit">Add</button>
      </form>
      <ul style={{ paddingLeft: 22 }}>
        {state.todos.map((t) => (
          <li
            key={t.id}
            style={{
              textDecoration: t.done ? "line-through" : "none",
              margin: "4px 0",
            }}
          >
            {t.text}{" "}
            <button onClick={() => dispatch({ type: "toggle", id: t.id })}>
              done
            </button>
          </li>
        ))}
      </ul>
      {state.todos.length === 0 && (
        <p style={{ color: "#667085", fontSize: 13 }}>No todos yet.</p>
      )}
    </div>
  );
}`,
    hint: "dispatch is the only way state changes — no setState here.",
  },
  "Hooks / useContext": {
    source: `const ThemeContext = React.createContext("light");

function Toolbar() {
  const theme = React.useContext(ThemeContext);

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        background: theme === "dark" ? "#101828" : "#ffffff",
        color: theme === "dark" ? "#e8eaed" : "#101828",
        border: "1px solid #e4e8ec",
        borderRadius: 12,
        padding: 20,
        textAlign: "center",
      }}
    >
      <p style={{ margin: "0 0 8px" }}>Theme: {theme}</p>
      <span style={{ opacity: 0.7 }}>Read from context, not props.</span>
    </div>
  );
}

function App() {
  const [theme, setTheme] = React.useState("light");

  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          style={{ marginBottom: 10, padding: "6px 12px", cursor: "pointer" }}
        >
          Toggle theme
        </button>
        <Toolbar />
      </div>
    </ThemeContext.Provider>
  );
}`,
    hint: "value flows from Provider to any consumer, skipping props.",
  },
  "Hooks / Custom Hooks": {
    source: `function useCounter(initial = 0) {
  const [count, setCount] = React.useState(initial);
  return {
    count,
    inc: () => setCount((n) => n + 1),
    dec: () => setCount((n) => n - 1),
    reset: () => setCount(initial),
  };
}

function App() {
  const counter = useCounter(5);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <h3 style={{ margin: "0 0 8px" }}>{counter.count}</h3>
      <button onClick={counter.dec}>-</button>{" "}
      <button onClick={counter.reset}>reset</button>{" "}
      <button onClick={counter.inc}>+</button>
      <p style={{ color: "#667085", fontSize: 12 }}>
        Built from the useCounter custom hook
      </p>
    </div>
  );
}`,
    hint: "hooks share logic, never state between callers.",
  },
  "Hooks / useMemo": {
    source: `function App() {
  const [items, setItems] = React.useState([12, 5, 8, 130, 44]);
  const [query, setQuery] = React.useState("");

  const total = React.useMemo(
    () => items.reduce((sum, n) => sum + n, 0),
    [items]
  );
  const visible = query.trim() === ""
    ? items
    : items.filter((n) => String(n).includes(query.trim()));

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 320 }}>
      <p style={{ margin: "0 0 6px" }}>Items: {items.join(", ")}</p>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter numbers"
        style={{ padding: 6, borderRadius: 6, border: "1px solid #ccc" }}
      />
      <p style={{ margin: "8px 0 0" }}>
        Shown: <strong>[{visible.join(", ")}]</strong>
      </p>
      <p style={{ margin: 0, color: "#667085", fontSize: 13 }}>
        Memoized total (changes only with items): <strong>{total}</strong>
      </p>
      <button
        onClick={() =>
          setItems((prev) => [...prev, Math.floor(Math.random() * 100)])
        }
        style={{ marginTop: 8, padding: "6px 12px", cursor: "pointer" }}
      >
        Add random number
      </button>
    </div>
  );
}`,
    hint: "useMemo re-computes only when its dependencies change.",
  },
/* ------------------------------------------------------------------ Events */
  "Events / Event Handling": {
    source: `function App() {
  const [last, setLast] = React.useState("");
  const [over, setOver] = React.useState(false);

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <div
        onMouseEnter={() => setOver(true)}
        onMouseLeave={() => setOver(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter") setLast("key " + e.key);
        }}
        tabIndex={0}
        style={{
          border: "1px dashed #16a34a",
          background: over ? "#dff5e6" : "#f7f9fa",
          padding: 18,
          borderRadius: 10,
          outline: "none",
          transition: "background 0.15s ease",
        }}
      >
        Hover me — or focus me and press Enter.
      </div>
      <p style={{ color: "#667085" }}>Events so far: {last || "none"}</p>
    </div>
  );
}`,
    hint: "enter/leave/keys are routed through synthetic events.",
  },

  /* ------------------------------------------------------------------ Forms */
  "Forms / Controlled Forms": {
    source: `function App() {
  const [text, setText] = React.useState("");

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 320 }}>
      <label
        htmlFor="demo-input"
        style={{ display: "block", marginBottom: 6, fontSize: 13 }}
      >
        Your name
      </label>
      <input
        id="demo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        style={{
          padding: 8,
          width: "100%",
          boxSizing: "border-box",
          borderRadius: 6,
          border: "1px solid #ccc",
        }}
      />
      <p style={{ marginBottom: 0 }}>
        Live echo: <strong>{text.length ? text : "(empty)"}</strong>{" "}
        <small style={{ color: "#667085" }}>({text.length} chars)</small>
      </p>
    </div>
  );
}`,
    hint: "each keystroke re-renders the component through state.",
  },

  /* -------------------------------------------------------- State Management */
  "State Management / Lifting State": {
    source: `function Counter({ label, value, onChange }) {
  return (
    <span
      style={{
        fontFamily: "sans-serif",
        display: "inline-flex",
        gap: 8,
        alignItems: "center",
      }}
    >
      <strong>{label}:</strong> {value}
      <button onClick={() => onChange(value + 1)}>+</button>
      <button onClick={() => onChange(value - 1)}>-</button>
    </span>
  );
}

function App() {
  const [left, setLeft] = React.useState(0);
  const [right, setRight] = React.useState(0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        alignItems: "flex-start",
      }}
    >
      <Counter label="Left" value={left} onChange={setLeft} />
      <Counter label="Right" value={right} onChange={setRight} />
      <p style={{ margin: 0 }}>
        <strong>Total:</strong> {left + right}{" "}
        <small style={{ color: "#667085" }}>(state lifted to App)</small>
      </p>
    </div>
  );
}`,
    hint: "siblings share via the parent: value down, callbacks up.",
  },
  "State Management / Context API": {
    source: `const ThemeContext = React.createContext("light");

function Badge() {
  const theme = React.useContext(ThemeContext);
  return (
    <span
      style={{
        fontFamily: "sans-serif",
        border: "1px solid #16a34a",
        color: "#16a34a",
        borderRadius: 999,
        padding: "2px 10px",
        fontSize: 12,
      }}
    >
      {theme} badge
    </span>
  );
}

function PreviewCard() {
  const theme = React.useContext(ThemeContext);
  const dark = theme === "dark";
  return (
    <div
      style={{
        fontFamily: "sans-serif",
        background: dark ? "#101828" : "#ffffff",
        color: dark ? "#e8eaed" : "#101828",
        border: "1px solid #e4e8ec",
        borderRadius: 10,
        padding: 14,
        maxWidth: 280,
      }}
    >
      <p style={{ margin: 0, fontSize: 13 }}>
        Two distant components read the same context value.
      </p>
    </div>
  );
}

function App() {
  const [theme, setTheme] = React.useState("light");
  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ fontFamily: "sans-serif" }}>
        <button
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
          style={{ marginBottom: 10, padding: "6px 12px", cursor: "pointer" }}
        >
          Toggle theme
        </button>
        <br />
        <Badge />
        <div style={{ marginTop: 10 }}>
          <PreviewCard />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}`,
    hint: "a single Provider value reaches every consumer.",
  },
};