export default function Button({ text, handleClick, disabled = false }) {
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`f5 pa3 ba bg-white mr3 ${
        disabled ? 'o-50' : 'pointer hover-bg-black hover-white'
      }`}
    >
      {text}
    </button>
  );
}
