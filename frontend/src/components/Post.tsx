
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Comment, PostType } from '../types';

import './Post.css';

interface PostProps {
  post: PostType;
}

function Post({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const [isSaved, setIsSaved] = useState(false);

  const [comments, setComments] = useState<Comment[]>(post.comments);
  const [inputText, setInputText] = useState('');

  function handleLike() {
    if (isLiked) {
      setLikeCount((prev) => prev - 1);
    } else {
      setLikeCount((prev) => prev + 1);
    }

    setIsLiked(!isLiked);
  }

  function handleAddComment() {
    if (!inputText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      user: post.user,
      text: inputText,
      timestamp: 'Just now',
    };

    setComments([...comments, newComment]);
    setInputText('');
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <Link
          to={`/profile/${post.user.username}`}
          className="post-username"
        >
          {post.user.username}
        </Link>
      </div>

      <img
        className="post-image"
        src={post.imageUrl}
        alt={post.caption}
      />

      <div className="post-content">
        <p className="post-caption">{post.caption}</p>

        <div className="post-actions">
          <button onClick={handleLike}>
            {isLiked ? '❤️ Unlike' : '🤍 Like'}
          </button>

          <button onClick={() => setIsSaved(!isSaved)}>
            {isSaved ? '🔖 Saved' : '📑 Save'}
          </button>
        </div>

        <p className="post-stats">
          ❤️ {likeCount} likes · 💬 {comments.length} comments
        </p>

        <div className="comment-input">
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Add a comment..."
          />

          <button onClick={handleAddComment}>
            Post
          </button>
        </div>

        <div className="comments-list">
          {comments.map((comment) => (
            <p key={comment.id}>
              <strong>{comment.user.username}</strong>: {comment.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Post;

