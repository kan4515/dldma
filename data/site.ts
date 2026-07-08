export type Program = {
  title: string;
  category: string;
  description: string;
  schedule: string;
  accent: "orange" | "green" | "yellow";
};

export type Notice = {
  title: string;
  date: string;
  summary: string;
};

export type Review = {
  name: string;
  program: string;
  comment: string;
};

export const navigation = ["이음 소개", "프로그램", "공간소식", "후기"];

export const introItems = [
  {
    title: "청춘아람과 함께하는 이음",
    description:
      "청년 문화공간 이음에 청춘아람의 에너지와 감각을 더한 콜라보 공간입니다.",
  },
  {
    title: "취미와 배움이 이어지는 곳",
    description:
      "뜨개, 음악, 언어, 힐링 등 부담 없이 시작할 수 있는 프로그램을 준비합니다.",
  },
  {
    title: "처음 와도 편한 커뮤니티",
    description:
      "혼자 와도 자연스럽게 참여할 수 있는 밝고 활기 있는 분위기를 지향합니다.",
  },
];

export const programs: Program[] = [
  {
    title: "감성 뜨개 클래스",
    category: "취미 클래스",
    description: "초보자도 천천히 따라올 수 있는 따뜻한 손작업 시간",
    schedule: "매주 화요일 19:00",
    accent: "orange",
  },
  {
    title: "오카리나 기초반",
    category: "음악 모임",
    description: "작은 악기로 시작하는 부드러운 호흡과 멜로디",
    schedule: "매주 수요일 18:30",
    accent: "green",
  },
  {
    title: "일본어 소모임",
    category: "언어 모임",
    description: "여행과 일상 표현을 중심으로 가볍게 이어가는 회화 모임",
    schedule: "격주 목요일 19:30",
    accent: "yellow",
  },
  {
    title: "아로마 힐링 클래스",
    category: "마음 돌봄",
    description: "향으로 나의 컨디션을 살피고 작은 회복 루틴을 만드는 시간",
    schedule: "매월 둘째 토요일",
    accent: "green",
  },
  {
    title: "만다라 컬러링",
    category: "아트 테라피",
    description: "색을 채우며 생각을 비우는 조용한 집중의 시간",
    schedule: "매주 금요일 19:00",
    accent: "orange",
  },
  {
    title: "타로로 보는 마음 이야기",
    category: "커뮤니티",
    description: "타로를 매개로 내 마음과 관계를 편하게 이야기합니다.",
    schedule: "월 1회 일요일",
    accent: "yellow",
  },
];

export const notices: Notice[] = [
  {
    title: "이음 X 청춘아람 프로그램 오픈",
    date: "2026.07.08",
    summary: "청춘아람과 함께하는 이음의 첫 프로그램 구성을 확인해 보세요.",
  },
  {
    title: "신규 강좌 제안을 받고 있습니다",
    date: "2026.07.10",
    summary: "함께 배우고 싶은 프로그램 아이디어를 기다립니다.",
  },
  {
    title: "여름 시즌 소모임 안내",
    date: "2026.07.15",
    summary: "일본어 소모임과 컬러링 모임의 여름 시즌 일정을 확인해 주세요.",
  },
];

export const reviews: Review[] = [
  {
    name: "참여자 A",
    program: "감성 뜨개 클래스",
    comment: "처음 해봤는데 분위기가 편해서 끝까지 즐겁게 따라갈 수 있었어요.",
  },
  {
    name: "참여자 B",
    program: "아로마 힐링 클래스",
    comment: "짧은 시간이었지만 나를 돌보는 방법을 배운 느낌이라 좋았습니다.",
  },
  {
    name: "참여자 C",
    program: "일본어 소모임",
    comment: "딱딱한 수업보다 편한 모임에 가까워서 부담 없이 참여했어요.",
  },
];
