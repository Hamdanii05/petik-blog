import { useState } from "react";
import Search from "../Search/Search.jsx";

const Article = ({post = []}) => {
    const [fitleredPost, setFilterPost]  = useState(post)
    const [postTotal, setPostTotal] = useState(post.length)

    const onChangeSearch = (searchTerm) => {
        const filteredData = post.filter(item =>
        item.Title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilterPost(filteredData);
        setPostTotal(filteredData.length);
    }

    return (
    <div>
      <Search totalPost={postTotal} onSearchChange={onChangeSearch}/>
    {
        fitleredPost.map((post, index) => {
            return(
                <div key={index}>
                    <h3>{post.Title}</h3>
                    <small>
                        {post.author} -Date: {post.date} , tags: {post.tags}
                    </small>
                </div>
            )
        })
    }
    </div>
  )
}

export default Article;
