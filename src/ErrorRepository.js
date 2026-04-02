/**
 * Репозиторий ошибок с централизованным хранением
 */
export default class ErrorRepository {
  constructor() {
    this.errors = new Map();
  }

  /**
   * Добавляет ошибку в репозиторий
   * @param {number} code - код ошибки
   * @param {string} description - описание ошибки
   */
  addError(code, description) {
    this.errors.set(code, description);
  }

  /**
   * Возвращает описание ошибки по коду
   * @param {number} code
   * @returns {string} описание или 'Unknown error'
   */
  translate(code) {
    if (this.errors.has(code)) {
      return this.errors.get(code);
    }
    return 'Unknown error';
  }
}