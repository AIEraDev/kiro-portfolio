import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'E-Commerce Platform',
    description: 'Modern shopping experience with real-time inventory and seamless checkout',
    longDescription:
      'A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include real-time inventory management, secure payment processing with Stripe, user authentication, product search and filtering, shopping cart functionality, and an admin dashboard for managing products and orders. The platform is fully responsive and optimized for performance.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express', 'Tailwind CSS'],
    category: 'Web Development',
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/user/ecommerce',
    featured: true,
  },
  {
    id: 'project-2',
    title: 'Task Management App',
    description: 'Collaborative task tracking with real-time updates and team features',
    longDescription:
      'A comprehensive task management application designed for teams. Built with React and Firebase, it offers real-time collaboration, drag-and-drop task organization, project boards, team member assignments, deadline tracking, and notification systems. The app includes dark mode support and is fully responsive across all devices.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
    technologies: ['React', 'Firebase', 'TypeScript', 'Material-UI', 'Redux'],
    category: 'Web Development',
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/user/task-manager',
    featured: true,
  },
  {
    id: 'project-3',
    title: 'Fitness Tracking Mobile App',
    description: 'Track workouts, nutrition, and progress with beautiful visualizations',
    longDescription:
      'A native mobile application for iOS and Android that helps users track their fitness journey. Features include workout logging, nutrition tracking, progress charts, goal setting, exercise library with animations, social sharing, and integration with health apps. Built with React Native for cross-platform compatibility.',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Redux', 'Chart.js'],
    category: 'Mobile',
    demoUrl: 'https://demo.example.com',
    featured: false,
  },
  {
    id: 'project-4',
    title: 'Brand Identity Design',
    description: 'Complete brand identity system for a modern tech startup',
    longDescription:
      'A comprehensive brand identity project including logo design, color palette, typography system, brand guidelines, business card designs, letterhead, and social media templates. The design system emphasizes modern aesthetics with a focus on technology and innovation. Delivered with complete brand guidelines documentation.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    technologies: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'InDesign'],
    category: 'Design',
    featured: false,
  },
  {
    id: 'project-5',
    title: 'Real Estate Listing Platform',
    description: 'Property search and listing platform with advanced filtering',
    longDescription:
      'A modern real estate platform that connects buyers, sellers, and agents. Features include advanced property search with filters, interactive maps, virtual tours, mortgage calculator, saved searches, agent profiles, and appointment scheduling. Built with Next.js for optimal SEO and performance.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Mapbox', 'Prisma', 'Tailwind CSS'],
    category: 'Web Development',
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/user/real-estate',
    featured: true,
  },
  {
    id: 'project-6',
    title: 'Weather Forecast App',
    description: 'Beautiful weather app with detailed forecasts and radar maps',
    longDescription:
      'A sleek weather application providing accurate forecasts, hourly predictions, and interactive radar maps. Features include location-based weather, severe weather alerts, air quality index, UV index, and customizable widgets. Built with React Native for both iOS and Android platforms with smooth animations and intuitive UI.',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop',
    technologies: ['React Native', 'TypeScript', 'OpenWeather API', 'Animated API'],
    category: 'Mobile',
    githubUrl: 'https://github.com/user/weather-app',
    featured: false,
  },
  {
    id: 'project-7',
    title: 'Restaurant Website Redesign',
    description: 'Modern website redesign with online ordering and reservations',
    longDescription:
      'A complete website redesign for a local restaurant chain. The project includes a modern, appetizing design with high-quality food photography, online menu with filtering, table reservation system, online ordering integration, location finder, and mobile-first responsive design. Focus on fast loading times and accessibility.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
    technologies: ['React', 'Gatsby', 'Contentful', 'Stripe', 'Google Maps API'],
    category: 'Web Development',
    demoUrl: 'https://demo.example.com',
    featured: false,
  },
  {
    id: 'project-8',
    title: 'UI/UX Design System',
    description: 'Comprehensive design system with reusable components and guidelines',
    longDescription:
      'A complete design system created for a SaaS product, including a component library, design tokens, accessibility guidelines, and usage documentation. The system ensures consistency across all product touchpoints and includes light/dark mode variants. Built in Figma with auto-layout and variants for easy maintenance.',
    image: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?w=800&h=600&fit=crop',
    technologies: ['Figma', 'Design Tokens', 'Storybook', 'React'],
    category: 'Design',
    featured: true,
  },
];

export const projectCategories = ['All', 'Web Development', 'Mobile', 'Design'];
