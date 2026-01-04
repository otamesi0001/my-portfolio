/* =========================================
   1. MASTER DATABASE (作品データ)
   ========================================= */
const worksData = [
    {
        id: 1,
        title: "モーショングラフィックス01",
        category: "motion", 
        date: "2025.12.25",
        image: "写真01.jpg", 
        desc: "BlenderとAfter Effectsを融合させたモーショングラフィック作品",
        detail: `
            <p>Blenderでモデリングを行い、After Effectsで合成・エフェクト処理を行った意欲作です。</p>
            <h3>制作のポイント</h3>
            <ul>
                <li>サイバーパンクな色使いを意識しました。</li>
                <li>グリッチエフェクトを自作して適用しています。</li>
            </ul>
        `,
        tools: "Blender / After Effects",
        link: "https://youtu.be/AgJc_htWI7o"
    },
    {
        id: 2,
        title: "モーショングラフィックス02",
        category: "motion",
        date: "2025.08.28",
        image: "02.jpg",
        desc: "ラップの際の文字のデザインを意識して制作した作品",
        detail: `
            <p>タイポグラフィの動きにこだわり、音楽のリズムに完全に同期させました。</p>
        `,
        tools: "After Effects",
        link: "https://youtu.be/fS7H74ltkb8"
    },
    // ... 他の作品データ（ID:3以降）もここに記述してください ...
    {
        id: 3,
        title: "オリジナルモデルガン01",
        category: "modeling",
        date: "2025.07.30",
        image: "B01.png",
        desc: "Blender,3Dprintを使用して制作した創作銃（撃てません）。",
        detail: ``,
        tools: "After Effects",
        link: "#"
    },
    {
        id: 4,
        title: "オリジナルキャラクターフィギュア（現在制作中）",
        category: "modeling",
        date: "2026.01.04〜",
        image: "B03.png",
        desc: "Blenderと3Dprintを使用しオリジナルフィギュア（の3Dモデル）",
        detail: ``,
        tools: "After Effects",
        link: "#"
    },
    {
        id: 5,
        title: "モーショングラフィックス03",
        category: "motion",
        date: "2025.12.11",
        image: "03.jpg",
        desc: "After Effectsで幻想的な背景を作ることを目標に制作。",
        detail: ``,
        tools: "After Effects",
        link: "https://youtu.be/we6NoFf4mJ8"
    },
    {
        id: 6,
        title: "モーショングラフィックス04",
        category: "motion",
        date: "2025.08.28",
        image: "04.jpg",
        desc: "Blenderで一から背景を作った作品。",
        detail: ``,
        tools: "After Effects",
        link: "https://youtu.be/fS7H74ltkb8"
    },
    {
        id: 7,
        title: "モーショングラフィックス05",
        category: "motion",
        date: "2025.09.09",
        image: "05.jpg",
        desc: "シンメトリーの文字配置を意識して作成。",
        detail: ``,
        tools: "After Effects",
        link: "https://youtu.be/X6lt_BMRfxI"
    },
    {
        id: 8,
        title: "モーショングラフィックス06",
        category: "motion",
        date: "2025.04.30",
        image: "06.jpg",
        desc: "初めて作成したモーショングラフィック作品。",
        detail: ``,
        tools: "After Effects",
        link: "https://youtu.be/X6lt_BMRfxI"
    },
    {
        id: 9,
        title: "オリジナルモデルガン02",
        category: "modeling",
        date: "2025.07.30",
        image: "B02.png",
        desc: "Blender,3Dprintを使用して制作した二本目の創作銃（撃てません）。",
        detail: ``,
        tools: "After Effects",
        link: "#"
    },
    {
        id: 10,
        title: "none",
        category: "other",
        date: "2026.00.00",
        image: "",
        desc: "",
        detail: ``,
        tools: "After Effects",
        link: "#"
    },
];


/* =========================================
   2. システム制御（全ページ共通・重複なし版）
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {

    /* --- A. 詳細モーダルを開く関数 --- */
    const modal = document.getElementById('work-modal');
    
    function openModal(item) {
        if (!modal) return;
        
        const mImg = document.getElementById('modal-img');
        const mTitle = document.getElementById('modal-title');
        const mCat = document.getElementById('modal-cat');
        const mDate = document.getElementById('modal-date');
        const mFileId = document.getElementById('modal-file-id');
        const mLink = document.getElementById('modal-link');
        const mTools = document.getElementById('modal-tools');
        const mDetail = document.getElementById('modal-detail');

        if(mImg) mImg.src = item.image;
        if(mTitle) mTitle.innerText = item.title;
        if(mCat) mCat.innerText = item.category.toUpperCase();
        if(mDate) mDate.innerText = item.date;
        if(mFileId) mFileId.innerText = `ID_${String(item.id).padStart(3, '0')}.dat`;
        if(mLink) mLink.href = item.link;

        if(mTools) mTools.innerText = item.tools ? item.tools : "-";

        if(mDetail) {
            if (item.detail) {
                mDetail.innerHTML = item.detail;
            } else if (item.desc) {
                mDetail.innerHTML = `<p>${item.desc}</p>`;
            } else {
                mDetail.innerHTML = "";
            }
        }

        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden'; 
    }

    function closeModal() {
        if(modal) {
            modal.classList.remove('is-open');
            document.body.style.overflow = '';
        }
    }
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }


    /* --- ★変更点：Repeater Itemのランダムリンク化（重複なし） --- */
    const repeaterItems = document.querySelectorAll('.repeater-item');
    const masterPreview = document.getElementById('master-preview');
    const pTitle = document.getElementById('preview-title');
    const pInfo = document.getElementById('preview-info');
    const pImg = document.getElementById('preview-img');

    if (repeaterItems.length > 0 && worksData.length > 0) {
        // 1. 作品データをコピーしてシャッフル（重複を防ぐため）
        const shuffledWorks = [...worksData].sort(() => 0.5 - Math.random());

        repeaterItems.forEach((item, index) => {
            // 2. シャッフルしたリストから順番に取り出す
            // アイテム数が作品数より多い場合は、ループして再度先頭から使う
            const work = shuffledWorks[index % shuffledWorks.length];

            // 3. データをセット
            item.setAttribute('data-title', work.title);
            item.setAttribute('data-info', `[${work.category.toUpperCase()}] ${work.date}`);
            item.setAttribute('data-img', work.image);
            item.style.cursor = 'pointer';

            // 4. クリックイベント
            item.addEventListener('click', (e) => {
                e.preventDefault();
                openModal(work);
            });

            // 5. ホバーイベント（プレビュー）
            if (masterPreview) {
                item.addEventListener('mouseenter', () => {
                    if(pTitle) pTitle.innerText = item.getAttribute('data-title');
                    if(pInfo) pInfo.innerText = item.getAttribute('data-info');
                    const imgSrc = item.getAttribute('data-img');
                    if(imgSrc && pImg) pImg.src = imgSrc;
                    
                    masterPreview.classList.add('is-active');
                });
                item.addEventListener('mouseleave', () => {
                    masterPreview.classList.remove('is-active');
                });
            }
        });
    }


    /* --- C. スパイラルギャラリー制御 --- */
    const axis = document.querySelector('.spiral-axis');
    const scrollContainer = document.querySelector('.spiral-scroll-container');
    const stage = document.querySelector('.spiral-stage');
    const bgArea = document.querySelector('.lower-black-area2');

    if (axis && worksData.length > 0) {
        axis.innerHTML = `
            <div class="spiral-core-line"></div>
            <div class="depth-structure">
                <div class="structure-pole" style="--r: 0;"></div><div class="structure-pole" style="--r: 45;"></div>
                <div class="structure-pole" style="--r: 90;"></div><div class="structure-pole" style="--r: 135;"></div>
                <div class="structure-pole" style="--r: 180;"></div><div class="structure-pole" style="--r: 225;"></div>
                <div class="structure-pole" style="--r: 270;"></div><div class="structure-pole" style="--r: 315;"></div>
                <div class="structure-ring" style="--h: -500px"></div><div class="structure-ring" style="--h: 0px"></div>
                <div class="structure-ring" style="--h: 500px"></div>
            </div>
            <div class="spiral-core-line"></div>
        `;

        const totalItems = 32;       
        const itemPitch = 160;       
        const itemsPerSet = 8;       
        const loopHeight = itemPitch * itemsPerSet; 
        const spinDuration = 30;

        for (let i = 1; i <= totalItems; i++) {
            const dataIndex = (i - 1) % worksData.length;
            const item = worksData[dataIndex];

            const div = document.createElement('div');
            div.classList.add('spiral-item');
            div.style.setProperty('--i', i);

            div.innerHTML = `
                <div class="work-content-wrapper" style="cursor: pointer;">
                    <div class="work-img"><img src="${item.image}" alt="${item.title}"></div>
                    <div class="work-info">
                        <span class="w-id">ID_${String(item.id).padStart(2, '0')}</span>
                        <span class="w-name">${item.title}</span>
                    </div>
                </div>
            `;

            div.addEventListener('click', (e) => {
                e.preventDefault(); 
                e.stopPropagation();

                if (div.classList.contains('active')) {
                    openModal(item);
                } else {
                    axis.style.animation = 'none';
                    scrollContainer.style.animation = 'none';
                    const transitionSetting = 'transform 1.5s cubic-bezier(0.1, 0.7, 0.1, 1)';
                    axis.style.transition = transitionSetting;
                    scrollContainer.style.transition = transitionSetting;

                    const currentDegree = -1 * i * 45; 
                    const stageHeight = stage.offsetHeight;
                    const itemPosY = i * itemPitch;
                    const adjustment = -150; 
                    const currentTranslateY = (stageHeight / 2) - itemPosY + adjustment;

                    axis.style.transform = `rotateY(${currentDegree}deg)`;
                    scrollContainer.style.transform = `translateY(${currentTranslateY}px)`;

                    const allItems = axis.querySelectorAll('.spiral-item');
                    allItems.forEach(el => {
                        el.classList.remove('active');
                        el.style.opacity = '0.3';
                        el.style.filter = 'grayscale(100%) blur(2px)';
                        el.style.zIndex = '';
                        el.style.transition = 'all 1.5s ease';
                    });
                    
                    div.classList.add('active');
                    div.style.opacity = '1';
                    div.style.filter = 'grayscale(0%) blur(0px)';
                    div.style.zIndex = '1000';
                    axis.dataset.lastDeg = currentDegree;
                    axis.dataset.lastY = currentTranslateY;
                }
            });
            axis.appendChild(div);
        }

        if (bgArea) {
            bgArea.addEventListener('click', (e) => {
                if (!e.target.closest('.spiral-item')) {
                    const lastDeg = parseFloat(axis.dataset.lastDeg || 0);
                    const lastY = parseFloat(axis.dataset.lastY || 0);
                    axis.style.transition = 'none';
                    scrollContainer.style.transition = 'none';
                    let normalizedDeg = lastDeg % 360; 
                    if (normalizedDeg < 0) normalizedDeg += 360; 
                    let normalizedY = lastY % loopHeight;
                    if (normalizedY > 0) normalizedY -= loopHeight;

                    const spinProgress = normalizedDeg / 360;
                    const spinDelay = -1 * (spinProgress * spinDuration);
                    const scrollDelay = -1 * ((normalizedY - (-loopHeight)) / loopHeight * 20);

                    axis.style.transform = `rotateY(${normalizedDeg}deg)`;
                    scrollContainer.style.transform = `translateY(${normalizedY}px)`;
                    void axis.offsetWidth; 

                    axis.style.transform = '';
                    scrollContainer.style.transform = '';
                    axis.style.animation = `spiral-spin ${spinDuration}s linear infinite`;
                    axis.style.animationDelay = `${spinDelay}s`;
                    scrollContainer.style.animation = `scroll-loop 20s linear infinite`;
                    scrollContainer.style.animationDelay = `${scrollDelay}s`;

                    const allItems = axis.querySelectorAll('.spiral-item');
                    allItems.forEach(el => {
                        el.classList.remove('active');
                        el.style.opacity = '';
                        el.style.filter = '';
                        el.style.zIndex = '';
                        el.style.transition = 'all 0.5s ease';
                    });
                }
            });
        }
    }


    /* --- D. TOPページ LATEST WORKS --- */
    const sortedData = [...worksData].sort((a, b) => new Date(b.date) - new Date(a.date));
    const work1Wrapper = document.getElementById('latest-work-1');
    const work2Wrapper = document.getElementById('latest-work-2');
    const work1Img = document.getElementById('work1-img');
    const work1Title = document.getElementById('work1-title');
    const work1Cat = document.getElementById('work1-cat');
    const work2Img = document.getElementById('work2-img');
    const work2Title = document.getElementById('work2-title');
    const work2Cat = document.getElementById('work2-cat');

    if (sortedData[0]) {
        if(work1Img) { work1Img.src = sortedData[0].image; work1Img.alt = sortedData[0].title; }
        if(work1Title) work1Title.innerText = sortedData[0].title;
        if(work1Cat) work1Cat.innerText = `[ ${sortedData[0].category.toUpperCase()} ]`;
        if(work1Wrapper) {
            work1Wrapper.style.cursor = "pointer"; 
            work1Wrapper.addEventListener('click', () => openModal(sortedData[0]));
        }
    }
    if (sortedData[1]) {
        if(work2Img) { work2Img.src = sortedData[1].image; work2Img.alt = sortedData[1].title; }
        if(work2Title) work2Title.innerText = sortedData[1].title;
        if(work2Cat) work2Cat.innerText = `[ ${sortedData[1].category.toUpperCase()} ]`;
        if(work2Wrapper) {
            work2Wrapper.style.cursor = "pointer"; 
            work2Wrapper.addEventListener('click', () => openModal(sortedData[1]));
        }
    }


    /* --- E. WORKSページ グリッド表示（ページネーション付き） --- */
    const gridContainer = document.getElementById('works-grid');
    const paginationContainer = document.getElementById('pagination'); // ページネーション用

    if (gridContainer) {
        const filterBtns = document.querySelectorAll('.sys-filter-btn');
        const searchInput = document.getElementById('work-search');
        const sortSelect = document.getElementById('sort-select');
        const countSpan = document.getElementById('item-count');

        let currentCategory = 'all';
        let currentSearch = '';
        let currentSort = 'newest';
        
        // ★ページネーション設定
        let currentPage = 1;
        const itemsPerPage = 9; // 1ページに表示する数

        function renderWorks() {
            gridContainer.innerHTML = '';
            
            // 1. フィルタリング & 検索
            let filteredData = worksData.filter(item => {
                const catMatch = (currentCategory === 'all') || (item.category === currentCategory);
                const searchLower = currentSearch.toLowerCase();
                const textMatch = item.title.toLowerCase().includes(searchLower) || 
                                  item.desc.toLowerCase().includes(searchLower);
                return catMatch && textMatch;
            });

            // 2. ソート
            filteredData.sort((a, b) => {
                const dateA = new Date(a.date);
                const dateB = new Date(b.date);
                return currentSort === 'newest' ? (dateB - dateA) : (dateA - dateB);
            });

            // 件数更新
            if(countSpan) countSpan.innerText = filteredData.length;

            // 3. ページネーション計算
            const totalPages = Math.ceil(filteredData.length / itemsPerPage);
            
            // 現在のページが総ページ数を超えていたら調整（削除などでページが減った場合）
            if (currentPage > totalPages) currentPage = 1;

            // 表示するデータの範囲を決定
            const startIndex = (currentPage - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const paginatedItems = filteredData.slice(startIndex, endIndex);
            
            // 4. グリッド描画 (切り取った paginatedItems だけを表示)
            paginatedItems.forEach(item => {
                const card = document.createElement('div');
                card.classList.add('work-file-card', 'reveal');
                card.innerHTML = `
                    <div class="work-thumb-box">
                        <span class="work-cat-badge">${item.category.toUpperCase()}</span>
                        <img src="${item.image}" alt="${item.title}" class="work-thumb-img">
                    </div>
                    <div class="work-info">
                        <div>
                            <span class="work-date">[DATE: ${item.date}]</span>
                            <h3 class="work-title">${item.title}</h3>
                            <p class="work-desc">${item.desc}</p>
                        </div>
                        <button class="work-link-btn" type="button">>> OPEN_FILE</button>
                    </div>
                `;
                card.addEventListener('click', (e) => {
                    e.preventDefault(); 
                    openModal(item);
                });
                gridContainer.appendChild(card);
            });

            // 5. ページネーションボタンの描画
            renderPagination(totalPages);
        }

        // ページネーションボタンを作る関数
        function renderPagination(totalPages) {
            if (!paginationContainer) return;
            paginationContainer.innerHTML = '';

            // ページが1つしかない、またはデータが無い場合はボタンを表示しない
            if (totalPages <= 1) return;

            // [PREV] ボタン
            const prevBtn = document.createElement('button');
            prevBtn.innerText = '< PREV';
            prevBtn.classList.add('page-btn');
            prevBtn.disabled = (currentPage === 1);
            prevBtn.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage--;
                    renderWorks();
                    window.scrollTo({ top: 0, behavior: 'smooth' }); // ページ上部へスクロール
                }
            });
            paginationContainer.appendChild(prevBtn);

            // [1] [2] [3] ... 番号ボタン
            for (let i = 1; i <= totalPages; i++) {
                const pageBtn = document.createElement('button');
                pageBtn.innerText = i;
                pageBtn.classList.add('page-btn');
                if (i === currentPage) pageBtn.classList.add('active');
                
                pageBtn.addEventListener('click', () => {
                    currentPage = i;
                    renderWorks();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
                paginationContainer.appendChild(pageBtn);
            }

            // [NEXT] ボタン
            const nextBtn = document.createElement('button');
            nextBtn.innerText = 'NEXT >';
            nextBtn.classList.add('page-btn');
            nextBtn.disabled = (currentPage === totalPages);
            nextBtn.addEventListener('click', () => {
                if (currentPage < totalPages) {
                    currentPage++;
                    renderWorks();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
            paginationContainer.appendChild(nextBtn);
        }

        // イベントリスナー
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.getAttribute('data-filter');
                currentPage = 1; // ★フィルタ変更時は1ページ目に戻す
                renderWorks();
            });
        });
        if(searchInput) searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            currentPage = 1; // ★検索時は1ページ目に戻す
            renderWorks();
        });
        if(sortSelect) sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            currentPage = 1; // ★ソート変更時も一応戻す
            renderWorks();
        });

        renderWorks();
    }


    /* --- F. その他の演出 --- */
    function updateSystemTime() {
        const dateEl = document.getElementById('sys-date');
        const timeEl = document.getElementById('sys-time');
        if (dateEl && timeEl) {
            const now = new Date();
            dateEl.innerText = now.toISOString().split('T')[0];
            timeEl.innerText = now.toTimeString().split(' ')[0];
        }
    }
    setInterval(updateSystemTime, 1000);
    updateSystemTime();

    function reveal() {
        const reveals = document.querySelectorAll(".reveal");
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 150) el.classList.add("active");
        });
    }
    window.addEventListener("scroll", reveal);
    reveal();

    // ライン描画
    function drawLines() {
        const svg = document.getElementById('path-svg');
        if (!svg) return;
        svg.style.height = document.documentElement.scrollHeight + 'px';
        svg.innerHTML = ''; 

        const navBox = document.querySelector('.nav-bg-box');
        const skillsBox = document.querySelector('.window-box'); 
        const workItems = document.querySelectorAll('.work-item');

        if(navBox && skillsBox) {
            connectElements(navBox, skillsBox, '#000', 0, false);
        }
        if(skillsBox && workItems.length > 0) {
            workItems.forEach((item, index) => {
                connectElements(skillsBox, item, '#000', 0.8 + (index * 0.4), true); 
            });
        }
    }

    function connectElements(startElem, endElem, color, delay, isWork) {
        if (!startElem || !endElem) return;
        const svg = document.getElementById('path-svg');
        const startRect = startElem.getBoundingClientRect();
        const endRect = endElem.getBoundingClientRect();
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        const scrollX = window.pageXOffset || document.documentElement.scrollLeft;

        let d = "";
        if (isWork) {
            const sX = startRect.left + scrollX;
            const sY = startRect.top + (startRect.height / 2) + scrollY;
            const eX = endRect.left + (endRect.width / 2) + scrollX;
            const eY = endRect.top + scrollY;
            d = `M ${sX} ${sY} H ${sX - 140} V ${eY - 85} H ${eX} V ${eY}`;
        } else {
            const sX = startRect.right + scrollX;
            const sY = startRect.top + (startRect.height / 2) + scrollY;
            const eX = endRect.left + (endRect.width / 2) + scrollX;
            const eY = endRect.top + (endRect.height / 300) + scrollY;
            d = `M ${sX} ${sY} H ${eX} V ${eY}`;
        }

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '1.2');
        path.setAttribute('fill', 'none');
        
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        path.style.animation = `drawPath 1.5s forwards ease-in-out ${delay}s`;
        
        svg.appendChild(path);
    }
    setTimeout(drawLines, 500);
    window.addEventListener('resize', drawLines);

});