import mongoose from "mongoose"

export const ConnectDB =  async () => {
    await mongoose.connect(`mongodb://kudrat_db:mynameiskudrat@ac-m0uimxl-shard-00-00.q2knkpa.mongodb.net:27017,ac-m0uimxl-shard-00-01.q2knkpa.mongodb.net:27017,ac-m0uimxl-shard-00-02.q2knkpa.mongodb.net:27017/?ssl=true&replicaSet=atlas-o3oe6a-shard-0&authSource=admin&appName=Cluster0`)
    console.log('DB Connected!!')
}