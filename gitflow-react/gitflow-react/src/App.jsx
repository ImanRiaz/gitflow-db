import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import TabBar from './components/layout/TabBar'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import FeedPage from './pages/FeedPage'
import ProfilePage from './pages/ProfilePage'
import RepoViewPage from './pages/RepoViewPage'
import EditorPage from './pages/EditorPage'
import CreateRepoPage from './pages/CreateRepoPage'
import UploadPage from './pages/UploadPage'

export default function App() {
  const location = useLocation()
  const isAuth = location.pathname === '/signin' || location.pathname === '/signup'

  return (
    <div className="min-h-screen bg-gf-bg font-outfit">
      {!isAuth && <Navbar />}
      {!isAuth && <TabBar />}
      <div className="page-animate">
        <Routes>
          <Route path="/" element={<FeedPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/repo" element={<RepoViewPage />} />
          <Route path="/editor" element={<EditorPage />} />
          <Route path="/create" element={<CreateRepoPage />} />
          <Route path="/upload" element={<UploadPage />} />
        </Routes>
      </div>
    </div>
  )
}
