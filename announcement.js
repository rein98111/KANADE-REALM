// 公告資料陣列
const announcementsData = [
    {
    id: "2026080301",
    date: "2026.08.03",
    tag: "置頂 / 圖譜",
    title: "譜面上傳(透過電子郵件郵寄)與進榜規範",
    content: `
        <h2>自製譜面上傳與審核機制說明</h2>
        <p>各位奏者大家好！</p>
        <p>若您想將創作的音樂譜面發布至遊戲線上排行榜，供更多玩家挑戰與交流，請透過 <strong>單機版本</strong> 完成譜面製作後，依照以下說明進行上傳申請：</p>

        <h3>上傳方式與唯一管道</h3>
        <p>目前遊戲僅支援透過 Email 郵寄方式審核自製譜面，請將打包好的檔案寄送至指定信箱：</p>
        <ul>
            <li><strong>投稿信箱：</strong>uuuuu98111@gmail.com</li>
            <li><strong>信件標題格式：</strong><code>【譜面投稿】音樂曲名 - 創作者名稱</code></li>
            <li><strong>夾帶附件：</strong>請將該曲目的完整資料夾打包為 <strong>.zip 壓縮檔</strong> 附於信件中（須包含音檔、譜面檔及背景圖檔，不一定要 preview 音檔）。</li>
        </ul>

        <h3>信件內文建議格式</h3>
        <p>為了加速審核流程，寄信時請於內文中附上以下資訊：</p>
        <ol>
            <li>奏者暱稱 / 創作者名稱：</li>
            <li>曲名與原作者：</li>
            <li>譜面難度與預估 Rating / BPM：</li>
        </ol>

        <h3>圖譜進榜規範</h3>
        <ul>
            <li>Note 必須有跟著音樂做，不可做沒有音樂性的譜面</li>
            <li>譜面標題、作曲家、製作者必填，不可空白</li>
            <li>譜面必須可玩</li>
            <li>歌曲分類與標題一致</li>
			<li>難度名沒有特別限制，想不到可以直接參考以下難度名</li>
			<p>Easy, Beginner, EZ, Novice, BASIC / BSC</p>
			<p>Normal, Basic, NM, Medium, NOVICE / NOV, Past, Whisper</p>
			<p>Hard, Hyper, Difficult, HD, ADVANCED / ADV, Present, Acoustic</p>
			<p>Insane, Another, Expert, MX, SHD, EX, EXHAUST / EXH, Future, Ultra, Lunatic</p>
			<p>Expert, Black Another, Challenge, SC, EX, INFINITE / INF, GRAVITY / GRV, MAXIMUM / MXM, ULTMATE / ULT, Eternal, Master, Chaos, Extra, Special, Extra Stage, Phanmtasm</p>
			<p>Leggendaria, HEAVENLY / HVN, VIVID / VVD, EXCEED / XCD, Beyond, Re:MASTER, ULTIMA / WORLD'S END, LUNATIC, Glitch / Crash</p>
		</ul>

        <h3>投稿注意事項</h3>
        <ul>
            <li>在收到郵件後會進行譜面品質與流暢度的審核，審核通過後將會把譜面納入線上版開放排行榜！</li>
        </ul>

        <p><strong>期待收到大家的精彩創作！</strong></p>
    `
    },
    {
        id: "2026080401",
        date: "2026.08.04",
        tag: "通知",
        title: "奏界・斬響 | KANADE REALM : ZANKYO 單機版本會在下一張譜面製作完成後開放下載",
        image: "https://i.ytimg.com/vi/05O0OArLCdk/maxresdefault.jpg", // 填入你的圖片網址
        content: `
        <h2>奏界・斬響 單機版本（譜面編輯器）即將開放！</h2>
        <p>各位奏者大家好！</p>
        <p>為了讓大家能夠自由創作屬於自己的演奏殘響，<strong>《奏界・斬響 | KANADE REALM : ZANKYO》</strong> 的單機離線版本（含譜面製作工具）已進入最後測試階段！</p>

        <h3>開放下載時程說明</h3>
        <ul>
            <li><strong>開放時間：</strong>團隊目前正全力製作下一張全新官方譜面中，待該譜面<strong>製作並測試完成後</strong>，將隨即釋出單機版本的檔案！</li>
            <li><strong>下載內容：</strong>包含遊戲單機主程式與完整譜面編輯器（Editor），玩家可直接在單機環境下進行譜面創作、音效對時與現場調試。</li>
        </ul>

        <h3>自製譜面與線上進榜</h3>
        <p>單機版本製作完成的譜面，可透過先前公告的 <strong>Email 郵寄審核機制</strong> 進行投稿。通過品質審核後，該譜面將有機會納入線上版本！</p>

        <p>請持續關注官方後續公告，感謝大家的支持與耐心等待！</p>
        `
    },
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
        tag: "圖譜",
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