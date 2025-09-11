import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./page/Home";
import CreateBlogs from "./page/crateblogs/CreateBlogs";
import Singlepage from "./page/singlepage/Singlepage";
import Updateblog from "./page/updateblog/Updateblog";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/createblogs" element={<CreateBlogs />} />
          <Route path="/singlepage/:id" element={<Singlepage />} />
          <Route path="/updateblog/:id" element={<Updateblog />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
