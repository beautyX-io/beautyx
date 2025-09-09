# KoreanTrend Shorts - 오늘의 인기 숏츠 추천 웹앱

YouTube Data API v3를 활용하여 한국에서 가장 인기 있는 숏츠 영상 TOP 10을 자동으로 조회하고 추천하는 반응형 웹앱입니다.

## 🚀 주요 기능

- **실시간 인기 숏츠 조회**: YouTube Data API v3를 통한 실시간 데이터 수집
- **60초 이하 영상 필터링**: 숏츠에 최적화된 짧은 영상만 선별
- **한국 지역 기준**: regionCode: KR로 한국 사용자에게 맞춤화
- **반응형 디자인**: 모바일(1열), 태블릿(2열), 데스크톱(3-4열) 그리드
- **모던 UI/UX**: 그라데이션 배경, 카드 섀도우, 호버 효과
- **사용자 경험 최적화**: 로딩 스피너, 에러 처리, 새로고침 기능

## 📁 프로젝트 구조

```
유튜브숏츠탑10/
├── index.html          # 메인 HTML 파일
├── styles.css          # CSS 스타일시트
├── config.js           # API 설정 및 상수
├── api.js              # YouTube API 호출 로직
├── main.js             # DOM 조작 및 이벤트 처리
└── README.md           # 프로젝트 설명서
```

## 🛠️ 설치 및 설정

### 1. YouTube Data API 키 발급

1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. YouTube Data API v3 활성화
4. API 키 생성
5. API 키 복사

### 2. API 키 설정

`config.js` 파일을 열고 다음 부분을 수정하세요:

```javascript
const CONFIG = {
    API_KEY: 'YOUR_YOUTUBE_API_KEY_HERE', // 여기에 실제 API 키 입력
    // ... 나머지 설정
};
```

### 3. 웹 서버 실행

로컬 웹 서버를 실행하여 CORS 정책을 우회하세요:

#### Python 3 사용
```bash
python -m http.server 8000
```

#### Node.js 사용
```bash
npx http-server -p 8000
```

#### Live Server (VS Code 확장)
VS Code에서 Live Server 확장을 설치하고 `index.html`을 우클릭하여 "Open with Live Server" 선택

### 4. 브라우저에서 접속

`http://localhost:8000` 또는 `http://127.0.0.1:8000`으로 접속

## 🎨 주요 특징

### 반응형 그리드 시스템
- **모바일 (768px 미만)**: 1열 레이아웃
- **태블릿 (768px - 1023px)**: 2열 레이아웃  
- **데스크톱 (1024px - 1399px)**: 3열 레이아웃
- **대형 데스크톱 (1400px 이상)**: 4열 레이아웃

### 영상 카드 정보
- **순위 배지**: TOP 10 순위 표시
- **지속시간**: MM:SS 형식으로 표시
- **썸네일**: 고해상도 이미지, 호버 시 재생 버튼
- **제목**: 60자 제한으로 깔끔하게 표시
- **채널명**: 30자 제한으로 표시
- **조회수**: 만/억 단위로 포맷팅
- **업로드 시간**: 상대적 시간 표시 (예: 2시간 전)

### 사용자 경험
- **로딩 애니메이션**: 최소 1초 로딩 시간으로 자연스러운 UX
- **에러 처리**: 네트워크 오류, API 오류 등 다양한 상황 대응
- **새로고침 기능**: 원클릭으로 최신 데이터 조회
- **카드 애니메이션**: 순차적 등장 효과로 시각적 매력 증대

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, 애니메이션, 반응형 디자인
- **Vanilla JavaScript**: ES6+ 문법, 모듈화된 구조
- **YouTube Data API v3**: 영상 데이터 조회
- **Font Awesome**: 아이콘
- **Google Fonts**: Noto Sans KR 폰트

## 📱 브라우저 지원

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🚨 주의사항

1. **API 할당량**: YouTube Data API는 일일 할당량이 있습니다. 무료 할당량은 10,000 단위/일
2. **CORS 정책**: 로컬 파일로 직접 열면 CORS 오류가 발생하므로 반드시 웹 서버를 통해 실행
3. **API 키 보안**: 실제 배포 시에는 API 키를 환경변수로 관리하세요

## 🎯 향후 개선 계획

- [ ] 즐겨찾기 기능
- [ ] 카테고리별 필터링
- [ ] 다크 모드 지원
- [ ] PWA 지원
- [ ] 오프라인 캐싱
- [ ] 소셜 공유 기능

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해 주세요.

---

**KoreanTrend Shorts** - 오늘의 인기 숏츠를 한눈에! 🎬✨
