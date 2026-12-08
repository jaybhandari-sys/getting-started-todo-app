const GREETING = 'Hello!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
