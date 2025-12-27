
import { User, Post } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  username: 'arivera',
  avatar: 'https://picsum.photos/seed/alex/150',
  bio: 'Frontend Engineer & Digital Artist. Exploring the boundaries of AI and UI.',
  coverImage: 'https://picsum.photos/seed/nexus/1200/400',
  followers: ['u2', 'u3', 'u4'],
  following: ['u2', 'u5']
};

export const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    authorId: 'u2',
    authorName: 'Sarah Chen',
    authorAvatar: 'https://picsum.photos/seed/sarah/150',
    content: 'Just launched my new photography portfolio! Built with React and Three.js. Check out the lighting effects #webdev #photography #creative',
    mediaUrl: 'https://picsum.photos/seed/p1/800/600',
    mediaType: 'image',
    tags: ['webdev', 'photography', 'creative'],
    likes: ['u1', 'u3'],
    comments: [
      {
        id: 'c1',
        userId: 'u1',
        userName: 'Alex Rivera',
        userAvatar: 'https://picsum.photos/seed/alex/150',
        content: 'Wow, the shadows look so realistic!',
        timestamp: Date.now() - 3600000
      }
    ],
    timestamp: Date.now() - 7200000
  },
  {
    id: 'p2',
    authorId: 'u3',
    authorName: 'Marcus Wright',
    authorAvatar: 'https://picsum.photos/seed/marcus/150',
    content: 'The future of AI is multimodal. Imagine interfaces that adapt in real-time to your gaze. #AI #UI #Innovation',
    tags: ['AI', 'UI', 'Innovation'],
    likes: ['u2'],
    comments: [],
    timestamp: Date.now() - 14400000
  }
];

export const TRENDING_TAGS = ['AI', 'Web3', 'React', 'DesignSystems', 'NextGen', 'OpenSource'];

export const SUGGESTED_FOLLOWS = [
  { id: 'u4', name: 'Dr. Elena Vance', username: 'evance', avatar: 'https://picsum.photos/seed/elena/150' },
  { id: 'u5', name: 'Jordan Peters', username: 'jp_dev', avatar: 'https://picsum.photos/seed/jordan/150' },
  { id: 'u6', name: 'Maya Tech', username: 'mayatech', avatar: 'https://picsum.photos/seed/maya/150' }
];
