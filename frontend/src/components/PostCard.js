import { useState } from "react";
import { FaRegHeart, FaHeart, FaRegComment, FaRegPaperPlane } from "react-icons/fa";
import "./post.css";

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="post">
      {/* Header */}
      <div className="post-header">
        <img src={post.avatar} alt={post.username} className="avatar" />
        <span>{post.username}</span>
      </div>

      {/* Image */}
      <img src={post.image} alt="Post" className="post-image" />

      {/* Actions */}
      <div className="post-actions">
        {liked ? (
          <FaHeart size={22} color="red" onClick={() => setLiked(false)} />
        ) : (
          <FaRegHeart size={22} onClick={() => setLiked(true)} />
        )}
        <FaRegComment size={22} />
        <FaRegPaperPlane size={22} />
      </div>

      {/* Likes */}
      <p className="likes">{liked ? post.likes + 1 : post.likes} likes</p>

      {/* Caption */}
      <p className="caption"><strong>{post.username}</strong> {post.caption}</p>

      {/* Comments */}
      {post.comments.map((c, idx) => (
        <p key={idx} className="comment">{c}</p>
      ))}
    </div>
  );
}
