import mongoose from "mongoose";

async function ConnectDB() {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);

        console.log(connect);
         return connect
        
    } catch (error) {
        throw new Error(error.message)
        
    }
}

export default ConnectDB