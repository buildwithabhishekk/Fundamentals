import mongoose from "mongoose";

export async function db (connectionString: string): Promise<void> {
    await mongoose.connect(connectionString, {
        connectTimeoutMS: 5000
    })
    console.log("Mongodb connected - Let's play");
}