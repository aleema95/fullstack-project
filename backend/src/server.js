import dotenv from "dotenv";
import connectDB from "./config/db.js";
import app from "./app.js";
import { createServer } from "http";
import { Server } from "socket.io";


dotenv.config();

connectDB();

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*"
  }
});

const users = {}

// When a client connects
io.on("connection", (socket) => {

  console.log("User connected:", socket.id)

  // User joins chat
  socket.on("join", (username) => {

    users[socket.id] = username

    console.log(`${username} joined the chat`)

    io.emit("systemMessage", `${username} joined the chat`)
  })

  // When a message is sent
  socket.on("chatMessage", (message) => {

    const username = users[socket.id]

    io.emit("chatMessage", {
      username,
      message
    })
  })

  // When user disconnects
  socket.on("disconnect", () => {

    const username = users[socket.id]

    if(username){
      console.log(`${username} disconnected`)
      io.emit("systemMessage", `${username} left the chat`)
      delete users[socket.id]
    }

  })

})


//const PORT = process.env.PORT || 5000;

//app.listen(PORT, () => {
//  console.log(`Server running on port ${PORT}`);
//});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});