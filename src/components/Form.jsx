import React, { useState } from "react";
import axios from "axios";


const Form = () => {
  const [name, SetName] = useState("");
  const [massage, SetMassage] = useState("");

  const handleNameChange = (e) => {
    SetName(e.target.value);
  };

  const handleMassageChange = (e) => {
    SetMassage(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formName = name.trim();
    const formMassage = massage.trim();

    if (formName === "" || formMassage === "") {
      alert("fill all fields!!!!");
      return;
    }
    if(formName.length < 3) {
        alert('error')
        return;
    }
    if(formMassage.length < 10) {
        alert('minimum massage length 10 cahracters')
        return;
    }

  const response = axios.post('https://aj-pager-267b8-default-rtdb.asia-southeast1.firebasedatabase.app/massage.json',
    {
        name: name,
        massage: massage,
    }
  )
 SetName('')
 SetMassage('')

    // console.log(name, massage);
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-header">Send Message to Acciojob</div>

        <div className="form-input">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 
                 3.75 3.75 0 0 1 7.5 0ZM4.501 
                 20.118a7.5 7.5 0 0 1 14.998 0A17.933 
                 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
            />
          </svg>
          <input
            type="text"
            placeholder="john doe"
            onChange={handleNameChange}
            value={name}
          />
        </div>

        <div className="form-input">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 
                 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 
                 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 
                 0 0 0-2.25 2.25m19.5 0v.243a2.25 
                 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 
                 2.25 0 0 1-2.36 0L3.32 8.91a2.25 
                 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
          <input
            type="text"
            placeholder="send your message"
            onChange={handleMassageChange}
            value={massage}
          />
        </div>

        <div className="form-btn">
          <button onClick={handleSubmit}>Send</button>
        </div>
      </form>
    </div>
  );
};

export default Form;
