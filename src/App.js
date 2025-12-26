import './App.css';
import './components/Header/Header.jsx';
import Header from './components/Header/Header.jsx';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import Profile from './components/Profile/Profile.jsx';
import Friends from './components/Friends/Friends.jsx';
import Messages from './components/Messages/Messages.jsx';
import Users from './components/Users/Users.jsx';
import News from './components/News/News.jsx';
import Musics from './components/Musics/Musics.jsx';
import Settings from './components/Settings/Settings.jsx';
import Footer from './components/Footer/Footer.jsx';
import { BrowserRouter, Route, Routes } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <div className="mainLayout">
          <Sidebar />
          <main className="content">
            <Routes>
              <Route path="/profile" element={<Profile />} />
              <Route path="/friends" element={<Friends />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/users" element={<Users />} />
              <Route path="/news" element={<News />} />
              <Route path="/musics" element={<Musics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}



export default App;
