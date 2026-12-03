import React from 'react'

export default function Button({ text, handleClick, disabled = false }) {
  return (
    <button type="button" className="pager-btn" onClick={handleClick} disabled={disabled}>
      {text}
    </button>
  )
}
