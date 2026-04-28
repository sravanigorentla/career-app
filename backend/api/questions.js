import { connectToDatabase } from './lib/mongodb.js';
import { setCorsHeaders } from './lib/auth.js';

export default async function handler(req, res) {
    setCorsHeaders(res);
    const { db } = await connectToDatabase();
    if (req.method === 'GET') {
        const questions = await db.collection('questions').find({}).toArray();
        return res.status(200).json(questions);
    }
    return res.status(405).end();
}
