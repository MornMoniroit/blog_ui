"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// 1. Define Comment Type
export type Comment = {
  id: string;
  author: string;
  text: string;
  date: string;
  avatar?: string;
};

// 1. Define the Article Type
export type Article = {
  id: string;
  title: string;
  content: string;
  date: string;
  tags?: string[];
  category?: string;
  author?: string;
  image?: string;
  likes: number;
  liked: boolean;
  comments: Comment[];
  commentCount: number;
};

// 2. Define Context Type
type BlogContextType = {
  articles: Article[];
  addArticle: (article: Article) => void;
  addPost?: (article: Article) => void;
  updateArticle: (id: string, updated: Article) => void;
  deleteArticle: (id: string) => void;
  getArticle: (id: string) => Article | undefined;
  getPostById: (id: string) => Article | undefined;
  toggleLike: (articleId: string) => void;
  addComment: (articleId: string, comment: Comment) => void;
  deleteComment: (articleId: string, commentId: string) => void;
  role: string;
  setRole: (role: string) => void;
};

const BlogContext = createContext<BlogContextType | undefined>(undefined);

// 3. Initial Mock Data
const initialArticles: Article[] = [
  {
    id: '1',
    title: 'Albert Einstein\'s quote for inspiration',
    content: 'I alone cannot change the world, but I can cast a stone across the water to create many ripples. Every action we take, no matter how small, has the potential to create meaningful change. Let\'s explore how great minds have influenced the world through their wisdom and determination.',
    date: '15/03/2025',
    tags: ['inspiration', 'quotes', 'wisdom'],
    category: 'Philosophy',
    author: 'Simon',
    image: '/images/card1.svg',
    likes: 324,
    liked: false,
    commentCount: 12,
    comments: [
      {
        id: 'c1',
        author: 'Emma Wilson',
        text: 'This is such an inspiring quote! Albert Einstein really knew how to motivate people.',
        date: '15/03/2025 - 2:30 PM',
        avatar: 'EW'
      },
      {
        id: 'c2',
        author: 'Michael Chen',
        text: 'The ripple effect is real. Small actions can lead to huge changes over time.',
        date: '15/03/2025 - 3:15 PM',
        avatar: 'MC'
      },
      {
        id: 'c3',
        author: 'Sarah Johnson',
        text: 'Love this perspective. We often underestimate our individual impact.',
        date: '15/03/2025 - 4:00 PM',
        avatar: 'SJ'
      },
    ]
  },
  {
    id: '2',
    title: 'We have to start with what we believe in',
    content: 'The foundation of any successful journey begins with strong beliefs and clear values. In this article, we explore how conviction shapes our decisions and drives us toward meaningful goals. Discover the power of believing in something greater than yourself.',
    date: '12/03/2025',
    tags: ['motivation', 'success', 'beliefs'],
    category: 'Personal Development',
    author: 'Simon',
    image: '/images/card2.svg',
    likes: 567,
    liked: false,
    commentCount: 18,
    comments: [
      {
        id: 'c1',
        author: 'John Davis',
        text: 'Belief is the foundation of everything. Without it, we cannot move forward.',
        date: '12/03/2025 - 1:45 PM',
        avatar: 'JD'
      },
      {
        id: 'c2',
        author: 'Lisa Anderson',
        text: 'This resonates so much with my current journey. Thank you for sharing!',
        date: '12/03/2025 - 2:20 PM',
        avatar: 'LA'
      },
    ]
  },
  {
    id: '3',
    title: 'Don\'t compare yourself to others.',
    content: 'A look about the blog and a description of the blog concept. Here we will discuss in more detail the problems of non-comparable simplicity from the printing industry, and using graphic designers. A look about the blog and a description of the blog concept. Here we will discuss in more detail the problems of non-comparable simplicity from the printing industry, and using graphic designers. production of incomprehensible simplicity from the printing industry, and using graphic designers.',
    date: '31/05/2025',
    tags: ['selfcare', 'mindset', 'growth'],
    category: 'Lifestyle',
    author: 'Simon',
    image: '/images/card3.svg',
    likes: 892,
    liked: false,
    commentCount: 25,
    comments: [
      {
        id: 'c1',
        author: 'Alex Turner',
        text: 'This is the most important life lesson. Comparison steals joy.',
        date: '31/05/2025 - 10:00 AM',
        avatar: 'AT'
      },
      {
        id: 'c2',
        author: 'Maria Garcia',
        text: 'Finally someone said it! We need to focus on our own journey.',
        date: '31/05/2025 - 11:30 AM',
        avatar: 'MG'
      },
    ]
  },
  {
    id: '4',
    title: 'Photography in the modern age',
    content: 'Exploring the evolution of photography and how digital technology has transformed visual storytelling. From traditional cameras to smartphone photography, discover the revolution in how we capture and share moments.',
    date: '28/05/2025',
    tags: ['photography', 'technology', 'visual'],
    category: 'Technology',
    author: 'Sarah',
    image: '/images/card4.svg',
    likes: 456,
    liked: false,
    commentCount: 8,
    comments: [
      {
        id: 'c1',
        author: 'Tom Wilson',
        text: 'Photography has truly evolved. The smartphone revolution changed everything.',
        date: '28/05/2025 - 5:15 PM',
        avatar: 'TW'
      },
    ]
  },
  {
    id: '5',
    title: 'The art of meaningful conversation',
    content: 'In our digital age, meaningful conversations have become increasingly rare. Learn how to engage in deeper discussions, listen actively, and connect with others on a more profound level.',
    date: '25/05/2025',
    tags: ['communication', 'relationships', 'mindfulness'],
    category: 'Lifestyle',
    author: 'Emma',
    image: '/images/card5.svg',
    likes: 678,
    liked: false,
    commentCount: 14,
    comments: [
      {
        id: 'c1',
        author: 'Sophie Brown',
        text: 'We need more real conversations in this world. Thank you for this reminder.',
        date: '25/05/2025 - 3:45 PM',
        avatar: 'SB'
      },
    ]
  },
  {
    id: '6',
    title: 'Finding calm in a chaotic world',
    content: 'Practical strategies for managing stress and finding peace in your daily life. Discover mindfulness techniques and lifestyle changes that can help you create a more balanced existence.',
    date: '20/05/2025',
    tags: ['wellness', 'mindfulness', 'peace'],
    category: 'Health',
    author: 'John',
    image: '/images/card6.svg',
    likes: 743,
    liked: false,
    commentCount: 20,
    comments: [
      {
        id: 'c1',
        author: 'Rachel Miller',
        text: 'This article came at the perfect time for me. Mindfulness is truly life-changing.',
        date: '20/05/2025 - 7:30 PM',
        avatar: 'RM'
      },
    ]
  },
];

// Fallback/default context used when no provider is present (useful for local dev)
const defaultRole = 'Admin';
const defaultBlogContext: BlogContextType = {
  articles: initialArticles,
  addArticle: () => {},
  addPost: () => {},
  updateArticle: () => {},
  deleteArticle: () => {},
  getArticle: (id: string) => initialArticles.find((a) => a.id === id),
  getPostById: (id: string) => initialArticles.find((a) => a.id === id),
  toggleLike: () => {},
  addComment: () => {},
  deleteComment: () => {},
  role: defaultRole,
  setRole: () => {},
};

export const BlogProvider = ({ children }: { children: ReactNode }) => {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [role, setRole] = useState<string>(defaultRole);

  const addArticle = (article: Article) => {
    setArticles([...articles, article]);
  };

  const addPost = (article: Article) => addArticle(article);

  const updateArticle = (id: string, updated: Article) => {
    setArticles(articles.map((art) => (art.id === id ? updated : art)));
  };

  const deleteArticle = (id: string) => {
    setArticles(articles.filter((art) => art.id !== id));
  };

  const getArticle = (id: string) => articles.find((art) => art.id === id);
  const getPostById = (id: string) => getArticle(id);

  const toggleLike = (articleId: string) => {
    setArticles(articles.map((article) => {
      if (article.id === articleId) {
        return {
          ...article,
          liked: !article.liked,
          likes: article.liked ? article.likes - 1 : article.likes + 1,
        };
      }
      return article;
    }));
  };

  const addComment = (articleId: string, comment: Comment) => {
    setArticles(articles.map((article) => {
      if (article.id === articleId) {
        return {
          ...article,
          comments: [...article.comments, comment],
          commentCount: article.commentCount + 1,
        };
      }
      return article;
    }));
  };

  const deleteComment = (articleId: string, commentId: string) => {
    setArticles(articles.map((article) => {
      if (article.id === articleId) {
        return {
          ...article,
          comments: article.comments.filter((c) => c.id !== commentId),
          commentCount: Math.max(0, article.commentCount - 1),
        };
      }
      return article;
    }));
  };

  return (
    <BlogContext.Provider value={{ articles, addArticle, addPost, updateArticle, deleteArticle, getArticle, getPostById, toggleLike, addComment, deleteComment, role, setRole }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    return defaultBlogContext;
  }
  return context;
};