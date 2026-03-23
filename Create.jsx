import styles from "./create.module.css"

import { Upload, FileText } from "lucide-react";

export default function CreatePost({ handleSubmit, title, setTitle, body, setBody, description, setDescription, preview, setPreview, file, setFile }) {

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);

    // Generate preview for image or video
    if (uploadedFile && (uploadedFile.type.startsWith("image/") || uploadedFile.type.startsWith("video/"))) {
      setPreview(URL.createObjectURL(uploadedFile));
    } else {
      setPreview(null);
    }
  };


  return (
    <div className="">
      <div className={styles.Create}>
        <h2 className="">
          Create a New Post
        </h2>

        <form onSubmit={handleSubmit} className="">
          {/* Title */}
         <p>
           <input
            id="title"
            type="text"
            placeholder="Add title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={styles.Title}
            required
          />
         </p>
           <p>
            <div className="">
            <label className="">
              <Upload size={32} className="" />
              <span className="">
                 
              </span>
              <input
                id="body"
                type="file"
                accept="image/*,video/*,.pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>
          </p>
         

          {/* File Upload */}
          
          

          {/* Preview */}
          {preview && (
            <div className="">
              {file.type.startsWith("image/") && (
                <img
                  src={preview}
                  alt="Preview"
                  className={styles.display}
                  
                  
                />
              )}
              {file.type.startsWith("video/") && (
                <video
                  src={preview}
                  controls
                  className={styles.display}
                />
              )}
            </div>
          )}
          <p>
            <br/>
            {/* Description */}
           <textarea
            id="description"
            class="description"
            placeholder=" description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.description}
          />
          </p>
           
          

          {/* File name for docs */}
          {!preview && file && (
            <div className="">
              <FileText size={20} />
              <span className="">{file.name}</span>
            </div>
          )}

          {/* Submit Button */}
          <p>
         <button
            type="submit"
            className="upload"
          >
            Upload Post
          </button>
          </p>

          
          
        </form>
      </div>
    </div>
  );
}
