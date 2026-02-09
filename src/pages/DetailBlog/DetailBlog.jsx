import { NavLink, useParams } from "react-router-dom";
import MyNavbar from "../../Component/MyNavbar/MyNavbar";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../../Component/Footer/Footer";
import { Container, Row, Col, Card, CardBody, CardText, CardTitle, ListGroup, ListGroupItem } from "reactstrap";

const DetailBlog = () => {
  const [post, setPost] = useState("");
  const [comment, setComment] = useState([])
  const {id} = useParams();
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const postesponse = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        const commentResponse = await axios.get(`https://jsonplaceholder.typicode.com/comments`)
        
        
        setPost(postesponse.data)
        setComment(commentResponse.data)
        
      } catch (error) {
        console.log(error.message);
        
      }
    }
      fetchData()
  }, [id])



  return (
    <div>
    <Container className="mt-4 mb-5">
      <Row className="justify-content-center">
        <Col md="8">
          <Card className="mb-4 shadow-sm">
              <CardBody>
              <CardTitle tag="h5">{post.title}</CardTitle>
              <CardText>{post.body}</CardText>
              </CardBody>
          </Card>
        </Col>
      </Row>
    
      <h4>komentar</h4>
      <ListGroup>
      {
        comment.filter((c) => c.postId === Number(id))
        .map((comment) => (
          <ListGroupItem key={comment.id} className="mb-2">

            <b>{comment.name}</b>
            <p className="text-muted small">{comment.email}</p>
            <p>{comment.body}</p>
          </ListGroupItem>
        ))
      }
      </ListGroup>
      </Container>
    </div>
  );
};

export default DetailBlog;