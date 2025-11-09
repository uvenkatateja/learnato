import { createBrowserRouter } from 'react-router-dom';
import LandingPage from '@/pages/LandingPage';
import HomePage from '@/features/posts/pages/HomePage';
import PostDetailPage from '@/features/posts/pages/PostDetailPage';
import CreatePostPage from '@/features/posts/pages/CreatePostPage';
import { MainLayout } from '@/components/layout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: '/home',
        element: <HomePage />,
      },
      {
        path: '/posts/:id',
        element: <PostDetailPage />,
      },
      {
        path: '/create',
        element: <CreatePostPage />,
      },
    ],
  },
]);
