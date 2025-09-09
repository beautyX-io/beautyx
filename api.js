// YouTube Data API v3 호출 로직
class YouTubeAPI {
    constructor() {
        this.baseUrl = CONFIG.API_BASE_URL;
        this.apiKey = CONFIG.API_KEY;
    }

    // API 키 검증
    validateApiKey() {
        if (!UTILS.validateApiKey()) {
            throw new Error(CONFIG.ERROR_MESSAGES.API_KEY_MISSING);
        }
    }

    // API 요청 실행
    async makeRequest(endpoint, params = {}) {
        try {
            this.validateApiKey();
            
            const url = new URL(`${this.baseUrl}/${endpoint}`);
            url.searchParams.append('key', this.apiKey);
            
            // 기본 파라미터와 추가 파라미터 병합
            const allParams = { ...CONFIG.REQUEST_PARAMS, ...params };
            
            Object.entries(allParams).forEach(([key, value]) => {
                // null이나 undefined 값은 제외
                if (value !== null && value !== undefined) {
                    url.searchParams.append(key, value);
                }
            });

            console.log('API 요청 URL:', url.toString());
            console.log('요청 파라미터:', allParams);

            const response = await fetch(url.toString());
            
            console.log('API 응답 상태:', response.status, response.statusText);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error('API 에러 응답:', errorData);
                
                // 구체적인 에러 메시지 제공
                if (errorData.error) {
                    const errorMessage = errorData.error.message || CONFIG.ERROR_MESSAGES.API_ERROR;
                    const errorCode = errorData.error.code || 'UNKNOWN';
                    throw new Error(`${errorMessage} (코드: ${errorCode})`);
                }
                
                throw new Error(CONFIG.ERROR_MESSAGES.API_ERROR);
            }

            const data = await response.json();
            console.log('API 응답 데이터:', data);
            return data;
        } catch (error) {
            console.error('API 요청 실패:', error);
            
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error(CONFIG.ERROR_MESSAGES.NETWORK_ERROR);
            }
            throw error;
        }
    }


    // 60초 이하 영상 필터링
    filterShortVideos(videos) {
        console.log('필터링 전 영상 수:', videos.length);
        
        const filteredVideos = videos.filter(video => {
            const duration = UTILS.parseDuration(video.contentDetails?.duration || 'PT0S');
            const isShort = duration <= CONFIG.FILTER.maxDuration && duration > 0;
            
            console.log(`영상: ${video.snippet?.title || '제목 없음'}, 지속시간: ${duration}초, 숏츠 여부: ${isShort}`);
            
            return isShort;
        });
        
        console.log('필터링 후 영상 수:', filteredVideos.length);
        return filteredVideos;
    }

    // 영상 데이터 정리 및 포맷팅
    formatVideoData(video) {
        const snippet = video.snippet || {};
        const statistics = video.statistics || {};
        const contentDetails = video.contentDetails || {};

        return {
            id: video.id,
            title: snippet.title || '제목 없음',
            channelTitle: snippet.channelTitle || '채널명 없음',
            channelId: snippet.channelId || '',
            thumbnail: snippet.thumbnails?.high?.url || snippet.thumbnails?.medium?.url || '',
            viewCount: parseInt(statistics.viewCount || 0),
            publishedAt: snippet.publishedAt || '',
            duration: UTILS.parseDuration(contentDetails.duration || 'PT0S'),
            description: snippet.description || ''
        };
    }

    // 인기 숏츠 조회 (메인 함수)
    async getPopularShorts() {
        try {
            console.log('인기 숏츠 조회 시작...');
            
            // 1. 인기 영상 조회 (모든 정보를 한 번에)
            const data = await this.makeRequest('videos', {
                part: 'snippet,statistics,contentDetails',
                chart: 'mostPopular',
                regionCode: 'KR',
                maxResults: 50
            });
            
            if (!data.items || data.items.length === 0) {
                throw new Error(CONFIG.ERROR_MESSAGES.NO_VIDEOS);
            }

            console.log(`총 ${data.items.length}개의 인기 영상 조회됨`);

            // 2. 60초 이하 영상 필터링 (임시로 비활성화)
            const shortVideos = this.filterShortVideos(data.items);
            console.log(`60초 이하 영상 ${shortVideos.length}개 필터링됨`);

            // 3. 임시로 모든 영상 사용 (필터링 비활성화)
            const videosToUse = data.items; // 필터링 없이 모든 영상 사용
            console.log(`사용할 영상 수: ${videosToUse.length}개 (필터링 비활성화)`);

            // 4. 데이터 정리 및 포맷팅
            const formattedVideos = videosToUse.map(video => this.formatVideoData(video));

            // 4. 조회수 기준 정렬
            formattedVideos.sort((a, b) => b.viewCount - a.viewCount);

            // 5. 상위 10개 선택
            const topShorts = formattedVideos.slice(0, CONFIG.FILTER.targetCount);

            console.log(`최종 ${topShorts.length}개의 숏츠 선택됨`);
            return topShorts;

        } catch (error) {
            console.error('인기 숏츠 조회 실패:', error);
            throw error;
        }
    }

    // 채널 정보 조회 (선택사항)
    async getChannelInfo(channelId) {
        try {
            const data = await this.makeRequest('channels', {
                part: 'snippet,statistics',
                id: channelId
            });

            if (data.items && data.items.length > 0) {
                const channel = data.items[0];
                return {
                    title: channel.snippet?.title || '',
                    thumbnail: channel.snippet?.thumbnails?.default?.url || '',
                    subscriberCount: parseInt(channel.statistics?.subscriberCount || 0)
                };
            }

            return null;
        } catch (error) {
            console.error('채널 정보 조회 실패:', error);
            return null;
        }
    }
}

// API 인스턴스 생성
const youtubeAPI = new YouTubeAPI();

// 전역 함수로 export (main.js에서 사용)
window.youtubeAPI = youtubeAPI;
