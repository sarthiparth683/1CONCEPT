import React, { useEffect, useState } from "react";

const App = () => {
  const [test, setTest] = useState(0);
  const [text, setText] = useState(0);

  useEffect(
    () => 
    console.log("will render everytime"),
  );

  useEffect(() => {
    console.log("will render only one time");
  }, []);

  useEffect(() => {
    console.log("Will render when a is changed");
  }, [test]);

  return (
    <div>
      <h1>A is {test}</h1> 
      <button onClick={() => setTest(test + 1)}>Change A</button>
    </div>
  );
};

export default App;
