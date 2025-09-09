// DOM 조작 및 이벤트 처리 로직
class KoreanTrendShorts {
    constructor() {
        this.shortsData = [];
        this.isLoading = false;
        
        // DOM 요소들
        this.elements = {
            loadingSpinner: document.getElementById('loadingSpinner'),
            errorMessage: document.getElementById('errorMessage'),
            errorText: document.getElementById('errorText'),
            retryBtn: document.getElementById('retryBtn'),
            refreshBtn: document.getElementById('refreshBtn'),
            shortsGrid: document.getElementById('shortsGrid'),
            lastUpdateTime: document.getElementById('lastUpdateTime')
        };

        this.init();
    }

    // 초기화
    init() {
        this.bindEvents();
        this.loadShorts();
    }

    // 이벤트 바인딩
    bindEvents() {
        // 새로고침 버튼
        this.elements.refreshBtn.addEventListener('click', () => {
            this.loadShorts();
        });

        // 재시도 버튼
        this.elements.retryBtn.addEventListener('click', () => {
            this.loadShorts();
        });

        // 윈도우 리사이즈 이벤트 (반응형 그리드 업데이트)
        window.addEventListener('resize', () => {
            this.updateGridLayout();
        });
    }

    // 로딩 상태 표시
    showLoading() {
        this.isLoading = true;
        this.elements.loadingSpinner.style.display = 'flex';
        this.elements.errorMessage.style.display = 'none';
        this.elements.shortsGrid.innerHTML = '';
    }

    // 로딩 상태 숨김
    hideLoading() {
        this.isLoading = false;
        this.elements.loadingSpinner.style.display = 'none';
    }

    // 에러 메시지 표시
    showError(message) {
        this.elements.errorText.textContent = message;
        this.elements.errorMessage.style.display = 'flex';
        this.elements.shortsGrid.innerHTML = '';
    }

    // 숏츠 데이터 로드
    async loadShorts() {
        if (this.isLoading) return;

        try {
            this.showLoading();
            
            // 최소 로딩 시간 보장 (UX 개선)
            const loadingPromise = new Promise(resolve => 
                setTimeout(resolve, CONFIG.UI.loadingDelay)
            );

            // API 호출과 로딩 시간을 병렬로 처리
            const [shortsData] = await Promise.all([
                youtubeAPI.getPopularShorts(),
                loadingPromise
            ]);

            this.shortsData = shortsData;
            this.updateLastUpdateTime();
            this.renderShorts();
            this.hideLoading();

        } catch (error) {
            console.error('숏츠 로드 실패:', error);
            this.hideLoading();
            this.showError(error.message || CONFIG.ERROR_MESSAGES.API_ERROR);
        }
    }

    // 숏츠 카드 렌더링
    renderShorts() {
        if (!this.shortsData || this.shortsData.length === 0) {
            this.showError(CONFIG.ERROR_MESSAGES.NO_VIDEOS);
            return;
        }

        const gridHTML = this.shortsData.map((short, index) => 
            this.createShortCard(short, index + 1)
        ).join('');

        this.elements.shortsGrid.innerHTML = gridHTML;
        this.updateGridLayout();
    }

    // 개별 숏츠 카드 생성
    createShortCard(short, rank) {
        const viewCount = UTILS.formatViewCount(short.viewCount);
        const publishedTime = UTILS.formatRelativeTime(short.publishedAt);
        const duration = this.formatDuration(short.duration);

        return `
            <div class="short-card" data-rank="${rank}">
                <div class="card-header">
                    <div class="rank-badge">${rank}위</div>
                    <div class="duration-badge">${duration}</div>
                </div>
                
                <div class="thumbnail-container" onclick="window.open('${CONFIG.YOUTUBE.WATCH_URL}${short.id}', '_blank')">
                    <img 
                        src="${short.thumbnail}" 
                        alt="${short.title}"
                        class="thumbnail"
                        loading="lazy"
                        onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNDAgODBMMTYwIDEwMEwxNDAgMTIwTDEyMCAxMDBMMTQwIDgwWiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K'"
                    >
                    <div class="play-overlay">
                        <i class="fab fa-youtube"></i>
                    </div>
                </div>
                
                <div class="card-content">
                    <h3 class="video-title" title="${short.title}">
                        ${this.truncateText(short.title, 60)}
                    </h3>
                    
                    <div class="channel-info">
                        <span class="channel-name" title="${short.channelTitle}">
                            ${this.truncateText(short.channelTitle, 30)}
                        </span>
                    </div>
                    
                    <div class="video-stats">
                        <div class="stat-item">
                            <i class="fas fa-eye"></i>
                            <span>${viewCount}회</span>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-clock"></i>
                            <span>${publishedTime}</span>
                        </div>
                    </div>
                </div>
                
                <div class="card-footer">
                    <button class="watch-btn" onclick="window.open('${CONFIG.YOUTUBE.WATCH_URL}${short.id}', '_blank')">
                        <i class="fab fa-youtube"></i>
                        YouTube에서 보기
                    </button>
                </div>
            </div>
        `;
    }

    // 지속시간 포맷팅 (초 → MM:SS)
    formatDuration(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    // 텍스트 자르기
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }

    // 그리드 레이아웃 업데이트
    updateGridLayout() {
        const width = window.innerWidth;
        
        // 이미지와 같은 3열 레이아웃으로 고정
        if (width < 768) {
            // 모바일: 1열
            this.elements.shortsGrid.style.gridTemplateColumns = '1fr';
        } else {
            // 태블릿 이상: 3열 고정
            this.elements.shortsGrid.style.gridTemplateColumns = 'repeat(3, 1fr)';
        }
    }

    // 마지막 업데이트 시간 업데이트
    updateLastUpdateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        this.elements.lastUpdateTime.textContent = `마지막 업데이트: ${timeString}`;
    }

    // 카드 애니메이션 효과
    animateCards() {
        const cards = this.elements.shortsGrid.querySelectorAll('.short-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = `all ${CONFIG.UI.animationDuration}ms ease-out`;
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
}

// 페이지 로드 완료 시 앱 초기화
document.addEventListener('DOMContentLoaded', () => {
    // API 키 검증
    if (!UTILS.validateApiKey()) {
        const errorMessage = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        errorText.textContent = CONFIG.ERROR_MESSAGES.API_KEY_MISSING;
        errorMessage.style.display = 'flex';
        return;
    }

    // 앱 초기화
    window.koreanTrendShorts = new KoreanTrendShorts();
});

// 전역 함수들 (HTML에서 사용)
window.openYouTube = (videoId) => {
    window.open(`${CONFIG.YOUTUBE.WATCH_URL}${videoId}`, '_blank');
};

window.openChannel = (channelId) => {
    window.open(`${CONFIG.YOUTUBE.CHANNEL_URL}${channelId}`, '_blank');
};
