import {Route, Routes} from "react-router-dom"
import './App.css'
import About from './pages/About/About.jsx';
import Blog from './pages/Blog/Blog.jsx';
import DetailBlog from './pages/DetailBlog/DetailBlog.jsx';
import Home from './pages/Home/Home';
import Error from "./pages/ErrorPage/Error.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import News from "./pages/News/News.jsx";
import MyNavbar from "./Component/MyNavbar/MyNavbar.jsx";
import Footer from "./Component/Footer/Footer.jsx";


function App() {

  return (
    <>
    <MyNavbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/post" element={<Blog/>}/>
      <Route path="/post/:id" element={<DetailBlog/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/news" element={<News/>}/>
      <Route path="/news/:portal/:index" element={<News/>}/>
      <Route path="*" element={<Error/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App;