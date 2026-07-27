function Button({ text, primary = true }) {
  return (
    <button
      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
        primary
          ? "bg-green-600 text-white hover:bg-green-700"
          : "border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
      }`}
    >
      {text}
    </button>
  );
}

export default Button;