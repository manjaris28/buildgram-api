import type { PostType, User } from './types';

const user1: User = {
  id: '1',
  username: 'manjari',
  avatarUrl: 'https://i.pravatar.cc/150?img=1',
  bio: 'IIT Kanpur student',
};

const user2: User = {
  id: '2',
  username: 'alex',
  avatarUrl: 'https://i.pravatar.cc/150?img=2',
  bio: 'Photographer',
};

const user3: User = {
  id: '3',
  username: 'sarah',
  avatarUrl: 'https://i.pravatar.cc/150?img=5',
  bio: 'Travel enthusiast',
};

export const mockPosts: PostType[] = [
  {
    id: '1',
    user: user1,
    imageUrl: 'https://picsum.photos/seed/post1/600/600',
    caption: 'My first post!',
    likes: 42,
    timestamp: '2 hours ago',
    comments: [
      {
        id: '1',
        user: user2,
        text: 'Looks great!',
        timestamp: '1 hour ago',
      },
    ],
  },

  {
  id: '2',
  user: user3,
  imageUrl: 'https://picsum.photos/seed/post2/600/600',
  caption: 'Sunset views 🌅',
  likes: 89,
  timestamp: '3 hours ago',
  comments: [
    {
      id: '2',
      user: user1,
      text: 'Amazing!',
      timestamp: '2 hours ago',
    },
  ],
}
];