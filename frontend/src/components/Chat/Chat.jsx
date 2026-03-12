import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Link } from "react-router-dom";
import style from './Chat.module.css'
import axios from 'axios'

const socket = io("http://localhost:5000");

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  async function verifyUserToken() {
    const token = localStorage.getItem('token')

    const response = await axios.get('http://localhost:5000/user/info', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    })

    localStorage.setItem('userId', response.data.authData.id)
  }

  useEffect(() => {

    verifyUserToken()

    // runs when socket connects
    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    // listen for messages from server
    socket.on("chatMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // cleanup when component unmounts
    return () => {
      socket.off("chatMessage");
    };

  }, []);

  const sendMessage = () => {
    if (!message) return;

    socket.emit("chatMessage", message);
    setMessage("");
  };

  return (
    <div>
      <Link to={"/"}>Home</Link>
      <h2>Chat Test</h2>
      <div className={style.chatBox}>
        <ul>
          {messages.map((msg, index) => (
            <li className={style.chatList} key={index}>{msg.message}</li>
          ))}
        </ul>
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Write message..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default Chat;