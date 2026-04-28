'use strict';

const express = require('express');
const router = express.Router();
const ExampleController = require('./example.controller');

// Contoh endpoint GET
router.get('/', ExampleController.index);

// Contoh endpoint POST
router.post('/', ExampleController.store);

module.exports = router;
