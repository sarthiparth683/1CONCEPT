import React, { useState } from "react";
import axios from "axios";

const Test3 = () => {
  const [data, setData] = useState([]);
  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");
    console.log(response);
    setData(response.data);
  };

  return (
    <>
      <h1>Test3</h1>
      <button onClick={getData}>Get Data</button>
      {data.map((el, idx) => (
        <h3 key={idx}>
          {el.author} {idx}
        </h3>
      ))}
    </>
  );
};

export default Test3;
