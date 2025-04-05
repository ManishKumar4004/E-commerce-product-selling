// import logo from './logo.svg';
// import './App.css';
import Createpost from "./pages/Createpost.jsx";
import Home from "./pages/Home.jsx";
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import { routhpath } from "./routes/route.js";
import AllPosts from "./pages/AllPosts.jsx";
// import Header from './components/Header.jsx';
function App() {
  return (
    <Router>
      <Routes>
        <Route path={routhpath.home} element={<Home />} />
        <Route path={routhpath.create} element={<Createpost />} />
        <Route path={routhpath.posts} element={<AllPosts />} />
      </Routes>
    </Router>
    // <Home />
  );
}

export default App;
