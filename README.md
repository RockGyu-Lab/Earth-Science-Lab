# 지구과학 실험 World

RockGyu 쌤과 함께하는 조별 실시간 지구과학 게임 사이트입니다. 진행자(교사 iPad)와 여러 조(조마다 iPad 1대)가 같은 게임 방에 들어와 함께 게임을 합니다. GitHub Pages용 정적 웹사이트이며, 실시간 연결은 Firebase 실시간 데이터베이스를 씁니다.

## 폴더 구성
- `index.html`: 첫 화면 (게임 카드 목록)
- `test.html`: 연결 시험 (수업 전에 학교 와이파이와 iPad에서 Firebase 실시간 연결이 되는지 확인)
- `firebase-config.js`: Firebase 연결 설정값 (프로젝트 `earth-science-lab`, 실시간 데이터베이스는 싱가포르)
- `database.rules.json`: Firebase 보안 규칙 원본 (Firebase 콘솔 → Realtime Database → 규칙 탭에 붙여 넣고 게시)
- `copyright.js`: 모든 페이지 오른쪽 아래에 작게 표시하는 저작권 문구 (문구를 바꿀 때는 이 파일만 고치면 됨)
- `작업기록.md`: 날짜별 작업 기록과 남은 일 (사이트 화면에는 나오지 않음)
- `.claude/skills/modern-html/SKILL.md`: Claude가 코드를 짤 때 따르는 HTML 작성법과 지원 범위 (자매 사이트 공통, 사이트 화면에는 나오지 않음)

## GitHub Pages 게시
1. 저장소의 Settings → Pages로 이동합니다.
2. Build and deployment에서 `Deploy from a branch`를 고릅니다.
3. Branch는 `main`, 폴더는 `/(root)`로 고르고 Save를 누릅니다.
4. 몇 분 뒤 `https://rockgyu-lab.github.io/Earth-Science-Lab/`에서 첫 화면이 열리는지 확인합니다.

## 지원 기기
- iPad Safari 15.4 이상, Chrome·Edge 108 이상.
- 게임은 인터넷(Firebase) 연결이 필요합니다. 수업 전에 학교 와이파이에서 미리 시험해 주세요.
