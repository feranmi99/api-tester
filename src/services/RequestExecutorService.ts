import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { IRequestConfig, IResponseData } from '../types';
import { replaceVariables, replaceVariablesInObject } from '../utils/variableReplacer';

export class RequestExecutorService {
  async execute(config: IRequestConfig, environment: Record<string, string> = {}): Promise<IResponseData> {
    const startTime = Date.now();
    
    // Replace variables in URL, headers, and body
    const processedUrl = replaceVariables(config.url, environment);
    const processedHeaders = replaceVariablesInObject(config.headers || {}, environment);
    const processedBody = replaceVariablesInObject(config.body, environment);
    const processedParams = replaceVariablesInObject(config.queryParams || {}, environment);

    // Setup Auth
    if (config.auth) {
      if (config.auth.type === 'Bearer' && config.auth.token) {
        processedHeaders['Authorization'] = `Bearer ${replaceVariables(config.auth.token, environment)}`;
      } else if (config.auth.type === 'ApiKey' && config.auth.key && config.auth.value) {
        processedHeaders[config.auth.key] = replaceVariables(config.auth.value, environment);
      } else if (config.auth.type === 'Basic' && config.auth.username && config.auth.password) {
        const auth = Buffer.from(`${config.auth.username}:${config.auth.password}`).toString('base64');
        processedHeaders['Authorization'] = `Basic ${auth}`;
      }
    }

    const axiosConfig: AxiosRequestConfig = {
      method: config.method,
      url: processedUrl,
      headers: processedHeaders,
      data: processedBody,
      params: processedParams,
      validateStatus: () => true, // Don't throw for 4xx/5xx
      timeout: 30000, // 30s timeout
    };

    try {
      const response: AxiosResponse = await axios(axiosConfig);
      const endTime = Date.now();

      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers as Record<string, string>,
        body: response.data,
        responseTime: endTime - startTime,
        size: JSON.stringify(response.data).length, // Simplified size calc
      };
    } catch (error: any) {
      const endTime = Date.now();
      return {
        status: error.response?.status || 500,
        statusText: error.response?.statusText || error.message || 'Internal Server Error',
        headers: error.response?.headers || {},
        body: error.response?.data || { error: error.message },
        responseTime: endTime - startTime,
        size: 0,
      };
    }
  }
}
