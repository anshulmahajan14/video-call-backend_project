function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log("🔌 User connected:", socket.id);

    socket.on("join-room", ({ roomId, userId }) => {
      socket.join(roomId);
      socket.to(roomId).emit("user-joined", { userId, socketId: socket.id });

      socket.on("disconnect", () => {
        socket.to(roomId).emit("user-left", { userId, socketId: socket.id });
      });

      socket.on("offer", (data) => {
        socket.to(roomId).emit("offer", data);
      });

      socket.on("answer", (data) => {
        socket.to(roomId).emit("answer", data);
      });

      socket.on("ice-candidate", (data) => {
        socket.to(roomId).emit("ice-candidate", data);
      });

      socket.on("chat-message", (msg) => {
        io.to(roomId).emit("chat-message", msg);
      });

      socket.on("screen-share", (payload) => {
        socket.to(roomId).emit("screen-share", payload);
      });
    });
  });
}
module.exports = socketHandler;
