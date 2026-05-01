const UserCard = ({ user }) => {
  return (
    <div className="mt-6 p-6 bg-white rounded-xl shadow-md w-full max-w-xl">
      <div className="flex items-center gap-4">
        <img
          src={user.avatar_url}
          alt="avatar"
          className="w-20 h-20 rounded-full"
        />
        <div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-gray-500">@{user.login}</p>
        </div>
      </div>

      <div className="mt-4 flex gap-6">
        <p>📦 Repo: {user.public_repos}</p>
        <p>👥 Followers: {user.followers}</p>
        <p>➡️ Following: {user.following}</p>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        className="inline-block mt-4 text-blue-600"
      >
        Profilga o'tish 
      </a>
    </div>
  );
};

export default UserCard;