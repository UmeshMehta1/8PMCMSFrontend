import React, { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import "./home.css";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);

  console.log("hello data fetch", data);

  // console.log(data);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:3000/blogs");
      console.log(response.data.blogs);

      setData(response.data.blogs);

      // if (response.status === 304) {
      //   setData(response.data.blogs);
      // } else {
      //   console.log("somethig went wrong");
      // }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        {data.map((item) => {
          return (
            <>
              <div className="card">
                <h2>{item.title}</h2>
                <h4>{item.subTitle}</h4>
                <p>{item.description}</p>
                <Link to={`/singlepage/${item._id}`}>see more</Link>
              </div>
            </>
          );
        })}
      </div>
    </>
  );
};

export default Home;
