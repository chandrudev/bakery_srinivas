/**
 * Payment Repository — data-access methods specific to payments.
 */

const BaseRepository = require('./base.repository');

class PaymentRepository extends BaseRepository {
  constructor() {
    super('payments.json');
  }

  /** Find payment record by the associated order ID. */
  async findByOrderId(orderId) {
    return this.findOneBy({ orderId });
  }

  /** Find payment by gateway transaction ID. */
  async findByGatewayId(gatewayPaymentId) {
    return this.findOneBy({ gatewayPaymentId });
  }
}

module.exports = new PaymentRepository();

