import ErrorRepository from './ErrorRepository.js';

describe('ErrorRepository', () => {
  let repo;

  beforeEach(() => {
    repo = new ErrorRepository();
  });

  describe('addError', () => {
    test('добавляет новую ошибку в репозиторий', () => {
      repo.addError(404, 'Not Found');
      expect(repo.errors.has(404)).toBe(true);
    });

    test('перезаписывает описание при повторном добавлении того же кода', () => {
      repo.addError(500, 'Server Error');
      repo.addError(500, 'Internal Server Error');
      expect(repo.translate(500)).toBe('Internal Server Error');
    });

    test('поддерживает разные типы кодов (числа)', () => {
      repo.addError(0, 'Zero Error');
      repo.addError(-1, 'Negative Error');
      expect(repo.translate(0)).toBe('Zero Error');
      expect(repo.translate(-1)).toBe('Negative Error');
    });
  });

  describe('translate', () => {
    test('возвращает описание для существующего кода', () => {
      repo.addError(403, 'Forbidden');
      expect(repo.translate(403)).toBe('Forbidden');
    });

    test('возвращает "Unknown error" для несуществующего кода', () => {
      expect(repo.translate(999)).toBe('Unknown error');
    });

    test('возвращает "Unknown error" для пустого репозитория', () => {
      expect(repo.translate(1)).toBe('Unknown error');
    });

    test('различает коды 0 и false', () => {
      repo.addError(0, 'Zero Code');
      expect(repo.translate(0)).toBe('Zero Code');
      expect(repo.translate(false)).toBe('Unknown error');
    });
  });

  describe('интеграция addError + translate', () => {
    test('полный цикл: добавление и получение', () => {
      const errors = [
        [400, 'Bad Request'],
        [401, 'Unauthorized'],
        [404, 'Not Found'],
        [500, 'Internal Server Error'],
      ];

      for (const [code, desc] of errors) {
        repo.addError(code, desc);
      }

      for (const [code, desc] of errors) {
        expect(repo.translate(code)).toBe(desc);
      }

      expect(repo.translate(418)).toBe('Unknown error');
    });
  });
});