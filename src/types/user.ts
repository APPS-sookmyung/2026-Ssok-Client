// 로그인 요청 (POST /api/auth/login)
export interface LoginRequest {
  email: string;
  password: string;
}

// 회원가입 요청 (POST /api/auth/register)
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}
