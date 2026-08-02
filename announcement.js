// 公告資料陣列
const announcementsData = [
    {
        id: "2026080202",
        date: "2026.08.02",
        tag: "通知",
        title: "奏界・斬響 | KANADE REALM : ZANKYO 官方網站正式上線",
        image: "https://i.ibb.co/gbgbxPqZ/kk.png", // 填入你的圖片網址
        content: `
            <p>歡迎來到《奏界・斬響 | KANADE REALM : ZANKYO》官方網站！</p>
            <p>為了給玩家帶來更完善的遊戲體驗，我們正式推出了全新官方網站。以下為官網的主要內容：</p>
            <br>
            <ul>
                <li><strong>最新公告：</strong>第一時間掌握遊戲更新、維護與活動資訊。</li>
                <li><strong>遊戲特色：</strong>深入了解遊戲的機制及玩法。</li>
                <li><strong>常見問題 (FAQ)：</strong>快速解答關於幀率 (FPS)、系統支援等技術問題。</li>
            </ul>
            <br>
            <p>未來我們還會陸續推出更多精彩內容，感謝大家的支持！</p>
        `
    },
    {
        id: "2026080201",
        date: "2026.08.02",
        tag: "新譜面",
        title: "【Lyrith -迷宮リリス-】 被加到排行榜了！",
        image: "https://i1.sndcdn.com/artworks-000246257415-gox2qd-t500x500.jpg",
        content: `
            <p>新譜面登場！《<strong>Lyrith -迷宮リリス-</strong>》現在可以在排行榜上一展身手囉！</p>
            <br>
            <p><strong>【譜面詳細資訊】</strong></p>
            <table style="width:100%; border-collapse: collapse; margin-top: 10px;">
                <tr><td><strong>Artist</strong></td><td>ユメミド</td></tr>
                <tr><td><strong>Level</strong></td><td>9.42</td></tr>
                <tr><td><strong>BPM</strong></td><td>177</td></tr>
                <tr><td><strong>Full Combo</strong></td><td>731</td></tr>
            </table>
            <br>
            <p>準備好你的手指，一起來挑戰完美 Full Combo 吧！</p>
        `
    }
];

// 生成公告列表項目的 HTML
function createNewsItemHTML(item) {
    return `
        <a href="news_detail.html?id=${item.id}" class="news-item">
            <span class="news-date">${item.date}</span>
            <span class="news-tag">${item.tag}</span>
            <span class="news-title-text">${item.title}</span>
        </a>
    `;
}

// 渲染公告列表
function renderAnnouncements() {
    const homeNewsContainer = document.getElementById('home-news-list');
    const allNewsContainer = document.getElementById('all-news-list');

    if (homeNewsContainer) {
        homeNewsContainer.innerHTML = announcementsData
            .slice(0, 3)
            .map(item => createNewsItemHTML(item))
            .join('');
    }

    if (allNewsContainer) {
        allNewsContainer.innerHTML = announcementsData
            .map(item => createNewsItemHTML(item))
            .join('');
    }
}

document.addEventListener('DOMContentLoaded', renderAnnouncements);