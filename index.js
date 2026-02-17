import dotenv from 'dotenv';
dotenv.config();
import {MongoClient, ServerApiVersion} from 'mongodb';
const uri =process.env.MONGODB_URI;
const client =new MongoClient(uri,{
serverApi:{
    version:ServerApiVersion.v1,
    strict:true,
    deprecationErrors:true,
}
});

async function run() {
    try {
        await client.connect();
        await client.db('admin').command({ ping: 1 });

        console.log('Successful connection to the database');
        const dbName = "Coffee";
        const adminDb = client.db(dbName).admin();
        const dbList = await adminDb.listDatabases();
        const exist = dbList.databases.some(db => db.name === dbName);
        if (exist) {
            console.log(`The database "${dbName}" exists.`);
        } else {
            console.log(`The database "${dbName}" no exists.`);
        }
    } catch (error) {
       console.error('Error connecting to the database:', error);
    } finally {
        await client.close();
    }   
}
run().catch(console.dir);