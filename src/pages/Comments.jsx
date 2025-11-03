import React, { useEffect, useState } from "react";
import axios from "axios";
import Heart from "../assets/heart.png";

const Comments = () => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/comments")
      .then((res) => setComments(res.data.comments))
      .catch((err) => console.log("Error:", err));
  }, []);

  return (
    <div className="comments-page">
      <h1>Comments</h1>

      {comments.length > 0 ? (
        comments.map((item) => (
          <div className="comment-list" key={item.id}>
            <p>{item.body}</p>
            <span>{item.user.username}</span>
            <b>
              <img src={Heart} alt="" />
              {item.likes}
            </b>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Comments;
