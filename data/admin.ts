export type ApplicationStatus = "접수" | "확인" | "마감";

export type Application = {
  id: number;
  name: string;
  phone: string;
  program: string;
  status: ApplicationStatus;
  memo: string;
  createdAt: string;
};

export const APPLICATION_STORAGE_KEY = "ieum-applications";

export const applications: Application[] = [
  {
    id: 1,
    name: "김민지",
    phone: "010-1234-5678",
    program: "감성 뜨개 클래스",
    status: "접수",
    memo: "초보자도 참여 가능한지 문의",
    createdAt: "2026.07.08",
  },
  {
    id: 2,
    name: "이준호",
    phone: "010-2222-7788",
    program: "일본어 소모임",
    status: "확인",
    memo: "친구와 함께 참여 희망",
    createdAt: "2026.07.08",
  },
  {
    id: 3,
    name: "박서연",
    phone: "010-9090-1212",
    program: "아로마 힐링 클래스",
    status: "접수",
    memo: "주말 일정 선호",
    createdAt: "2026.07.09",
  },
];
