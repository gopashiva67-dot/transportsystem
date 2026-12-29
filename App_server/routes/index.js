const express = require('express');
const router = express.Router();
const mainController = require('../Controllers/main');

/* GET home page. */
router.get('/', mainController.index);

module.exports = router;  