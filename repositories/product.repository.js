/**
 * Product Repository — data-access methods specific to products.
 */

const BaseRepository = require('./base.repository');

class ProductRepository extends BaseRepository {
  constructor() {
    super('products.json');
  }

  /** Return only products that are currently available. */
  async findAvailable() {
    return this.findBy({ isAvailable: true });
  }
}

module.exports = new ProductRepository();

