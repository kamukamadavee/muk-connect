import styles from './Home.module.css'; 
import { Link } from "react-router-dom"
const Post = ({ post }) => {
    console.log(post.fileType)
    return(
        <div className={styles.card}>
            <Link to={`./post/${post.id}`}>
                 <h3>{post.title}</h3>
            
             <p>
                {post.body}
            </p>
            <div >
            {
                post.file && post.preview && 
                (post.fileType) ?.startsWith("image/") &&
                <img  src={post.preview}
                className={styles.display}
                /> 
                
            }
                
            {
                post.file && post.preview && (
                post.fileType)?.startsWith("video/") &&
                (<video
                     
                     controls autoPlay
                     src={post.preview}
                     
                     className={styles.display}
                     />) 
            }
            </div>
    
            </Link>
            
            <p>
                {(post.description).length <=25
                ? post.description
                : `${(post.description).slice(0, 25)}...`}
            </p>
           
        </div>
    )
}

export default Post