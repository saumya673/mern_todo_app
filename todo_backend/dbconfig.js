import {MongoClient} from "mongodb";

const url = "mongodb+srv://saumyasinha673_db_user:8vTDZBwP2Vx1WaUt@cluster0.za4xdsj.mongodb.net/?appName=Cluster0";
const dbName = "nodejs_project";


const client = new MongoClient(url);

 const connection = async () => {
    const clientConnection = await client.connect();
    return clientConnection.db(dbName);
}

export default connection;
