import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom"; // ✅ import Link here
import axios from "axios";
import "../App.css";

const Detail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes/${id}`)
      .then((res) => setRecipe(res.data))
      .catch((err) => console.log("Error fetching recipe:", err));
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  return (
    <div className="detail-page">
      <div className="detail-name">
        <img src={recipe.image} alt={recipe.name} className="detail-image" />
        <h1>{recipe.name}</h1>
      </div>

      <p>{recipe.description}</p>
      <h3>Ingredients:</h3>
      <ul>
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

        <div className="back-link">
        <Link to="/">← Back</Link>
      </div>

    </div>
  );
};

export default Detail;
