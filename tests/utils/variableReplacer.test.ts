import { replaceVariables, replaceVariablesInObject } from '../../src/utils/variableReplacer';

describe('variableReplacer utility', () => {
  const env = {
    baseUrl: 'https://api.example.com',
    token: 'secret-token',
    id: '123'
  };

  test('should replace simple variables in string', () => {
    const text = '{{baseUrl}}/users/{{id}}';
    expect(replaceVariables(text, env)).toBe('https://api.example.com/users/123');
  });

  test('should return original match if variable is missing', () => {
    const text = '{{missing}}/path';
    expect(replaceVariables(text, env)).toBe('{{missing}}/path');
  });

  test('should replace variables in objects recursively', () => {
    const obj = {
      url: '{{baseUrl}}/data',
      headers: {
        Authorization: 'Bearer {{token}}'
      },
      body: {
        userId: '{{id}}',
        meta: ['{{baseUrl}}']
      }
    };

    const expected = {
      url: 'https://api.example.com/data',
      headers: {
        Authorization: 'Bearer secret-token'
      },
      body: {
        userId: '123',
        meta: ['https://api.example.com']
      }
    };

    expect(replaceVariablesInObject(obj, env)).toEqual(expected);
  });
});
