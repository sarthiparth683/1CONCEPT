import React, { useState } from "react";

const Test = () => {
  const [name, setName] = useState("");
  function submit(e) {
    e.preventDefault();
    console.log("input data is ", name);
    setName("")
  }

  return (
    <div>
      <h1>{name}</h1>
      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="text"
          value={name}  
          onChange={(e) => setName(e.target.value)}
        />
        <button>submit</button>
      </form>
    </div>
  );
};

export default Test;
