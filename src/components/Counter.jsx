import React, { useRef, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("myName");
  const [email, setEmail] = useState("myEmail");

  const myRef = useRef();

  console.log(myRef);

  const onClick = () => {
    const value = myRef.current.value;
    if (value.length < 5) {
      alert("username must be greater than 5");
      myRef.current.focus();
    } else {
      console.log("good");
    }
    setCount("hello marison");
  };

  const onInputChange = (data, isName = false) => {
    if (isName) {
      setName(data);
    } else {
      setEmail(data);
    }
  };

  return (
    <div>
      <div>count: {count}</div>
      <div>name: {name}</div>
      <div>email: {email}</div>

      <input
        type="text"
        placeholder="Enter name"
        className="border border-slate-400 p-2"
        ref={myRef}
        onChange={(e) => {
          onInputChange(e.target.value, true);
        }}
      />
      <input
        type="text"
        placeholder="Enter email"
        className="border border-slate-400 p-2"
        onChange={(e) => {
          onInputChange(e.target.value);
        }}
      />

      <button onClick={onClick}>submit</button>
    </div>
  );
};

export default Counter;
