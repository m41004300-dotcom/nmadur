import { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async (username) => {
    setLoading(true);
    setError("");
    setUser(null);

    try {
      const res = await axios.get(
        `https://api.github.com/users/${username}`
      );
      setUser(res.data);
    } catch (err) {
      setError("Foydalanuvchi topilmadi ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      
      <div className="text-center">
        <div className="text-5xl mb-2">👁️</div>
        <h1 className="text-3xl font-bold">GitHub User Finder</h1>
        <p className="text-gray-600 mt-2">
          Username orqali GitHub foydalanuvchisini qidiring
        </p>
      </div>

      <SearchBar onSearch={fetchUser} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {user && <UserCard user={user} />}

    </div>
  );
}

export default App;