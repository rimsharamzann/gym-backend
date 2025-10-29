let users = []

exports.addUser = (req, res) => {
	const { name, email } = req.body
	if (!name || !email)
		return res.status(400).send('name emaail are not required')
	const newUser = { is: users.length + 1, name, email }
	users.push(newUser)
	res.status(201).send(newUser)

}
exports.getUsers = (req, res) => {
	res.send(users)
}
