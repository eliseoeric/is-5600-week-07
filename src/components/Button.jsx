import React from "react";
export default function Button({ text, handleClick, disabled = false }) {
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`f5 bg-white ba br2 ph3 pv2 ma2 ${
        disabled ? "o-40" : "pointer dim"
      }`}
    >
      {text}
    </button>
  );
}
