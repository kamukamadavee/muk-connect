import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from './Profile.module.css'

const Profile = ({ user, setUser, handleDeletePost, handleProfilePicChange, posts }) => {

  return (
    <div className={styles.Main}>

      <div className="">

        <div className="">
            
            <img
                src={user.profilePic}
                alt="Profile"
                className=""
            />
            <label
                htmlFor="profilePicUpload"
                className=""
            >
                Upload
            </label>
            <input
                id="profilePicUpload"
                type="file"
                accept="image/*"
                className={styles.upload}
                onChange={handleProfilePicChange}
            />
        </div>
        <h2 className="">{user.name}</h2>
      </div>

    
      <div className="">
        <h3 className=""> Posts</h3>

        {posts.length === 0 ? (
          <p className="">No posts yet.</p>
        ) : (
          <div className="">
            {posts.map((post) => (
              <div
                key={post.id}
                className=""
              >
                <div>
                  <h4 className="">{post.title}</h4>
                  <p className="">{post.body}</p>
                </div>
                <button
                  onClick={() => handleDeletePost(post.id)}
                  className=""
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
