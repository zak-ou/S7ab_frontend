/** Frontend result model for future adapters. The server wire contract may differ. */
export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export interface ApiSuccess<T> {
  ok: true;
  data: T;
}

export interface ApiFailure {
  ok: false;
  error: ApiError;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}
