
import Home from './Home';
import Create from './Create';
import Profile from './Profile';
import About from './About';
import Header from './Header';
import Footer from './Footer';
import LogIn from './LogIn';
import Postpage from './Postpage';
import Missing from './Missing';
import LogOut from './LogOut';
import signIn from './SingIn';
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';

function App() {
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [posts, setPosts] = useState([ {id:1, title:"job", body:"working is good", description:"u get some money" }]);
  const [title, setTitle] = useState("");
  const [body, setBody] =useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  
  const handleSubmit = (e) => {
    e.preventDefault();
    const id = posts.length ? posts[posts.length - 1].id + 1 : 1;

    if (!title || !file) {
      alert("Please add a title and upload a file.");
      return;
    }
const newPost = {
  id,
  title,
  body,
  description,
  file,
  preview: preview || (file ? URL.createObjectURL(file) : null),
  fileType: file ? file.type : null,
};

setPosts((prevPosts) => [...prevPosts, newPost]);


    alert("Post uploaded successfully!");

    setTitle("");
    setBody("");
    setDescription("");
    setFile(null);
    setPreview(null);
    navigate('/');
  };
    const [user, setUser] = useState("")

  const handleProfilePicChange = (e) => {
        const file = e.target.files[0];
        if (file) {
        const imageUrl = URL.createObjectURL(file);
        setUser((prev) => ({ ...prev, profilePic: imageUrl }));
        }
    };
  const handleDeletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  useEffect(() => {
    const storedLogin = localStorage.getItem("isLoggedIn");
    if (storedLogin === "true") setIsLoggedIn(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  useEffect(() => {
    const filteredResults = posts.filter(post =>(
      (post.body).toLowerCase()).includes((search.body))
      || ((post.title).toLowerCase()).includes(search.toLowerCase()));

      setSearchResults(filteredResults.reverse());
  }, [posts, search])

  return (
    <div>
      <Header search={search} setSearch={setSearch} setIsLoggedIn={setIsLoggedIn}/>
      

      <Routes>
        <Route path='/' element={<Home posts={posts}/>}/>
        <Route path='/create' element={<Create handleSubmit={handleSubmit}
                                              title={title}
                                              setTitle={setTitle}
                                              body={body}
                                              setBody={setBody}
                                              description={description}
                                              setDescription={setDescription}
                                              preview={preview}
                                              setPreview={setPreview} 
                                              file={file} 
                                              setFile={setFile}/>}/>
        <Route path='/profile' element={<Profile user={user}
                                                 setUser={setUser}
                                                 handleDeletePost={handleDeletePost}
                                                 handleProfilePicChange={handleProfilePicChange}
                                                 posts={posts}
                                       />}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/logIn' element={<LogIn isLoggedIn={isLoggedIn}
                                              setIsLoggedIn={setIsLoggedIn}
                                     />}/>
        <Route path='/logout' element={<LogOut isLoggedIn={isLoggedIn}
                                               setIsLoggedIn={setIsLoggedIn}
                                      />}/>
        <Route path='/signIn' element={<signIn/>}/>
        <Route path='/post/:id' element={<Postpage posts={posts}/>}/>
        <Route path='*' element={<Missing/>}/>
      
      </Routes>

      <Footer/>
  
    </div>
  );
}

export default App;
