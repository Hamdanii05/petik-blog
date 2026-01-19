import Article from "../../Component/Article/Article";
import Navbar from "../../Component/Navbar/Navbar";
import post from "../../post.json"

const Blog = () => {
    return(
        <div>
        <Navbar />
            <h1>Daftar Artikel</h1>
            <Article post={post} />
        </div>
    )
}
export default Blog;