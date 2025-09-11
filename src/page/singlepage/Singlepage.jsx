import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Singlepage = () => {
  const navigate = useNavigate();
  const [blog, setBlog] = useState({});
  const { id } = useParams();

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/blogs/" + id);

    console.log(res.data.data);

    if (res.status == 200) {
      setBlog(res.data.data);
    }
  };

  const handleDelete = async () => {
    alert("are you delete this blog?");
    const res = await axios.delete("http://localhost:3000/blogs/" + id);

    if (res.status == 200) {
      alert("blog delete Successfully");
      navigate("/");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div className="card">
        <h2>{blog.title}</h2>
        <h4>{blog.subTitle}</h4>
        <p>{blog.description}</p>

        <button onClick={handleDelete}>Delete</button>
        <Link to={`/updateblog/${blog._id}`}>Update</Link>
      </div>
    </div>
  );
};

export default Singlepage;
