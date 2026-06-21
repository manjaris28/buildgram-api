import { mockPosts } from '../mockData';
import Post from './Post';

import './Feed.css';

function Feed() {
  return (
    <div className="feed-container">
      <h1 className="feed-title">BuildGram</h1>

      {mockPosts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}

export default Feed;