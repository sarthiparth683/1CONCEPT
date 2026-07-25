import React, { useState } from "react";
import axios from "axios";

const Test4 = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");
    console.log(response);
    console.log(response.data);
    setData(response.data);
  };

  return (
    <>
      <h1>Test4</h1>
      <button onClick={getData}>Get data</button>
      {data.map((el, idx) => (
        <div key={idx}>
          {el.author} {idx}
        </div>
      ))}
    </>
  );
};

export default Test4;
