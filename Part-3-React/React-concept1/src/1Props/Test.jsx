import React from "react";
import UserProfile from "./Props";
import Comp from "./Comp";
import Card from "./Card";
import Navbar from "./Navbar";

const Test = () => {
  return (
    <>
      <Comp name="Sarthi" age="24" prop3="prop3" prop4="prop4" />
      <UserProfile name="Alice" age={25} />
      <Navbar />
      <Navbar />

      <Card
        user="Parth Sarthi"
        age={18}
        img="https://images.unsplash.com/photo-1751097006268-ae4601fcb117?q=80&w=1518&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        user="Aman kumar"
        age={28}
        img="https://images.unsplash.com/photo-1752801516481-cfb8c47ee9a3?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        user="Aditya kumar"
        age={24}
        img="https://images.unsplash.com/photo-1751554933476-d029737d58b2?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        user="Achilies"
        age={24}
        img="https://images.unsplash.com/photo-1784088912970-185c6d399ac4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDJ8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D"
      />
    </>
  );
};

export default Test;
