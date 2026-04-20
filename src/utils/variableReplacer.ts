/**
 * Replaces placeholders like {{variable_name}} with values from the provided environment.
 */
export const replaceVariables = (text: string, env: Record<string, string>): string => {
  if (!text) return text;
  return text.replace(/\{\{(.+?)\}\}/g, (match, p1) => {
    const key = p1.trim();
    return env[key] !== undefined ? env[key] : match;
  });
};

/**
 * Recursively replaces variables in an object/body.
 */
export const replaceVariablesInObject = (obj: any, env: Record<string, string>): any => {
  if (typeof obj === 'string') {
    return replaceVariables(obj, env);
  }
  if (Array.isArray(obj)) {
    return obj.map(item => replaceVariablesInObject(item, env));
  }
  if (typeof obj === 'object' && obj !== null) {
    const newObj: any = {};
    for (const key in obj) {
      newObj[key] = replaceVariablesInObject(obj[key], env);
    }
    return newObj;
  }
  return obj;
};
