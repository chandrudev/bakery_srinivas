/**
 * Base Repository — generic data-access layer backed by JSON files.
 *
 * Every entity repository extends this class.  When migrating to a real
 * database (MongoDB, PostgreSQL, etc.) you only need to replace these
 * methods; the service layer stays untouched.
 */

const fs = require('fs');
const path = require('path');

class BaseRepository {
  /**
   * @param {string} fileName - JSON file name inside /data (e.g. 'users.json')
   */
  constructor(fileName) {
    this.filePath = path.join(__dirname, '..', 'data', fileName);
    this._ensureFile();
  }

  /* ------------------------------------------------------------------ */
  /*  Internal helpers                                                    */
  /* ------------------------------------------------------------------ */

  /** Make sure the JSON file exists; create it with [] if missing. */
  _ensureFile() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  /** Read all records from the JSON file. */
  _readAll() {
    const raw = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(raw);
  }

  /** Overwrite the JSON file with the supplied array. */
  _writeAll(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  /* ------------------------------------------------------------------ */
  /*  Public CRUD methods (mimic a typical ORM interface)                */
  /* ------------------------------------------------------------------ */

  /** Return every record. */
  async findAll() {
    return this._readAll();
  }

  /** Find a single record by its `id` field. */
  async findById(id) {
    const all = this._readAll();
    return all.find((item) => item.id === id) || null;
  }

  /** Find records matching a filter object (shallow equality). */
  async findBy(filter = {}) {
    const all = this._readAll();
    return all.filter((item) =>
      Object.entries(filter).every(([key, value]) => item[key] === value),
    );
  }

  /** Find the first record matching a filter object. */
  async findOneBy(filter = {}) {
    const results = await this.findBy(filter);
    return results[0] || null;
  }

  /** Insert a new record and return it. */
  async create(record) {
    const all = this._readAll();
    all.push(record);
    this._writeAll(all);
    return record;
  }

  /** Update fields of a record identified by `id`. Returns updated record or null. */
  async updateById(id, updates) {
    const all = this._readAll();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) return null;

    all[index] = { ...all[index], ...updates, updatedAt: new Date().toISOString() };
    this._writeAll(all);
    return all[index];
  }

  /** Delete a record by `id`. Returns true if deleted, false if not found. */
  async deleteById(id) {
    const all = this._readAll();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) return false;

    all.splice(index, 1);
    this._writeAll(all);
    return true;
  }
}

module.exports = BaseRepository;

