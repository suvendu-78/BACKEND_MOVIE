import mongoose from "mongoose";
import Name from "../constant.js";
const Data = async () => {
  try {
    const responce = await mongoose.connect(`${process.env.MONGODB}/${Name}`);
    console.log(`database connected successfully at PORT: ${process.env.PORT}`);
    return responce;
  } catch (error) {
    console.log("database not connected ", error);
  }
};

export default Data;
