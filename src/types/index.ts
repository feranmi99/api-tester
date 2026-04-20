import { Schema } from 'mongoose';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

export interface IRequestConfig {
  method: HttpMethod;
  url: string;
  headers?: Record<string, string>;
  body?: any;
  queryParams?: Record<string, string>;
  auth?: {
    type: 'Bearer' | 'ApiKey' | 'Basic' | 'None';
    token?: string;
    key?: string;
    value?: string;
    username?: string;
    password?: string;
  };
}

export interface IResponseData {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: any;
  responseTime: number; // ms
  size: number; // bytes
}

export interface IRequestHistory {
  userId?: string;
  config: IRequestConfig;
  response: IResponseData;
  createdAt: Date;
}

export interface ICollection {
  name: string;
  description?: string;
  userId?: string;
  requests: Schema.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IEnvironment {
  name: string;
  userId?: string;
  variables: Record<string, string>;
  isActive: boolean;
}
