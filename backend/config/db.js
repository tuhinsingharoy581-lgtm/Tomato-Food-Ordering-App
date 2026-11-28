import mongoose from "mongoose";

export const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        console.error("DB Connection Error: MONGO_URI is not set in backend/.env");
        return;
    }

    try {
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log("DB Connected");
    } catch (error) {
        console.error("DB Connection Error:", error.message);
        if (error.code === "ETIMEOUT" && error.syscall === "querySrv") {
            console.error(
                "SRV DNS lookup timed out. Update MONGO_URI in backend/.env with your own MongoDB Atlas (or non-SRV mongodb://) connection string, or a local MongoDB URI."
            );
        }
    }
};

