// 성공 응답 공통 형식 (T: data에 들어갈 타입)
export interface ApiResponse<T> {
  status: number;
  success: true;
  message: string;
  data: T;
}

// 실패 응답 (data 없음)
export interface ErrorResponse {
  status: number;
  success: false;
  message: string;
}

// 페이지로 나뉘어 오는 목록
export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
