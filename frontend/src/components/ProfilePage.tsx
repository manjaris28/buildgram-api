import { Link, useParams } from 'react-router-dom';

import { mockPosts } from '../mockData';

import './ProfilePage.css';

function ProfilePage() {
  const { username } = useParams();

  const userPosts = mockPosts.filter(
    (post) => post.user.username === username
  );

  if (userPosts.length === 0) {
    return <h1>User not found</h1>;
  }

  const user = userPosts[0].user;

  return (
    <div className="profile-page">
      <Link to="/" className="back-link">
        ← Back to Feed
      </Link>

      <div className="profile-header">
        <img
          className="profile-avatar"
          src={user.avatarUrl}
          alt={user.username}
        />

        <h1 className="profile-name">{user.username}</h1>

        <p className="profile-bio">{user.bio}</p>
      </div>

      <h2 className="profile-posts-title">Posts</h2>

      {userPosts.map((post) => (
        <PostPreview key={post.id} post={post} />
      ))}
    </div>
  );
}

function PostPreview({ post }: any) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <img
        src={post.imageUrl}
        alt={post.caption}
        style={{
          width: '100%',
          borderRadius: '12px',
        }}
      />

      <p style={{ marginTop: '12px' }}>{post.caption}</p>

      <p style={{ color: '#6b7280' }}>
        ❤️ {post.likes} likes · 💬 {post.comments.length} comments
      </p>
    </div>
  );
}

export default ProfilePage;