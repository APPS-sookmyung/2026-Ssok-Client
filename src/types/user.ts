// A01 회원가입 요청 (POST /api/auth/register)
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

// A01 회원가입 응답 (POST /api/auth/register)
export interface RegisterResponse {
  userId: number;
  email: string;
}

// A02 로그인 요청 (POST /api/auth/login)
export interface LoginRequest {
  email: string;
  password: string;
}

// A03 토큰 갱신 응답 (POST /api/auth/refresh)
export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

// A02 로그인 응답 (POST /api/auth/login)
export interface LoginResponse extends Tokens {
  userId: number;
  nickname: string;
  onboardingCompleted: boolean;
}

// U01 내 정보 응답 (GET /api/users/me)
export interface UserMeResponse {
  userId: number;
  email: string;
  name: string;
  profileImage: string | null;
  onboardingCompleted: boolean;
}
