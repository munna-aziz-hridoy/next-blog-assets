// lib/data.ts
import { User, Blog, Comment, Category } from "@/types";

export const users: User[] = [
  {
    id: "user_1",
    username: "john_doe",
    email: "john@example.com",
    password: "password123",
    name: "John Doe",
    photoURL:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-01T10:00:00Z",
    updatedAt: "2024-01-01T10:00:00Z",
  },
  {
    id: "user_2",
    username: "jane_smith",
    email: "jane@example.com",
    password: "password123",
    name: "Jane Smith",
    photoURL:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-02T10:00:00Z",
    updatedAt: "2024-01-02T10:00:00Z",
  },
  {
    id: "user_3",
    username: "demo_user",
    email: "demo@example.com",
    password: "password123",
    name: "Demo User",
    photoURL:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-03T10:00:00Z",
    updatedAt: "2024-01-03T10:00:00Z",
  },
  {
    id: "user_4",
    username: "tech_writer",
    email: "tech@example.com",
    password: "password123",
    name: "Tech Writer",
    photoURL:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-04T10:00:00Z",
    updatedAt: "2024-01-04T10:00:00Z",
  },
  {
    id: "user_5",
    username: "lifestyle_blogger",
    email: "lifestyle@example.com",
    password: "password123",
    name: "Lifestyle Blogger",
    photoURL:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    createdAt: "2024-01-05T10:00:00Z",
    updatedAt: "2024-01-05T10:00:00Z",
  },
];

export const blogs: Blog[] = [
  {
    id: "blog_1",
    title: "Getting Started with Next.js 15: A Complete Guide",
    content: `
      <h2>Introduction to Next.js 15</h2>
      <p>Next.js 15 is the latest version of the popular React framework that brings significant improvements in performance, developer experience, and new features. In this comprehensive guide, we'll explore everything you need to know to get started with Next.js 15.</p>
      
      <h3>Key Features of Next.js 15</h3>
      <ul>
        <li><strong>App Router:</strong> The new file-system based router that makes routing more intuitive</li>
        <li><strong>Server Components:</strong> React components that run on the server for better performance</li>
        <li><strong>Streaming:</strong> Progressive rendering for faster page loads</li>
        <li><strong>Turbopack:</strong> The new bundler that's up to 700x faster than Webpack</li>
      </ul>
      
      <h3>Setting Up Your First Project</h3>
      <p>To create a new Next.js 15 project, run the following command:</p>
      <pre><code>npx create-next-app@latest my-app --typescript --tailwind --app</code></pre>
      
      <p>This will create a new project with the latest Next.js features, TypeScript support, and the App Router enabled by default.</p>
      
      <h3>Project Structure</h3>
      <p>The new App Router introduces a different project structure:</p>
      <ul>
        <li><code>app/</code> - Contains all your routes and pages</li>
        <li><code>app/page.tsx</code> - Your home page</li>
        <li><code>app/layout.tsx</code> - Root layout component</li>
        <li><code>app/globals.css</code> - Global styles</li>
      </ul>
      
      <h3>Conclusion</h3>
      <p>Next.js 15 represents a significant step forward in the React ecosystem. With its improved performance, better developer experience, and new features, it's the perfect choice for building modern web applications.</p>
    `,
    excerpt:
      "Learn how to build modern web applications with Next.js 15, the latest version of the popular React framework. Discover new features like the App Router, Server Components, and Turbopack.",
    author: "user_1",
    authorName: "John Doe",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    category: "Technology",
    tags: ["nextjs", "react", "web-development", "typescript", "frontend"],
    coverImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    status: "published",
    readTime: 8,
    likes: ["user_2", "user_3", "user_4"],
    bookmarks: ["user_2", "user_5"],
    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2024-01-10T10:00:00Z",
  },
  {
    id: "blog_2",
    title: "Understanding React Context API: State Management Made Simple",
    content: `
      <h2>What is React Context API?</h2>
      <p>The React Context API is a built-in feature that allows you to share state across your component tree without having to pass props down manually at every level. It's perfect for sharing data that is considered "global" for a tree of React components.</p>
      
      <h3>When to Use Context API</h3>
      <p>Context is designed to share data that can be considered "global" for a tree of React components, such as:</p>
      <ul>
        <li>Current authenticated user</li>
        <li>Theme preferences</li>
        <li>Language preferences</li>
        <li>Application state</li>
      </ul>
      
      <h3>Creating a Context</h3>
      <p>To create a context, use the <code>createContext</code> function:</p>
      <pre><code>const ThemeContext = createContext();</code></pre>
      
      <h3>Providing Context</h3>
      <p>Wrap your component tree with the Context Provider:</p>
      <pre><code>
&lt;ThemeContext.Provider value={theme}&gt;
  &lt;App /&gt;
&lt;/ThemeContext.Provider&gt;
      </code></pre>
      
      <h3>Consuming Context</h3>
      <p>Use the <code>useContext</code> hook to consume the context:</p>
      <pre><code>const theme = useContext(ThemeContext);</code></pre>
      
      <h3>Best Practices</h3>
      <ul>
        <li>Don't overuse Context - it's not meant to replace local state</li>
        <li>Split contexts by concern</li>
        <li>Use Context for truly global state</li>
        <li>Consider performance implications</li>
      </ul>
    `,
    excerpt:
      "Master React Context API for efficient state management. Learn when and how to use Context to avoid prop drilling and share global state across your component tree.",
    author: "user_2",
    authorName: "Jane Smith",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    category: "Technology",
    tags: [
      "react",
      "context-api",
      "state-management",
      "javascript",
      "frontend",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
    status: "published",
    readTime: 6,
    likes: ["user_1", "user_3", "user_4", "user_5"],
    bookmarks: ["user_1", "user_3"],
    createdAt: "2024-01-11T10:00:00Z",
    updatedAt: "2024-01-11T10:00:00Z",
  },
  {
    id: "blog_3",
    title: "Building Custom Hooks in React: A Practical Guide",
    content: `
      <h2>Why Custom Hooks?</h2>
      <p>Custom hooks allow you to extract component logic into reusable functions. They're a powerful way to share stateful logic between components without changing their hierarchy.</p>
      
      <h3>Rules of Hooks</h3>
      <p>Before we dive into custom hooks, remember these rules:</p>
      <ul>
        <li>Only call hooks at the top level</li>
        <li>Only call hooks from React functions</li>
        <li>Hook names must start with "use"</li>
      </ul>
      
      <h3>Creating Your First Custom Hook</h3>
      <p>Let's create a custom hook for managing form state:</p>
      <pre><code>
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };
  
  const reset = () => setValues(initialValues);
  
  return { values, handleChange, reset };
}
      </code></pre>
      
      <h3>Advanced Custom Hooks</h3>
      <p>Custom hooks can also manage side effects:</p>
      <pre><code>
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  const setValue = value => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };
  
  return [storedValue, setValue];
}
      </code></pre>
      
      <h3>Testing Custom Hooks</h3>
      <p>Use <code>@testing-library/react-hooks</code> to test your custom hooks:</p>
      <pre><code>
import { renderHook, act } from '@testing-library/react-hooks';
import { useCounter } from './useCounter';

test('should increment counter', () => {
  const { result } = renderHook(() => useCounter());
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});
      </code></pre>
    `,
    excerpt:
      "Learn how to create powerful and reusable custom hooks in React. This practical guide covers everything from basic hooks to advanced patterns and testing strategies.",
    author: "user_1",
    authorName: "John Doe",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    category: "Technology",
    tags: ["react", "custom-hooks", "javascript", "frontend", "testing"],
    coverImage:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
    status: "published",
    readTime: 10,
    likes: ["user_2", "user_4"],
    bookmarks: ["user_2", "user_3", "user_5"],
    createdAt: "2024-01-12T10:00:00Z",
    updatedAt: "2024-01-12T10:00:00Z",
  },
  {
    id: "blog_4",
    title: "The Art of Mindful Living: Finding Balance in a Digital World",
    content: `
      <h2>What is Mindful Living?</h2>
      <p>Mindful living is the practice of being fully present and engaged in the current moment, without judgment. In our fast-paced, technology-driven world, mindfulness has become an essential tool for maintaining mental health and finding inner peace.</p>
      
      <h3>Digital Detox Strategies</h3>
      <p>Here are some effective strategies to reduce digital overwhelm:</p>
      <ul>
        <li><strong>Set boundaries:</strong> Designate specific times for checking emails and social media</li>
        <li><strong>Create tech-free zones:</strong> Keep bedrooms and dining areas device-free</li>
        <li><strong>Use apps mindfully:</strong> Install apps that promote mindfulness and limit screen time</li>
        <li><strong>Practice digital sabbath:</strong> Take one day per week completely offline</li>
      </ul>
      
      <h3>Mindfulness Practices for Beginners</h3>
      <p>Start with these simple practices:</p>
      <ol>
        <li><strong>Breathing exercises:</strong> Take 5 deep breaths when you feel overwhelmed</li>
        <li><strong>Body scan:</strong> Spend 10 minutes focusing on each part of your body</li>
        <li><strong>Mindful walking:</strong> Pay attention to each step and your surroundings</li>
        <li><strong>Gratitude journaling:</strong> Write down 3 things you're grateful for each day</li>
      </ol>
      
      <h3>Creating a Mindful Environment</h3>
      <p>Your physical space can greatly impact your mental state:</p>
      <ul>
        <li>Declutter regularly</li>
        <li>Add natural elements like plants</li>
        <li>Use calming colors</li>
        <li>Create dedicated spaces for relaxation</li>
      </ul>
      
      <h3>Benefits of Mindful Living</h3>
      <p>Regular mindfulness practice can lead to:</p>
      <ul>
        <li>Reduced stress and anxiety</li>
        <li>Improved focus and concentration</li>
        <li>Better emotional regulation</li>
        <li>Enhanced relationships</li>
        <li>Increased self-awareness</li>
      </ul>
    `,
    excerpt:
      "Discover the art of mindful living in our digital age. Learn practical strategies for digital detox, mindfulness practices, and creating a balanced lifestyle.",
    author: "user_5",
    authorName: "Lifestyle Blogger",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    category: "Lifestyle",
    tags: [
      "mindfulness",
      "wellness",
      "digital-detox",
      "mental-health",
      "balance",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
    status: "published",
    readTime: 7,
    likes: ["user_1", "user_2", "user_3"],
    bookmarks: ["user_1", "user_4", "user_5"],
    createdAt: "2024-01-13T10:00:00Z",
    updatedAt: "2024-01-13T10:00:00Z",
  },
  {
    id: "blog_5",
    title: "Sustainable Travel: How to Explore the World Responsibly",
    content: `
      <h2>What is Sustainable Travel?</h2>
      <p>Sustainable travel is about making conscious choices that minimize your environmental impact and support local communities while still enjoying amazing travel experiences.</p>
      
      <h3>Eco-Friendly Transportation</h3>
      <p>Choose transportation options that have a lower carbon footprint:</p>
      <ul>
        <li><strong>Trains over planes:</strong> For shorter distances, trains are often more eco-friendly</li>
        <li><strong>Public transportation:</strong> Use buses, trams, and subways in cities</li>
        <li><strong>Walking and cycling:</strong> Explore destinations on foot or by bike</li>
        <li><strong>Electric vehicles:</strong> Consider electric car rentals when available</li>
      </ul>
      
      <h3>Responsible Accommodation</h3>
      <p>Look for accommodations that prioritize sustainability:</p>
      <ul>
        <li>Eco-certified hotels and lodges</li>
        <li>Locally-owned guesthouses</li>
        <li>Properties with renewable energy</li>
        <li>Hotels with water conservation programs</li>
      </ul>
      
      <h3>Supporting Local Communities</h3>
      <p>Make sure your travel benefits local people:</p>
      <ul>
        <li>Eat at local restaurants</li>
        <li>Buy souvenirs from local artisans</li>
        <li>Choose local tour guides</li>
        <li>Stay in locally-owned accommodations</li>
      </ul>
      
      <h3>Minimizing Environmental Impact</h3>
      <p>Simple actions can make a big difference:</p>
      <ul>
        <li>Bring a reusable water bottle</li>
        <li>Use eco-friendly toiletries</li>
        <li>Reduce plastic waste</li>
        <li>Respect wildlife and natural areas</li>
      </ul>
    `,
    excerpt:
      "Learn how to travel sustainably and responsibly. Discover eco-friendly transportation, responsible accommodation choices, and ways to support local communities while exploring the world.",
    author: "user_3",
    authorName: "Demo User",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    category: "Travel",
    tags: [
      "sustainable-travel",
      "eco-friendly",
      "responsible-tourism",
      "adventure",
      "environment",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=400&fit=crop",
    status: "published",
    readTime: 9,
    likes: ["user_1", "user_2", "user_4", "user_5"],
    bookmarks: ["user_2", "user_3", "user_5"],
    createdAt: "2024-01-14T10:00:00Z",
    updatedAt: "2024-01-14T10:00:00Z",
  },
  {
    id: "blog_6",
    title: "Modern JavaScript: ES6+ Features You Need to Know",
    content: `
      <h2>Introduction to Modern JavaScript</h2>
      <p>JavaScript has evolved significantly since ES6 (ES2015). Modern JavaScript includes powerful features that make coding more efficient, readable, and maintainable.</p>
      
      <h3>Arrow Functions</h3>
      <p>Arrow functions provide a concise syntax for writing functions:</p>
      <pre><code>
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;
      </code></pre>
      
      <h3>Destructuring</h3>
      <p>Destructuring allows you to extract values from objects and arrays:</p>
      <pre><code>
// Object destructuring
const user = { name: 'John', age: 30 };
const { name, age } = user;

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second] = colors;
      </code></pre>
      
      <h3>Template Literals</h3>
      <p>Template literals make string interpolation much cleaner:</p>
      <pre><code>
const name = 'John';
const greeting = \`Hello, \${name}! Welcome to our blog.\`;
      </code></pre>
      
      <h3>Spread and Rest Operators</h3>
      <p>The spread operator (...) is incredibly versatile:</p>
      <pre><code>
// Copying arrays
const original = [1, 2, 3];
const copy = [...original];

// Merging objects
const obj1 = { foo: 'bar' };
const obj2 = { baz: 'qux' };
const merged = { ...obj1, ...obj2 };
      </code></pre>
      
      <h3>Async/Await</h3>
      <p>Async/await makes asynchronous code much more readable:</p>
      <pre><code>
async function fetchUser(id) {
  try {
    const response = await fetch(\`/api/users/\${id}\`);
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('Error fetching user:', error);
  }
}
      </code></pre>
    `,
    excerpt:
      "Master modern JavaScript with ES6+ features. Learn about arrow functions, destructuring, template literals, spread operators, and async/await for better code.",
    author: "user_4",
    authorName: "Tech Writer",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    category: "Technology",
    tags: ["javascript", "es6", "modern-js", "programming", "web-development"],
    coverImage:
      "https://images.unsplash.com/photo-1667372393086-9d4001d51cf1?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    status: "published",
    readTime: 12,
    likes: ["user_1", "user_2", "user_3"],
    bookmarks: ["user_1", "user_4"],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
];

export const comments: Comment[] = [
  {
    id: "comment_1",
    blogId: "blog_1",
    author: "user_2",
    authorName: "Jane Smith",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    content:
      "Great introduction to Next.js 15! The App Router explanation was very clear. Looking forward to trying out the new features.",
    createdAt: "2024-01-10T12:00:00Z",
    updatedAt: "2024-01-10T12:00:00Z",
  },
  {
    id: "comment_2",
    blogId: "blog_1",
    author: "user_3",
    authorName: "Demo User",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content:
      "Thanks for sharing this comprehensive guide! The project structure explanation really helped me understand the differences from the Pages Router.",
    createdAt: "2024-01-10T14:00:00Z",
    updatedAt: "2024-01-10T14:00:00Z",
  },
  {
    id: "comment_3",
    blogId: "blog_2",
    author: "user_1",
    authorName: "John Doe",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content:
      "Context API is indeed very powerful. Your examples are practical and easy to follow. This will definitely help me refactor some of my existing code.",
    createdAt: "2024-01-11T11:00:00Z",
    updatedAt: "2024-01-11T11:00:00Z",
  },
  {
    id: "comment_4",
    blogId: "blog_2",
    author: "user_4",
    authorName: "Tech Writer",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    content:
      "Excellent breakdown of when to use Context vs local state. The best practices section is particularly valuable for avoiding common pitfalls.",
    createdAt: "2024-01-11T15:00:00Z",
    updatedAt: "2024-01-11T15:00:00Z",
  },
  {
    id: "comment_5",
    blogId: "blog_3",
    author: "user_2",
    authorName: "Jane Smith",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    content:
      "Custom hooks have made my code so much cleaner and more reusable. The testing section is a great addition - testing hooks can be tricky!",
    createdAt: "2024-01-12T13:00:00Z",
    updatedAt: "2024-01-12T13:00:00Z",
  },
  {
    id: "comment_6",
    blogId: "blog_4",
    author: "user_1",
    authorName: "John Doe",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content:
      "This article came at the perfect time. I've been feeling overwhelmed with technology lately, and these mindfulness practices are exactly what I needed.",
    createdAt: "2024-01-13T16:00:00Z",
    updatedAt: "2024-01-13T16:00:00Z",
  },
  {
    id: "comment_7",
    blogId: "blog_5",
    author: "user_5",
    authorName: "Lifestyle Blogger",
    authorPhotoURL:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content:
      "As someone who loves to travel, I appreciate this focus on sustainability. It's important to enjoy the world while preserving it for future generations.",
    createdAt: "2024-01-14T18:00:00Z",
    updatedAt: "2024-01-14T18:00:00Z",
  },
];

export const categories: Category[] = [
  {
    id: "cat_1",
    name: "Technology",
    slug: "technology",
    description:
      "Latest tech trends, programming tutorials, and software development insights",
    blogCount: 4,
  },
  {
    id: "cat_2",
    name: "Lifestyle",
    slug: "lifestyle",
    description: "Wellness, mindfulness, and personal development articles",
    blogCount: 1,
  },
  {
    id: "cat_3",
    name: "Travel",
    slug: "travel",
    description: "Travel guides, sustainable tourism, and adventure stories",
    blogCount: 1,
  },
  {
    id: "cat_4",
    name: "Food",
    slug: "food",
    description: "Recipes, cooking tips, and culinary adventures",
    blogCount: 0,
  },
  {
    id: "cat_5",
    name: "Health",
    slug: "health",
    description: "Physical and mental health, fitness, and wellness tips",
    blogCount: 0,
  },
  {
    id: "cat_6",
    name: "Business",
    slug: "business",
    description: "Entrepreneurship, career advice, and business insights",
    blogCount: 0,
  },
];

// Helper functions for data manipulation
export const findUserByCredentials = (
  username: string,
  password: string
): User | undefined => {
  // In a real app, you'd hash the password and check against hashed values
  return users.find(
    (user) =>
      (user.username === username || user.email === username) &&
      user.password === password
  );
};

export const findUserById = (id: string): User | undefined => {
  return users.find((user) => user.id === id);
};

export const createUser = (
  userData: Omit<User, "id" | "createdAt" | "updatedAt">
): User => {
  const newUser: User = {
    id: `user_${Date.now()}`,
    ...userData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  users.push(newUser);
  return newUser;
};

export const createBlog = (
  blogData: Omit<Blog, "id" | "createdAt" | "updatedAt" | "likes" | "bookmarks">
): Blog => {
  const newBlog: Blog = {
    id: `blog_${Date.now()}`,
    ...blogData,
    likes: [],
    bookmarks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  blogs.push(newBlog);
  return newBlog;
};

export const updateBlog = (
  id: string,
  blogData: Partial<
    Omit<Blog, "id" | "createdAt" | "author" | "likes" | "bookmarks">
  >
): Blog | null => {
  const blogIndex = blogs.findIndex((blog) => blog.id === id);
  if (blogIndex !== -1) {
    blogs[blogIndex] = {
      ...blogs[blogIndex],
      ...blogData,
      updatedAt: new Date().toISOString(),
    };
    return blogs[blogIndex];
  }
  return null;
};

export const deleteBlog = (id: string): Blog | null => {
  const blogIndex = blogs.findIndex((blog) => blog.id === id);
  if (blogIndex !== -1) {
    const deletedBlog = blogs.splice(blogIndex, 1)[0];
    // Also delete related comments
    const commentIndices = comments
      .map((comment, index) => (comment.blogId === id ? index : -1))
      .filter((index) => index !== -1)
      .reverse(); // Reverse to delete from end to start

    commentIndices.forEach((index) => comments.splice(index, 1));
    return deletedBlog;
  }
  return null;
};

export const createComment = (
  commentData: Omit<Comment, "id" | "createdAt" | "updatedAt">
): Comment => {
  const newComment: Comment = {
    id: `comment_${Date.now()}`,
    ...commentData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  comments.push(newComment);
  return newComment;
};

export const updateComment = (
  id: string,
  commentData: Partial<Omit<Comment, "id" | "createdAt" | "author" | "blogId">>
): Comment | null => {
  const commentIndex = comments.findIndex((comment) => comment.id === id);
  if (commentIndex !== -1) {
    comments[commentIndex] = {
      ...comments[commentIndex],
      ...commentData,
      updatedAt: new Date().toISOString(),
    };
    return comments[commentIndex];
  }
  return null;
};

export const deleteComment = (id: string): Comment | null => {
  const commentIndex = comments.findIndex((comment) => comment.id === id);
  if (commentIndex !== -1) {
    const deletedComment = comments.splice(commentIndex, 1)[0];
    return deletedComment;
  }
  return null;
};

export const findCommentById = (id: string): Comment | undefined => {
  return comments.find((comment) => comment.id === id);
};

export const getCommentsByBlogId = (blogId: string): Comment[] => {
  return comments.filter((comment) => comment.blogId === blogId);
};

export const getBlogsByCategory = (categorySlug: string): Blog[] => {
  return blogs.filter(
    (blog) => blog.category.toLowerCase() === categorySlug.toLowerCase()
  );
};

export const getFeaturedBlogs = (): Blog[] => {
  // Return blogs with most likes
  return [...blogs].sort((a, b) => b.likes.length - a.likes.length).slice(0, 5);
};

export const getRecentBlogs = (): Blog[] => {
  // Return most recent blogs
  return [...blogs]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);
};

export const searchBlogs = (query: string): Blog[] => {
  const lowercaseQuery = query.toLowerCase();
  return blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(lowercaseQuery) ||
      blog.excerpt.toLowerCase().includes(lowercaseQuery) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const getUserBlogs = (userId: string): Blog[] => {
  return blogs.filter((blog) => blog.author === userId);
};

export const getUserLikedBlogs = (userId: string): Blog[] => {
  return blogs.filter((blog) => blog.likes.includes(userId));
};

export const getUserBookmarkedBlogs = (userId: string): Blog[] => {
  return blogs.filter((blog) => blog.bookmarks.includes(userId));
};
