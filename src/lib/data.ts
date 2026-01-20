import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export type User = {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  bio: string;
  followers: number;
  following: number;
  isPrivate: boolean;
};

export type Comment = {
  id: string;
  user: Pick<User, 'id' | 'username'>;
  text: string;
  timestamp: string;
};

export type Post = {
  id: string;
  author: User;
  imageUrl: string;
  imageDescription: string;
  imageHint: string;
  caption: string;
  hashtags: string[];
  location: string;
  taggedUsers: Pick<User, 'id' | 'username'>[];
  likes: number;
  comments: Comment[];
  timestamp: string;
};

export type Notification = {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  fromUser: Pick<User, 'id' | 'username' | 'avatarUrl'>;
  post?: Pick<Post, 'id' | 'imageUrl'>;
  timestamp: string;
};

export type Message = {
    id: string;
    sender: Pick<User, 'id' | 'username'>;
    text: string;
    timestamp: string;
};

export type Conversation = {
    id: string;
    participant: Pick<User, 'id' | 'username' | 'avatarUrl' | 'fullName'>;
    messages: Message[];
    lastMessageTimestamp: string;
};

export const users: User[] = [
  { id: 'user-1', username: 'alexdoe', fullName: 'Alex Doe', avatarUrl: findImage('user-1'), bio: 'Photographer & Traveler. Capturing moments from around the world.', followers: 1245, following: 300, isPrivate: false },
  { id: 'user-2', username: 'janesmith', fullName: 'Jane Smith', avatarUrl: findImage('user-2'), bio: 'Food blogger and recipe developer. Lover of all things delicious.', followers: 5890, following: 50, isPrivate: false },
  { id: 'user-3', username: 'samwilson', fullName: 'Sam Wilson', avatarUrl: findImage('user-3'), bio: 'Fitness enthusiast and personal trainer.', followers: 2300, following: 150, isPrivate: true },
  { id: 'user-4', username: 'caseyjordan', fullName: 'Casey Jordan', avatarUrl: findImage('user-4'), bio: 'Urban explorer and street artist.', followers: 890, following: 890, isPrivate: false },
  { id: 'user-5', username: 'taylorroot', fullName: 'Taylor Root', avatarUrl: findImage('user-5'), bio: 'Just a person.', followers: 100, following: 200, isPrivate: false },
];

export const posts: Post[] = [
  {
    id: 'post-1',
    author: users[0],
    imageUrl: findImage('post-1'),
    imageDescription: 'A beautiful mountain landscape at sunrise.',
    imageHint: 'mountain landscape',
    caption: 'Golden hour in the mountains. Absolutely breathtaking.',
    hashtags: ['#mountains', '#sunrise', '#nature', '#travel'],
    location: 'Swiss Alps, Switzerland',
    taggedUsers: [],
    likes: 152,
    comments: [
      { id: 'c-1-1', user: users[1], text: 'Wow, stunning shot!', timestamp: '2 hours ago' },
      { id: 'c-1-2', user: users[2], text: 'I need to go there!', timestamp: '1 hour ago' },
    ],
    timestamp: '3 hours ago',
  },
  {
    id: 'post-2',
    author: users[1],
    imageUrl: findImage('post-2'),
    imageDescription: 'A close-up of a delicious plate of pasta.',
    imageHint: 'food pasta',
    caption: 'Homemade pesto pasta for dinner tonight. Simply the best!',
    hashtags: ['#foodie', '#pasta', '#homemade', '#dinner'],
    location: 'Rome, Italy',
    taggedUsers: [users[0]],
    likes: 340,
    comments: [],
    timestamp: '5 hours ago',
  },
    {
    id: 'post-3',
    author: users[3],
    imageUrl: findImage('post-3'),
    imageDescription: 'A city skyline at night with glittering lights.',
    imageHint: 'city night',
    caption: 'City of stars ✨',
    hashtags: ['#cityscape', '#nightlife', '#urban'],
    location: 'Tokyo, Japan',
    taggedUsers: [],
    likes: 580,
    comments: [
        { id: 'c-3-1', user: users[0], text: 'Incredible view!', timestamp: '4 hours ago' },
    ],
    timestamp: '1 day ago',
  },
  {
    id: 'post-5',
    author: users[4],
    imageUrl: findImage('post-5'),
    imageDescription: 'A cute puppy playing in a field of grass.',
    imageHint: 'cute puppy',
    caption: 'Weekend mood with my best friend.',
    hashtags: ['#dogsofinstagram', '#puppylove', '#weekend'],
    location: 'Golden Gate Park, San Francisco',
    taggedUsers: [],
    likes: 1290,
    comments: [
        { id: 'c-5-1', user: users[1], text: 'So cute!', timestamp: '1 day ago' },
        { id: 'c-5-2', user: users[2], text: 'I want a puppy now!', timestamp: '23 hours ago' },
        { id: 'c-5-3', user: users[3], text: 'Adorable!', timestamp: '22 hours ago' },
    ],
    timestamp: '2 days ago',
  },
];

export const notifications: Notification[] = [
  { id: 'notif-1', type: 'follow', fromUser: users[1], timestamp: '15 minutes ago' },
  { id: 'notif-2', type: 'like', fromUser: users[2], post: { id: 'post-1', imageUrl: findImage('post-1') }, timestamp: '1 hour ago' },
  { id: 'notif-3', type: 'comment', fromUser: users[1], post: { id: 'post-1', imageUrl: findImage('post-1') }, timestamp: '2 hours ago' },
  { id: 'notif-4', type: 'mention', fromUser: users[1], post: { id: 'post-2', imageUrl: findImage('post-2') }, timestamp: '5 hours ago' },
    { id: 'notif-5', type: 'follow', fromUser: users[3], timestamp: '1 day ago' },
];

export const conversations: Conversation[] = [
    {
        id: 'conv-1',
        participant: users[1],
        lastMessageTimestamp: '10 min ago',
        messages: [
            { id: 'm-1-1', sender: users[1], text: 'Hey, saw your latest post, awesome shot!', timestamp: '10 min ago' },
            { id: 'm-1-2', sender: users[0], text: 'Thanks so much! Appreciate it.', timestamp: '8 min ago' },
        ],
    },
    {
        id: 'conv-2',
        participant: users[2],
        lastMessageTimestamp: '1 hour ago',
        messages: [
            { id: 'm-2-1', sender: users[2], text: 'Are we still on for that workout tomorrow?', timestamp: '1 hour ago' },
        ],
    },
    {
        id: 'conv-3',
        participant: users[3],
        lastMessageTimestamp: '3 days ago',
        messages: [
            { id: 'm-3-1', sender: users[3], text: 'Loved the mural you posted!', timestamp: '3 days ago' },
            { id: 'm-3-2', sender: users[0], text: 'Thanks! It was a great find.', timestamp: '3 days ago' },
        ],
    },
];

export const allPosts = [ ...posts,
  {
    id: 'post-4', author: users[0], imageUrl: findImage('post-4'), imageDescription: 'A person hiking on a forest trail.', imageHint: 'hiking forest', caption: 'Lost in the woods.', hashtags: [], location: 'Muir Woods, CA', taggedUsers: [], likes: 32, comments: [], timestamp: '3 days ago',
  },
  {
    id: 'post-6', author: users[1], imageUrl: findImage('post-6'), imageDescription: 'Abstract architectural details of a modern building.', imageHint: 'modern architecture', caption: 'Lines and shadows.', hashtags: [], location: 'Chicago, IL', taggedUsers: [], likes: 120, comments: [], timestamp: '4 days ago',
  },
  {
    id: 'post-7', author: users[2], imageUrl: findImage('post-7'), imageDescription: 'A serene beach with turquoise water.', imageHint: 'beach tropical', caption: 'Paradise found.', hashtags: [], location: 'Maldives', taggedUsers: [], likes: 450, comments: [], timestamp: '5 days ago',
  },
  {
    id: 'post-8', author: users[3], imageUrl: findImage('post-8'), imageDescription: 'A vibrant street art mural.', imageHint: 'street art', caption: 'Art is everywhere.', hashtags: [], location: 'Brooklyn, NY', taggedUsers: [], likes: 210, comments: [], timestamp: '5 days ago',
  },
  {
    id: 'post-9', author: users[4], imageUrl: findImage('post-9'), imageDescription: 'A person working on a laptop in a cozy cafe.', imageHint: 'cafe working', caption: 'My office for the day.', hashtags: [], location: 'Paris, France', taggedUsers: [], likes: 88, comments: [], timestamp: '6 days ago',
  },
  {
    id: 'post-10', author: users[0], imageUrl: findImage('post-10'), imageDescription: 'A cat sleeping in a sunbeam.', imageHint: 'cat sleeping', caption: 'The simple life.', hashtags: [], location: 'Home', taggedUsers: [], likes: 980, comments: [], timestamp: '1 week ago',
  },
   {
    id: 'post-11', author: users[2], imageUrl: findImage('post-11'), imageDescription: 'A field of wildflowers.', imageHint: 'wildflowers field', caption: 'Spring has sprung', hashtags: [], location: 'Antelope Valley, CA', taggedUsers: [], likes: 455, comments: [], timestamp: '1 week ago',
  },
   {
    id: 'post-12', author: users[3], imageUrl: findImage('post-12'), imageDescription: 'A desert landscape with cacti.', imageHint: 'desert cactus', caption: 'Desert vibes', hashtags: [], location: 'Joshua Tree, CA', taggedUsers: [], likes: 321, comments: [], timestamp: '2 weeks ago',
  },
];
