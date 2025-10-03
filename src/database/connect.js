const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cursonodejs.kgufyo9.mongodb.net/database?retryWrites=true&w=majority&appName=CursoNodeJs`
    );
    console.log("✅ Conexão ao MongoDB com Mongoose realizada com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao conectar com Mongoose:", error);
  }
};

module.exports = connectToDatabase;
