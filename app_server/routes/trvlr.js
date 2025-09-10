var express = require('express');
var router = express.Router();
const ctrlTrvlr = require('../controllers/trvlr');

/* GET travel page. */
router.get('/', ctrlTrvlr.trvlr);

module.exports = router;
