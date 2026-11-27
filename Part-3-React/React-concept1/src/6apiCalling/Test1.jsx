import React, { useState } from "react";

const Test1 = () => {
  const [data, setData] = useState([]);

  const getData = () => {
    fetch("https://picsum.photos/v2/list")
      .then((response) => {
        console.log(response);
        return response.json();
      })
      .then((result) => {
        console.log(result);
        setData(result);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <button onClick={getData}>
        <h1>Test1 (Click to Load)</h1>
      </button>

      {data.map((el, idx) => (
        <p key={idx}>
          Author: {el.author} {idx}
        </p>
      ))}
    </>
  );
};

export default Test1;
