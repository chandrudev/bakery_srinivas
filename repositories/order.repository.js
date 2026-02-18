/**
 * Order Repository — data-access methods specific to orders.
 */

const BaseRepository = require('./base.repository');

class OrderRepository extends BaseRepository {
  constructor() {
    super('orders.json');
  }

  /** Get all orders for a specific customer. */
  async findByCustomerId(customerId) {
    return this.findBy({ customerId });
  }

  /** Get all orders assigned to a specific delivery person. */
  async findByDeliveryPersonId(deliveryPersonId) {
    return this.findBy({ deliveryPersonId });
  }

  /** Get orders filtered by status. */
  async findByStatus(status) {
    return this.findBy({ status });
  }
}

module.exports = new OrderRepository();

