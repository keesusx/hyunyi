export type UserTitle = '신내기 입주민' | '단지 탐험가' | '커뮤니티 리더' | '단지 마스터';

export interface AppUser {
  uid: string;
  displayName: string;
  photoURL: string | null;
  level: number;
  exp: number;
  coins: number;
  title: UserTitle;
  createdAt: number;
  lastActiveAt: number;
}
