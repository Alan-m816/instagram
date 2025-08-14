
import React from "react";


import Navbar from "./Navbar.js";
import Stories from "./Stories.js";
import PostCard from "./PostCard.js";
import { posts } from "../data/posts.js";
import './HomePage.css'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Stories />
      <div>
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
