const index = (req , res) => { 
    res.render('index', { title: 'Smart transport management system' });
};
module.exports = {
    index
};