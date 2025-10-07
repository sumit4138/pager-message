import React, { useEffect, useState } from "react";
import axios from "axios";

const MessageList = () => {
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    try {
      const response = await axios.get(
        "https://aj-pager-267b8-default-rtdb.asia-southeast1.firebasedatabase.app/massage.json"
      );

      if (response.data) {
        const messageList = [];
        for (let key in response.data) {
          messageList.push({
            id: key,
            ...response.data[key],
          });
        }
        messageList.reverse();
        let messageListDisplay = messageList.slice(0, 5);
        setMessages(messageListDisplay);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="message-container">
      <h3>Messages</h3>
      {messages.length > 0 ? (
        messages.map((msg) => (
         <div className="msg-card"> <p key={msg.id}>
            <strong>{msg.name}</strong>: {msg.massage}
          </p></div>
        ))
      ) : (
        <p>No messages found.</p>
      )}
    </div>
  );
};

export default MessageList;
