import "./stories.css";

const users = [
  { id: 1, username: "you", avatar: "https://i.pravatar.cc/150?img=1" },
  { id: 2, username: "alex", avatar: "https://i.pravatar.cc/150?img=2" },
  { id: 3, username: "mia", avatar: "https://i.pravatar.cc/150?img=4" },
  { id: 4, username: "ryan", avatar: "https://i.pravatar.cc/150?img=6" },
  { id: 5, username: "sofia", avatar: "https://i.pravatar.cc/150?img=8" }
];

export default function Stories() {
  return (
    <div className="stories">
      {users.map(user => (
        <div key={user.id} className="story">
          <img src={user.avatar} alt={user.username} />
          <p>{user.username}</p>
        </div>
      ))}
    </div>
  );
}
