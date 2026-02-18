/**
 * User Repository — data-access methods specific to users.
 */

const BaseRepository = require('./base.repository');

class UserRepository extends BaseRepository {
  constructor() {
    super('users.json');
  }

  /** Look up a user by email (unique field). */
  async findByEmail(email) {
    return this.findOneBy({ email });
  }
}

module.exports = new UserRepository();

