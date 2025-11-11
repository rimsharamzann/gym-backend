const mongoose = require('mongoose')

const connectDB = async () => {
	try {
		await mongoose.connect(
			'mongodb+srv://rimsha:abc1234@gymcluster.ngci06p.mongodb.net/gymDB?retryWrites=true&w=majority',
			{
				useNewUrlParser: true,
				useUnifiedTopology: true,
			}
		)

		console.log('mongo db connected  successfully')
	} catch (e) {
		console.error('connection failed due to :', e.message)
		process.exit(1)
	}
}

module.exports = connectDB
