import React, { useState } from "react";
import styles from "./form.module.css";

const Form = () => {
  const [name, setName] = useState("Parth Sarthi");
  const [email, setEmail] = useState("sarthi@54gmail.com");
  const [text, setText] = useState("Check text");

  const submit = (e) => {
    e.preventDefault();

    setName(e.target.value);
    setEmail(e.target.value);
    setText(e.target.value);
  };

  return (
    <div className={styles.form}>
      <form onSubmit={submit}>
        <div className={styles.btn1}>
          <button>VIA SUPPORT CHAT</button>
          <button>VIA CALL</button>
        </div>

        <button className={styles.btn2}>VIA EMAIL FORM</button>

        <div className={styles.input1}>
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
          />
        </div>

        <div className={styles.input1}>
          <label>E-Mail</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.vlaue)}
            type="email"
          />
        </div>

        <div className={styles.input1}>
          <label>TEXT</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>
        </div>

        <button type="submit" onClick={submit} className={styles.submit}>
          SUBMIT
        </button>

        <div>{name + email + text}</div>
      </form>
      <img src="service.svg" alt="service" />
    </div>
  );
};

export default Form;
