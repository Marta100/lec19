const mongoose = require('mongoose');
async function connectToMongoDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL,);
        console.log('Connected to MongoDB');
    console.log('დაკავშირება MongoDB-სთან წარმატებით შესრულდა');
    } catch (error) {
        console.error('Error', 'ეს შეცდომაა MongoDB-სთან დაკავშირებისას:' );

    }   }
    module.exports = connectToMongoDB;