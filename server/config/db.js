import mongoose from "mongoose";

const connectDb = async () => {
  await mongoose
    .connect(`${process.env.MONGODB_URL}/${process.env.DATABASE_NAME}`)
    .then((db) => console.log(`Database is connected on ${db.connection.host}`))
    .catch((error) => console.log(`MongoDb connection error ${error.message}`));
};

export default connectDb;
