import { useEffect, useState } from "react";

import "./App.css";
import axios from "axios";

function App() {
  const [datas, SetDatas] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/recipes")
      .then((res) => SetDatas(res.data.recipes))
      .catch((err) => console.log(err));
  }, []);
  return (
    <>
      <div className="recipe-app">
        {datas.map((item, index) => (
          <div className="recipe-card" key={index}>
            <img src={item.image} alt={item.name} className="recipe-image" />
            <h2 className="recipe-title">{item.name}</h2>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
