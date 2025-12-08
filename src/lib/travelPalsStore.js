// Simple in-memory store for Travel Pals mock data
// In production, replace this with actual database

let travelPals = [];

// Mock list of available travelers
export const availableTravelers = [
  {
    id: '1',
    name: 'Sarah Johnson',
    age: 28,
    location: 'New York, USA',
    bio: 'Adventure enthusiast and photography lover. Always ready for the next journey!',
    profilePic: 'https://i.pravatar.cc/150?img=1',
    interests: ['Photography', 'Hiking', 'Food'],
  },
  {
    id: '2',
    name: 'Michael Chen',
    age: 32,
    location: 'Tokyo, Japan',
    bio: 'Tech professional who loves exploring new cultures and cuisines.',
    profilePic: 'https://i.pravatar.cc/150?img=12',
    interests: ['Technology', 'Cuisine', 'Culture'],
  },
  {
    id: '3',
    name: 'Emma Williams',
    age: 25,
    location: 'London, UK',
    bio: 'Travel blogger and digital nomad. Sharing stories from around the world.',
    profilePic: 'https://i.pravatar.cc/150?img=5',
    interests: ['Blogging', 'Writing', 'Adventure'],
  },
  {
    id: '4',
    name: 'David Rodriguez',
    age: 35,
    location: 'Barcelona, Spain',
    bio: 'Architecture lover and history buff. Passionate about European cities.',
    profilePic: 'https://i.pravatar.cc/150?img=33',
    interests: ['Architecture', 'History', 'Art'],
  },
  {
    id: '5',
    name: 'Sophie Anderson',
    age: 29,
    location: 'Sydney, Australia',
    bio: 'Beach lover and water sports enthusiast. Always chasing the sun!',
    profilePic: 'https://i.pravatar.cc/150?img=47',
    interests: ['Beach', 'Surfing', 'Diving'],
  },
  {
    id: '6',
    name: 'James Wilson',
    age: 31,
    location: 'Toronto, Canada',
    bio: 'Outdoor adventurer and wildlife photographer. Nature is my playground.',
    profilePic: 'https://i.pravatar.cc/150?img=15',
    interests: ['Wildlife', 'Hiking', 'Camping'],
  },
  {
    id: '7',
    name: 'Isabella Martinez',
    age: 27,
    location: 'Buenos Aires, Argentina',
    bio: 'Dance instructor and tango enthusiast. Love exploring Latin American culture.',
    profilePic: 'https://i.pravatar.cc/150?img=20',
    interests: ['Dance', 'Music', 'Culture'],
  },
  {
    id: '8',
    name: 'Lucas Schmidt',
    age: 34,
    location: 'Berlin, Germany',
    bio: 'Music producer and nightlife explorer. Always up for a good time!',
    profilePic: 'https://i.pravatar.cc/150?img=51',
    interests: ['Music', 'Nightlife', 'Food'],
  },
  {
    id: '9',
    name: 'Olivia Brown',
    age: 26,
    location: 'Melbourne, Australia',
    bio: 'Coffee connoisseur and bookworm. Love discovering hidden cafes in new cities.',
    profilePic: 'https://i.pravatar.cc/150?img=32',
    interests: ['Coffee', 'Reading', 'Cafes'],
  },
  {
    id: '10',
    name: 'Ahmed Hassan',
    age: 30,
    location: 'Dubai, UAE',
    bio: 'Business traveler and luxury hotel enthusiast. Exploring the world one city at a time.',
    profilePic: 'https://i.pravatar.cc/150?img=45',
    interests: ['Business', 'Luxury', 'Shopping'],
  },
  {
    id: '11',
    name: 'Yuki Tanaka',
    age: 28,
    location: 'Osaka, Japan',
    bio: 'Foodie and street food explorer. Always hunting for the best local eats.',
    profilePic: 'https://i.pravatar.cc/150?img=23',
    interests: ['Food', 'Street Food', 'Cooking'],
  },
  {
    id: '12',
    name: 'Maria Garcia',
    age: 33,
    location: 'Madrid, Spain',
    bio: 'Art historian and museum enthusiast. Passionate about European art and culture.',
    profilePic: 'https://i.pravatar.cc/150?img=9',
    interests: ['Art', 'Museums', 'History'],
  },
  {
    id: '13',
    name: 'Alex Thompson',
    age: 29,
    location: 'Vancouver, Canada',
    bio: 'Ski instructor and mountain enthusiast. Winter sports are my passion!',
    profilePic: 'https://i.pravatar.cc/150?img=38',
    interests: ['Skiing', 'Snowboarding', 'Mountains'],
  },
  {
    id: '14',
    name: 'Priya Patel',
    age: 31,
    location: 'Mumbai, India',
    bio: 'Yoga instructor and wellness advocate. Love exploring spiritual destinations.',
    profilePic: 'https://i.pravatar.cc/150?img=16',
    interests: ['Yoga', 'Wellness', 'Spirituality'],
  },
  {
    id: '15',
    name: 'Thomas Anderson',
    age: 36,
    location: 'Amsterdam, Netherlands',
    bio: 'Cycling enthusiast and sustainable travel advocate. Exploring cities on two wheels.',
    profilePic: 'https://i.pravatar.cc/150?img=52',
    interests: ['Cycling', 'Sustainability', 'Urban Exploration'],
  },
];

export const travelPalsStore = {
  get: () => travelPals,
  
  add: (travelerId) => {
    const traveler = availableTravelers.find(t => t.id === travelerId);
    if (!traveler) {
      throw new Error('Traveler not found');
    }
    
    // Check if already added
    if (travelPals.find(tp => tp.id === travelerId)) {
      throw new Error('Travel pal already added');
    }
    
    const travelPal = {
      ...traveler,
      addedAt: new Date().toISOString(),
    };
    
    travelPals.push(travelPal);
    return travelPal;
  },
  
  remove: (travelerId) => {
    const index = travelPals.findIndex(tp => tp.id === travelerId);
    if (index === -1) {
      throw new Error('Travel pal not found');
    }
    
    travelPals.splice(index, 1);
    return { success: true };
  },
  
  getAll: () => availableTravelers,
};

