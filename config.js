const API_URL = 'https://script.google.com/macros/s/AKfycbz2iSu0yjj-aiWpiPTBgc0paah1HDL3vI3IiYQU8_U5byO-gQa27eOmeOT-HF217YMmVQ/exec';
// 기본 링크: 강사 화면에서 링크를 따로 저장하지 않으면 이 값을 쓴다.
const DEFAULT_LINKS = {
  satisfaction: 'https://forms.gle/mJwia4r4uLVJj6NM8',
  padlet: 'https://padlet.com/gnswteacher/1-ai-s02605zf5luhh4tokh9z',
  loginSheet: 'https://docs.google.com/spreadsheets/d/1x8sB2fTgOJyNfmsqm5-m_YuZLeo0yfzGGgPaLJXtrx0/edit?usp=sharing'
};
// 수업 구분값: 다른 반·다른 날 수업을 시작할 때 이 값을 바꾸면, 그 컴퓨터에 남은 이전 학생 기록이 처음 열 때 자동으로 지워진다.
const CLASS_ID = '2612-대관령중-2학년';
