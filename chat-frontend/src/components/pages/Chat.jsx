import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import axios from "axios";
import "./Chat.css";

function Chat() {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");

    const socketRef = useRef(null);
    const bottomref = useRef(null);

    async function Refresh(e) {
        e.preventDefault();

        if (newMessage.trim() === "") {
            console.log("Please fill input");
        } else {
            socketRef.current.emit("send_message", {
                message: newMessage
            });
 const token = localStorage.getItem("token");

    if (!token) {
        alert("Session expired. Please login again.");
        window.location.href = "/login";
        return;
    }

            setNewMessage("");
        }
    }

    useEffect(() => {
        socketRef.current = io("https://chat-app-2tqa.onrender.com", {
            auth: {
                token: localStorage.getItem("token")
            }
        });

        async function message() {
            const token = localStorage.getItem("token");

            const getoldmessage = await axios.get(
                "https://chat-app-2tqa.onrender.com/api/messages",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessages(getoldmessage.data);
        }

        message();

        socketRef.current.on("connect", () => {
            console.log("Connected");
        });

        socketRef.current.on("receive_message", (data) => {
            setMessages((prevMessages) => [...prevMessages, data]);
            console.log(data);
        });

        return () => {
            socketRef.current.disconnect();
        };
    }, []);

    useEffect(() => {
        bottomref.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    }, [messages]);

    return (
        <div className="chat-container">

            {/* HEADER */}
            <div className="chat-header">
                <div>
                    <h2>💬 Chat Room</h2>
                    <span>● Online</span>
                </div>
            </div>

            {/* MESSAGES */}
            <div className="message-list">

                {messages.map((msg) => (
                    <div className="message" key={msg._id}>

                        <div className="message-username">
                            {msg.userId.username}
                        </div>

                        <div className="message-bubble">
                            {msg.message}
                        </div>

                    </div>
                ))}

                <div ref={bottomref}></div>

            </div>

            {/* INPUT */}
            <form className="chat-input" onSubmit={Refresh}>

                <input
                    type="text"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                />

                <button type="submit">
                    Send
                </button>

            </form>

        </div>
    );
}

export default Chat;