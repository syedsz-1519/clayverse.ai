import { Route, Routes } from 'react-router-dom';
import AppShell from './layout/AppShell';
import HomePage from './pages/HomePage';
import TracksPage from './pages/TracksPage';
import TrackPage from './pages/TrackPage';
import CoursePage from './pages/CoursePage';
import ArticlePage from './pages/ArticlePage';
import SearchPage from './pages/SearchPage';
import PracticePage from './pages/PracticePage';
import GlossaryPage from './pages/GlossaryPage';
import ResourcesPage from './pages/ResourcesPage';
import InterviewPage from './pages/InterviewPage';
import DashboardPage from './pages/DashboardPage';
import BookmarksPage from './pages/BookmarksPage';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="tracks" element={<TracksPage />} />
        <Route path="tracks/:trackSlug" element={<TrackPage />} />
        <Route path="courses/:courseSlug" element={<CoursePage />} />
        <Route path="articles/:articleSlug" element={<ArticlePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="practice" element={<PracticePage />} />
        <Route path="glossary" element={<GlossaryPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="interview" element={<InterviewPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="bookmarks" element={<BookmarksPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
