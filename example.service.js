'use strict';

// const DB = require('../../database');

class ExampleService {
  static async getAll() {
    // Example: return await DB.table('examples').select('*');
    return [{ id: 1, name: 'Sample Data from Module' }]; 
  }

  static async create(data) {
    // Example: return await DB.table('examples').insert(data);
    return { id: 2, ...data };
  }
}

module.exports = ExampleService;
