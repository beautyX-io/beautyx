// YouTube Data API v3 설정
const CONFIG = {
    // YouTube Data API v3 키 (실제 사용 시 환경변수로 관리 권장)
    API_KEY: 'AIzaSyDBUk7XZVeypONS31cqwqCe4ZyQs3Wu5vE',
    
    // API 엔드포인트
    API_BASE_URL: 'https://www.googleapis.com/youtube/v3',
    
    // 요청 파라미터
    REQUEST_PARAMS: {
        part: 'snippet,statistics,contentDetails',
        chart: 'mostPopular',
        regionCode: 'KR', // 한국 지역
        maxResults: 50 // 최대 50개 영상 조회 (필터링 후 10개 선택)
    },
    
    // 필터링 설정
    FILTER: {
        maxDuration: 60, // 60초 이하 영상만 필터링
        targetCount: 10 // 최종 표시할 영상 개수
    },
    
    // UI 설정
    UI: {
        loadingDelay: 1000, // 로딩 스피너 최소 표시 시간 (ms)
        animationDuration: 300, // 애니메이션 지속 시간 (ms)
        gridBreakpoints: {
            mobile: 1,    // 모바일: 1열
            tablet: 2,    // 태블릿: 2열
            desktop: 3    // 데스크톱: 3열 (큰 화면에서는 4열)
        }
    },
    
    // 에러 메시지
    ERROR_MESSAGES: {
        API_KEY_MISSING: 'YouTube API 키가 설정되지 않았습니다.',
        API_ERROR: 'YouTube API 호출 중 오류가 발생했습니다.',
        NETWORK_ERROR: '네트워크 연결을 확인해주세요.',
        NO_VIDEOS: '표시할 숏츠 영상이 없습니다.',
        INVALID_RESPONSE: '유효하지 않은 응답을 받았습니다.'
    },
    
    // YouTube URL
    YOUTUBE: {
        WATCH_URL: 'https://www.youtube.com/watch?v=',
        CHANNEL_URL: 'https://www.youtube.com/channel/'
    }
};

// 유틸리티 함수들
const UTILS = {
    // 조회수 포맷팅 (예: 1,234,567 → 123만)
    formatViewCount: (count) => {
        if (!count) return '0';
        const num = parseInt(count);
        if (num >= 100000000) {
            return Math.floor(num / 100000000) + '억';
        } else if (num >= 10000) {
            return Math.floor(num / 10000) + '만';
        } else if (num >= 1000) {
            return Math.floor(num / 1000) + '천';
        }
        return num.toString();
    },
    
    // 시간 포맷팅 (ISO 8601 → 초)
    parseDuration: (duration) => {
        const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
        if (!match) return 0;
        
        const hours = parseInt(match[1] || 0);
        const minutes = parseInt(match[2] || 0);
        const seconds = parseInt(match[3] || 0);
        
        return hours * 3600 + minutes * 60 + seconds;
    },
    
    // 상대 시간 포맷팅 (예: 2시간 전)
    formatRelativeTime: (publishedAt) => {
        const now = new Date();
        const published = new Date(publishedAt);
        const diffMs = now - published;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffHours / 24);
        
        if (diffDays > 0) {
            return `${diffDays}일 전`;
        } else if (diffHours > 0) {
            return `${diffHours}시간 전`;
        } else {
            return '방금 전';
        }
    },
    
    // API 키 검증
    validateApiKey: () => {
        return CONFIG.API_KEY && CONFIG.API_KEY !== 'YOUR_YOUTUBE_API_KEY_HERE';
    },
    
    // 디바이스 타입 감지
    getDeviceType: () => {
        const width = window.innerWidth;
        if (width < 768) return 'mobile';
        if (width < 1024) return 'tablet';
        return 'desktop';
    }
};
