import { useState } from "react";
import "./TrafficLight.css";

const LIGHTS = {
  red: { text: "Stop", next: "green" },
  green: { text: "Go", next: "yellow" },
  yellow: { text: "Ready", next: "red" },
};

const LAMP_ORDER = ["red", "yellow", "green"];
const AUTO_SECONDS = 3;

function Lamp({ color, on }) {
  return (
    <div className="slot">
      <div className={on ? `lamp ${color} on` : `lamp ${color}`} />
    </div>
  );
}

export default function TrafficLight() {
  const [current, setCurrent] = useState("red");
  const [auto, setAuto] = useState(true);

  const goNext = () => setCurrent((c) => LIGHTS[c].next);

  return (
    <main className="tl" dir="rtl">
      <div className="signal">
        <div className="housing" role="img" aria-label={LIGHTS[current].text}>
          {LAMP_ORDER.map((color) => (
            <Lamp key={color} color={color} on={color === current} />
          ))}
        </div>
        <div className="pole" />
      </div>

      <p className={`sign ${current}`} aria-live="polite">
        {LIGHTS[current].text}
      </p>

      <div className="timer">
        {auto && (
          <span
            key={current}
            className="timer-fill"
            style={{ animationDuration: `${AUTO_SECONDS}s` }}
            onAnimationEnd={goNext}
          />
        )}
      </div>

      <div className="tl-controls">
        <button type="button" className="primary" onClick={goNext}>
          Next
        </button>
        <button type="button" className="ghost" onClick={() => setAuto((a) => !a)}>
          {auto ? "Stop Auto Switch " : "Start Auto Switch"}
        </button>
      </div>
    </main>
  );
}
/*Comments for explain my code:
1. I created a TrafficLight component that shows a traffic light with three lamps (red, yellow, green) inside a dark box.
2. I used React's useState hook to store the current light and to store if the automatic switching is on or off.
3. The LIGHTS object keeps the text and the next light for each state, so the order is always red -> green -> yellow -> red.
4. The Lamp is a small child component, and I used it three times with map on LAMP_ORDER, so I did not repeat the same code.
5. Conditional rendering: only the lamp that matches the current state gets the "on" class and glows, the other lamps stay dim.
6. The text under the light changes with the current state: "Stop" for red, "Go" for green, and "Ready" for yellow.
7. The "Next" button calls goNext, which changes the current light to the next one in the order.
8. If nobody presses the button, the light changes every 3 seconds. I used a bar with a CSS animation that lasts 3 seconds (AUTO_SECONDS), and onAnimationEnd calls goNext when it finishes.
9. I used key={current} on the bar, so the animation starts again after every change, which means pressing "Next" also resets the 3 seconds.
10. Extra point: the second button turns the automatic switching on and off, and when it is off the bar is not rendered.
11. The component is styled using an external CSS file (TrafficLight.css) to enhance its visual appearance.
*/