import React, { useState } from "react";

const Test2 = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("https://picsum.photos/v2/list");
      const result = await response.json();
      console.log(result);
      setData(result);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <h1>Test2</h1>
      <button onClick={fetchData}>Get Data</button>
      {data.map((el, idx) => (
        <div key={idx}>
          {el.author} {idx}
        </div>
      ))}
    </>
  );
};

export default Test2;
