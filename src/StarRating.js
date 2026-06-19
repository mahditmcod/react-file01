import { useState } from "react";
import PropTypes from "prop-types";
const contanirstile = {
  display: "flex",
  alignitem: "center",
  gap: "16px",
};
const starstile = {
  display: "flex",
  gap: "4px",
};
StarRating.propTypes = {};
export default function StarRating({
  maxRating = 5,
  color = "#fcc419",
  size = "48",
}) {
  const [raing, setraing] = useState(1);
  const [tempreting, settempreting] = useState(0);
  function handeler(reting) {
    ////میاد شاخص اینا میگیره
    setraing(reting);
  }
  const textstyle = {
    lineheight: "1",
    margin: 0,
  };
  return (
    <div style={contanirstile}>
      <div style={starstile}>
        {Array.from({ length: maxRating }, (_, i) => (
          // <span>s{i + 1}</span>
          <Star
            key={i}
            onRate={() => handeler(i + 1)}
            full={tempreting ? tempreting >= i + 1 : raing >= i + 1}
            onHoverin={() => settempreting(i + 1)}
            onHoverout={() => settempreting(1)} //////این مقدار اولیه بر می گر داند
          /> /////میاییم در این رندر شرطی بر اساس درست بودن نبودن مشخص  می کنی خالی  بودن نبودن ستاره را مشخص می کند مثلا میگه 2 بزرگتر 1 پس ستاره پر میشه  د
        ))}
      </div>
      <p>{tempreting || raing || ""}</p>
    </div>
  ); ////اگه رتبه بندی فلی نباشه خالی کن
}
const starstileer = {
  width: "48px",
  height: "48px",
  display: "block",
  cursor: "pointer",
};
function Star({ onRate, full, onHoverin, onHoverout }) {
  return (
    <div>
      <span
        role="button"
        style={starstileer}
        onClick={onRate}
        onMouseEnter={() => onHoverin}
        onMouseLeave={() => onHoverout}
      >
        {full ? ( //////   اینحا میاد میگه اگه درست بود ستاره پر شود اگه نه  خالی  اگر شط نادرست باشه  ت=ستاره خلی نی کند ه
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="#000"
            stroke="#000"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#000"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="{2}"
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
        )}
        {/* ; */}
      </span>
    </div>
  );
}
