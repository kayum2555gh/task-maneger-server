const testingController = (req, res) =>{
    res.status(200).send(`request from mvc pattern`);
}

module.exports = {testingController}