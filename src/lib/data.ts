export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Comment {
  id: string;
  videoId: string;
  user: User;
  text: string;
  timestamp: Date;
}

export interface Video {
  id: string;
  user: User;
  src: string;
  thumbnail: string;
  caption: string;
  likes: number;
  commentsCount: number;
}

export const users: User[] = [
  {
    id: 'user-1',
    name: 'dev-dave',
    avatar: 'https://picsum.photos/id/1025/100/100',
  },
  {
    id: 'user-2',
    name: 'react-rachel',
    avatar: 'https://picsum.photos/id/1011/100/100',
  },
  {
    id: 'user-3',
    name: 'css-cathy',
    avatar: 'https://picsum.photos/id/237/100/100',
  },
  {
    id: 'user-4',
    name: 'node-nate',
    avatar: 'https://picsum.photos/id/433/100/100',
  },
];

export const videos: Video[] = [
  {
    id: 'video-1',
    user: users[0],
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnail: 'https://picsum.photos/seed/video-1/540/960',
    caption: 'Having a blast with this new project! #coding #fun',
    likes: 12345,
    commentsCount: 87,
  },
  {
    id: 'video-2',
    user: users[1],
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://picsum.photos/seed/video-2/540/960',
    caption: 'State management in React is getting wild! #react #development',
    likes: 23456,
    commentsCount: 123,
  },
  {
    id: 'video-3',
    user: users[2],
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnail: 'https://picsum.photos/seed/video-3/540/960',
    caption: 'Exploring new CSS features. The future is now! 💅 #css #webdesign',
    likes: 9876,
    commentsCount: 45,
  },
  {
    id: 'video-4',
    user: users[3],
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    thumbnail: 'https://picsum.photos/seed/video-4/540/960',
    caption: 'Building a scalable backend with Node.js. Performance is key. #backend #nodejs',
    likes: 18765,
    commentsCount: 210,
  },
  {
    id: 'video-5',
    user: users[0],
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    thumbnail: 'https://picsum.photos/seed/video-5/540/960',
    caption: 'Weekend getaway! #adventure #travel',
    likes: 34567,
    commentsCount: 301,
  },
    {
    id: 'video-6',
    user: users[1],
    src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    thumbnail: 'https://picsum.photos/seed/video-6/540/960',
    caption: 'Short film I have been working on. #vfx #cinema',
    likes: 54321,
    commentsCount: 1024,
  },
];

export const comments: Comment[] = [
  {
    id: 'comment-1',
    videoId: 'video-1',
    user: users[1],
    text: 'Looks awesome, Dave!',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: 'comment-2',
    videoId: 'video-1',
    user: users[2],
    text: 'So cool! What did you use to build this?',
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    id: 'comment-3',
    videoId: 'video-2',
    user: users[0],
    text: 'I feel that! Reducers all the way.',
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
  },
];
