import { useEffect, useState } from "react";
import Search from "../Search/Search.jsx";
import axios from "axios"
import { NavLink } from "react-router-dom";
import {Col, Container, Row, Card, CardBody, CardTitle, CardSubtitle, CardText, Button} from "reactstrap"

const Article = () => {
    const [posts, setPosts] = useState([]);
    const [fitleredPost, setFilterPost]  = useState(posts)
    const [postTotal, setPostTotal] = useState(posts.length)
    const [authors, setAuthors] = useState([])

    // useEffect(() => {
        //sideEffect : membrsihkssn efek
        // console.log("komponen di pasang atau data berubah");

        // return() => {
        //     //cleanup : membersihkan efek
        //     console.log("membersihkan sebelum komponen di lepas");
            
        // };
    //     setFilterPost(post);
    //     setPostTotal(post.length)
        
    // }, [fitleredPost])

    useEffect(() => {
        const fetchData = async() => {
            try {
                const postsResponse = await axios.get("https://jsonplaceholder.typicode.com/posts", 
                );

                const UserResponse = await axios.get("https://jsonplaceholder.typicode.com/users", );
                

                setFilterPost(postsResponse.data);
                setPostTotal(postsResponse.data.length);
                setPosts(postsResponse.data);

                setAuthors(UserResponse.data);
            } catch (error) {
                console.log(error.message);
                
            }
        }

        fetchData();
    }, [])

    

    const onChangeSearch = (searchTerm) => {
        const filteredData = posts.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilterPost(filteredData);
        setPostTotal(filteredData.length);
    }

    return (
    <div>
    <Container className="mt-4">
    <Row className="mb-3">
        <Col>
             <Search totalPost={postTotal} onSearchChange={onChangeSearch}/>
        </Col>
    </Row>
    <Row>
        {fitleredPost.map((post, index) => {
            const author = authors.find((user) => user.id == post.userId)
            return(
                <Col md="6" lg="4" className="mb-4" key={post.id}>
                    <Card
                        className="h-100 w-100 shadow-sm"
                        body
                        color="light"
                        outline
                        style={{
                            width: '18rem'
                        }}
                        >
                        <CardBody>
                            <CardTitle tag="h5">
                            <NavLink to={`/post/${post.id}`}>{post.title}</NavLink>
                            </CardTitle>
                            <CardText>
                            Author : <b>{author ? author.name : "Unkown"}</b>
                            </CardText>
                        </CardBody>
                    </Card>
                </Col>
            )
        })
}
       
    </Row>

    </Container>
    </div>
    
  )
}

export default Article;
