const {MongoClient, ObjectId} = require('mongodb');
require('dotenv').config();

const dburi=  process.env.DB_URI;
const dbname = process.env.DB_NAME;

const client = new MongoClient(dburi);

let db;
let remCollection;

async function connectDB(){
    if(!db){
        await client.connect();
        db = client.db(dbname);
        remCollection = db.collection('remittance');
    }
    return remCollection;
}

async function FindAll(){
    const collection = await connectDB();
    const result = collection.find({}).toArray();
    return result;
}

async function Insert(data){
    const coll = await connectDB();
    const result = await coll.insertOne(data);
    return {
        is_success:true,
        newId: new ObjectId(result.insertedId)
    };
}

async function update(id, newdata){
    const coll = await connectDB();
    const result  = await coll.updateOne({_id:new ObjectId(id)}, {$set: newdata});
    return {
        is_success:true,
        matchedCount: result.matchedCount
    };
}

async function FindById(id){
    const coll = await connectDB();
    const result = await coll.findOne({_id: new ObjectId(id)});
    return result;
}

async function Delete(id){
    const coll = await connectDB();
    const result = await coll.deleteOne({_id: new ObjectId(id)});
    return {
        is_success: true,
        deletedCount: result.deletedCount
    };
}

async function UpdateStatus(id, status){
    const coll = await connectDB();
    const result = await coll.updateOne({_id: new ObjectId(id)}, {$set: {status: status}});
    return {
        is_success: true,
        matchedCount: result.matchedCount
    };
}

module.exports = { FindAll, Insert, update, FindById, Delete, UpdateStatus };