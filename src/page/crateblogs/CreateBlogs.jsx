import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateBlogs = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    title: " ",
    subTitle: " ",
    description: " ",
  });

  console.log(data);

  const handleSubmit = (e) => {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value,
    });
  };

  const CreateBlog = async (e) => {
    e.preventDefault();

    const resp = await axios.post("http://localhost:3000/blogs", data);
    console.log(resp);
    if (resp.status == 201) {
      alert("blog create successfully");
      navigate("/");
    } else {
      alert("something went wrong");
    }
  };

  return (
    <>
      <form onSubmit={CreateBlog}>
        <div>
          <label>Title</label>
          <input
            type="title"
            name="title"
            placeholder="Enter title"
            onChange={handleSubmit}
          />
        </div>

        <div>
          <label>SubTitle</label>
          <input
            type="text"
            name="subTitle"
            placeholder="Enter SubTitle"
            onChange={handleSubmit}
          />
        </div>

        <div>
          <label>Description</label>
          <input
            type="text"
            name="description"
            placeholder="description"
            onChange={handleSubmit}
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default CreateBlogs;
