import React, { useState } from "react";
import styles from "./test.module.css";

const Test = () => {
  //   const fruits = ["apple", "banana", "cherry", "date"];
  //   const removed = fruits.splice(2, 2);
  //   console.log(fruits);
  //   console.log(removed);
  // -----------------------------------------------------
  const [head, setHead] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  function submit(e) {
    e.preventDefault();
    let copyTask = [...task];
    copyTask.push({ head, detail });
    console.log(copyTask);
    setTask(copyTask);
    setDetail("");
    setHead("");
  }

  function handleDelete(idx) {
    let copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }

  return (
    <>
      <div className={styles.box1}>
        <form onSubmit={(e) => submit(e)}>
          <input
            type="text"
            placeholder="heading"
            value={head}
            onChange={(e) => setHead(e.target.value)}
          />
          <textarea
            type="text"
            placeholder="Detail"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          />
          <button>Submit</button>
        </form>
      </div>
      <div>
        {task.map((el, idx) => {
          return (
            <>
              <div key={idx}>
                <h3>{el.head}</h3>
                <p>{el.detail}</p>
                <button onClick={() => handleDelete(idx)}>Delete</button>
              </div>
            </>
          );
        })}
      </div>
    </>
  );
};

export default Test;
