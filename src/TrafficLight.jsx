import { useState } from "react";
import "./TrafficLight.css";

const nextColor = { red: "yellow", yellow: "green", green: "red" };
const labels = { red: "Stop", green: "Go", yellow: "Ready" };
const order = ["red", "yellow", "green"];
const seconds = 3;

function Lamp(props) {
  let cls = "lamp " + props.color;
  if (props.on) cls += " on";
  return (
    <div className="slot">
      <div className={cls} />
    </div>
  );
}

export default function TrafficLight() {
  const [color, setColor] = useState("red");
  const [auto, setAuto] = useState(true);

  function goNext() {
    setColor(nextColor[color]);
  }

  function toggleAuto() {
    setAuto(!auto);
  }

  return (
    <main className="tl" dir="rtl">
      <div className="signal">
        <div className="housing" role="img" aria-label={labels[color]}>
          {order.map((c) => (
            <Lamp key={c} color={c} on={c === color} />
          ))}
        </div>
        <div className="pole" />
      </div>

      <p className={"sign " + color} aria-live="polite">
        {labels[color]}
      </p>

      <div className="timer">
        {auto ? (
          <span
            key={color}
            className="timer-fill"
            style={{ animationDuration: seconds + "s" }}
            onAnimationEnd={goNext}
          />
        ) : null}
      </div>

      <div className="tl-controls">
        <button type="button" className="primary" onClick={goNext}>
          Next
        </button>
        <button type="button" className="ghost" onClick={toggleAuto}>
          {auto ? "Stop Auto Switch" : "Start Auto Switch"}
        </button>
      </div>
    </main>
  );
}
