import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username) return;
    onSearch(username);
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl mt-6">
      <input
        type="text"
        placeholder="Masalan: torvalds, gaearon..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="flex-1 px-4 py-3 rounded-l-lg border outline-none"
      />
      <button className="bg-blue-600 text-white px-6 rounded-r-lg hover:bg-blue-700">
        Qidirish
      </button>
    </form>
  );
};

export default SearchBar;