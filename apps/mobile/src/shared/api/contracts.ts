export type ApiResponseDto<TData> = {
  data: TData;
};

export type ApiErrorResponseDto = {
  code: string;
  message: string;
};
