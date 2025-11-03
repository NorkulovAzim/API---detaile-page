import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Food from "./pages/Food";
import Comments from "./pages/Comments";
import Detail from "./components/Detail";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Food />} />
        <Route path="/comments" element={<Comments />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </>
  );
};

export default App;
