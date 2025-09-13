import React from "react";

function App() {
  function showResult(formData) {
    const data = Object.fromEntries(formData);
    console.log(data);
  }
  return (
    <form action={showResult} className="p-7 space-x-3">
      <input
        className="border rounded px-2 py-1 shadow"
        type="text"
        name="text"
        placeholder="type sth"
      />
      <button
        className="rounded border-amber-900 cursor-pointer bg-blue-400 px-3 py-1 text-white"
        type="submit"
      >
        Show
      </button>
    </form>
  );
}

export default App;
