import React from "react";

const App = () => {
  const user = {
    username: "Sarthi",
    age: 21,
    city: "Mexico",
  };

  const user2 = {
    username: "Alex",
    age: 24,
    city: "Hawai",
  };

  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("user2", JSON.stringify(user2));
  const one = JSON.parse(localStorage.getItem("user"));
  const two = JSON.parse(localStorage.getItem("user2"));

  console.log(one);
  console.log(two);
  console.log(two.username);

  return <div>App</div>;
};

export default App;
