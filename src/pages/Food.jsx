import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../App.css";

const Food = () => {
  const [datas, setDatas] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/recipes")
      .then((res) => setDatas(res.data.recipes))
      .catch((err) => console.log("Error fetching data:", err));
  }, []);

  return (
    <div className="recipe-app">
      {datas.length > 0 ? (
        datas.map((item) => (
          <Link to={`/detail/${item.id}`} key={item.id} className="recipe-card">
            <img src={item.image} alt={item.name} className="recipe-image" />
            <h2 className="recipe-title">{item.name}</h2>
          </Link>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Food;
