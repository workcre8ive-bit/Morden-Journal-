import { BlogPost } from './types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Minimalist Design',
    excerpt: 'Exploring how simplicity is becoming the ultimate sophistication in modern digital interfaces.',
    content: `
      Minimalism is not just about having less; it is about being more. In the digital age, we are bombarded with information. A minimalist design approach helps users focus on what truly matters.
      
      ## Why Minimalism?
      
      1. **Reduced Cognitive Load**: By stripping away unnecessary elements, we allow the user's brain to process the core message faster.
      2. **Improved Performance**: Fewer elements often mean faster loading times, which is crucial for SEO and user retention.
      3. **Timelessness**: Trends come and go, but simplicity remains elegant.
      
      ## How to Achieve It
      
      Start by asking: "Does this element serve a purpose?" If the answer isn't a definitive yes, consider removing it. Use negative space (whitespace) as a primary design tool rather than just "empty space."
    `,
    author: 'Elena Rossi',
    date: 'May 10, 2024',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&q=80&w=1000',
    readTime: '5 min'
  },
  {
    id: '2',
    title: 'Sustainable Living in a Fast-Paced World',
    excerpt: 'Practical tips for reducing your carbon footprint without sacrificing your modern lifestyle.',
    content: `
      Living sustainably doesn't mean moving to a cabin in the woods. It's about making conscious choices every day that add up to a significant impact.
      
      ## Simple Changes
      
      - **Switch to LED**: One of the easiest ways to save energy at home.
      - **Mindful Consumption**: Buy quality over quantity. Choose products that are built to last.
      - **Reduce Waste**: Composting and recycling are great, but reducing what you bring home is even better.
    `,
    author: 'Marcus Thorne',
    date: 'May 8, 2024',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000',
    readTime: '7 min'
  },
  {
    id: '3',
    title: 'Getting Started with React 19',
    excerpt: 'A deep dive into the newest features of React and how they simplify complex UI state management.',
    content: `
      React 19 brings a host of new features that make building complex applications easier and more efficient. From the new Compiler to improved Server Components support.
      
      ## Key Features
      
      - **The React Compiler**: Automatically optimizes your components for performance.
      - **Actions**: Simplifying form handling and state transitions.
      - **Document Metadata**: Managing SEO tags directly in components.
    `,
    author: 'David Chen',
    date: 'May 5, 2024',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000',
    readTime: '10 min'
  },
  {
    id: '4',
    title: 'Hidden Gems of the Mediterranean',
    excerpt: 'Beyond the tourist traps: discovering the quiet coastal towns that still hold their ancient charm.',
    content: `
      The Mediterranean is more than just crowded beaches and luxury resorts. If you look closely, you can still find pockets of untouched beauty.
      
      ## Where to Go
      
      Exploring the Peloponnese in Greece or the rugged coastline of Alentejo in Portugal reveals a different side of Europe.
    `,
    author: 'Sophia Moretti',
    date: 'May 1, 2024',
    category: 'Travel',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1000',
    readTime: '6 min'
  }
];
