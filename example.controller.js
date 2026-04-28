'use strict';

const ExampleService = require('./example.service');
// Jika di dalam framework, util response biasanya bisa diakses dari core
// const Response = require('../../utils/response'); 

class ExampleController {
  static async index(req, res) {
    try {
      const data = await ExampleService.getAll();
      return res.status(200).json({ status: 'success', data, message: 'Data fetched successfully' });
    } catch (error) {
      return res.status(500).json({ status: 'error', message: error.message });
    }
  }

  static async store(req, res) {
    try {
      const data = await ExampleService.create(req.body);
      return res.status(201).json({ status: 'success', data, message: 'Data created successfully' });
    } catch (error) {
      return res.status(500).json({ status: 'error', message: error.message });
    }
  }
}

module.exports = ExampleController;
