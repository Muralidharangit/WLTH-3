document.addEventListener('DOMContentLoaded', () => {
    // 0. INITIALIZE LENIS SMOOTH SCROLL
    const mainFeedEl = document.querySelector('.main-feed');
    const mainFeedContentEl = document.querySelector('.main-feed-content');
    
    if (mainFeedEl && mainFeedContentEl) {
        const lenis = new Lenis({
            wrapper: mainFeedEl,
            content: mainFeedContentEl,
            lerp: 0.1,
            duration: 1.2,
            smoothWheel: true,
            wheelMultiplier: 1.0,
            touchMultiplier: 1.5,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }

    // 1. MOBILE MENU DRAWER TOGGLE
    const menuToggleBtn = document.getElementById('menu-toggle');
    const sidebarCloseBtn = document.getElementById('sidebar-close');
    const leftSidebar = document.getElementById('left-sidebar');

    if (menuToggleBtn && leftSidebar) {
        menuToggleBtn.addEventListener('click', () => {
            leftSidebar.classList.add('open');
        });
    }

    if (sidebarCloseBtn && leftSidebar) {
        sidebarCloseBtn.addEventListener('click', () => {
            leftSidebar.classList.remove('open');
        });
    }

    // Close sidebar on item click (mobile)
    const sidebarItems = leftSidebar.querySelectorAll('.menu-item a');
    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                leftSidebar.classList.remove('open');
            }
        });
    });

    // Ticker sport tab toggle
    const tickerSportTabs = document.querySelectorAll('.ticker-sport-tab');
    tickerSportTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tickerSportTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Live Bets sport tab toggle
    const lbSportTabs = document.querySelectorAll('.lb-sport-tab');
    lbSportTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            lbSportTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // 2. SWIPER INITIALIZATIONS (Swiper used for Popular/Promo/Slots only)

    // Popular Games Swiper (Apex, League, Counter Strike, etc)
    const popularSwiper = new Swiper('.popular-swiper', {
        slidesPerView: 2,
        spaceBetween: 14,
        loop: false,
        breakpoints: {
            480: { slidesPerView: 3, spaceBetween: 14 },
            768: { slidesPerView: 4, spaceBetween: 14 },
            1024: { slidesPerView: 5, spaceBetween: 16 },
            1400: { slidesPerView: 6, spaceBetween: 16 },
        }
    });

    // Promotions Swiper
    const promoSwiper = new Swiper('.promo-swiper', {
        slidesPerView: 1,
        spaceBetween: 16,
        loop: false,
        autoplay: {
            delay: 5000,
        },
        breakpoints: {
            576: { slidesPerView: 2, spaceBetween: 16 },
            992: { slidesPerView: 3, spaceBetween: 20 },
        }
    });

    // Slots Swiper
    const slotsSwiper = new Swiper('.slots-swiper', {
        slidesPerView: 2,
        spaceBetween: 14,
        loop: false,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },
        breakpoints: {
            480: { slidesPerView: 3, spaceBetween: 14 },
            768: { slidesPerView: 4, spaceBetween: 14 },
            1024: { slidesPerView: 5, spaceBetween: 16 },
            1400: { slidesPerView: 6, spaceBetween: 16 },
        }
    });

    // 3. RADAR CHART (Chart.js) FOR TEAM STATS
    const ctx = document.getElementById('radarChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Win Rate', 'Kills/Min', 'Objective', 'Map Control', 'Teamwork', 'Economy'],
                datasets: [
                    {
                        label: 'Natus Vincere',
                        data: [85, 78, 90, 82, 88, 75],
                        fill: true,
                        backgroundColor: 'rgba(255, 0, 123, 0.25)',
                        borderColor: '#ff007b',
                        pointBackgroundColor: '#ff007b',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#ff007b'
                    },
                    {
                        label: 'G2 Esports',
                        data: [72, 85, 68, 79, 82, 91],
                        fill: true,
                        backgroundColor: 'rgba(0, 217, 246, 0.25)',
                        borderColor: '#00d9f6',
                        pointBackgroundColor: '#00d9f6',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#00d9f6'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // We use our own customized header for legend
                    }
                },
                scales: {
                    r: {
                        grid: {
                            color: 'rgba(59, 20, 102, 0.06)'
                        },
                        angleLines: {
                            color: 'rgba(59, 20, 102, 0.08)'
                        },
                        pointLabels: {
                            font: {
                                family: 'Outfit',
                                size: 10,
                                weight: '600'
                            },
                            color: '#6e5d83'
                        },
                        ticks: {
                            display: false,
                            maxTicksLimit: 3
                        }
                    }
                }
            }
        });
    }

    // 4. HEADER TABS ACTIVE STATE
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // 5. INTERACTIVE BET SLIP SYSTEM
    const betslipEmpty = document.getElementById('betslip-empty');
    const betslipContent = document.getElementById('betslip-content');
    const betslipWager = document.getElementById('betslip-wager');
    const removeWagerBtn = document.getElementById('remove-wager');
    const wagerPickElement = document.getElementById('wager-pick');
    const wagerMatchElement = document.getElementById('wager-match');
    const wagerOddsElement = document.getElementById('wager-odds');

    const stakeInput = document.getElementById('stake-input');
    const summaryEstReturn = document.getElementById('est-return');
    const placeBetBtn = document.getElementById('place-bet-btn');
    const walletBalanceText = document.getElementById('wallet-balance');

    let currentOdds = 1.0;
    let initialBalance = 5096.00;

    // Remove bet from slip
    function clearBetSlip() {
        betslipContent.style.display = 'none';
        betslipEmpty.style.display = 'block';
        currentOdds = 1.0;
    }

    if (removeWagerBtn) {
        removeWagerBtn.addEventListener('click', clearBetSlip);
    }

    // Add bet to slip when clicking odds buttons
    const oddsButtons = document.querySelectorAll('.odds-bet-btn');
    oddsButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const teamPick = btn.getAttribute('data-team') || 'Match Selection';
            const matchup = btn.getAttribute('data-match') || 'Live Event';
            const oddsValue = parseFloat(btn.getAttribute('data-odds')) || 1.85;

            wagerPickElement.textContent = teamPick;
            wagerMatchElement.textContent = matchup;
            wagerOddsElement.textContent = oddsValue.toFixed(2);
            currentOdds = oddsValue;

            // Show betslip, hide empty state
            betslipEmpty.style.display = 'none';
            betslipContent.style.display = 'block';

            // Calculate return
            calculateReturn();

            // Pulse effect to notice betslip activation
            betslipContent.classList.add('active-pulse');
            setTimeout(() => {
                betslipContent.classList.remove('active-pulse');
            }, 500);
        });
    });

    // Stake input listener
    if (stakeInput) {
        stakeInput.addEventListener('input', calculateReturn);
    }

    function calculateReturn() {
        const stake = parseFloat(stakeInput.value) || 0;
        const estReturn = stake * currentOdds;
        summaryEstReturn.textContent = '$' + estReturn.toFixed(2);
    }

    // Place bet handler
    if (placeBetBtn) {
        placeBetBtn.addEventListener('click', () => {
            const stake = parseFloat(stakeInput.value) || 0;
            if (stake <= 0) {
                alert('Please enter a valid stake amount.');
                return;
            }

            if (stake > initialBalance) {
                alert('Insufficient funds in wallet!');
                return;
            }

            // Deduct balance
            initialBalance -= stake;
            walletBalanceText.textContent = '$ ' + initialBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

            alert(`Bet successfully placed!\nStake: $${stake.toFixed(2)}\nEst. Payout: $${(stake * currentOdds).toFixed(2)}`);
            clearBetSlip();
            stakeInput.value = '100'; // Reset default stake
        });
    }

    // Slip vs History Tabs inside widget
    const betslipTabBtns = document.querySelectorAll('.w-tab-btn');
    betslipTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            betslipTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            if (btn.textContent.trim() === 'Bet History') {
                // Mock history display
                betslipWager.innerHTML = `
                    <div style="font-size: 11px; color: var(--text-secondary); text-align: center; padding: 20px 0;">
                        <strong>Settled Wagers</strong><br>
                        Navi vs G2 (Won) - +$185.00<br>
                        T1 vs GenG (Lost) - -$100.00
                    </div>
                `;
            } else {
                // Restore active slip view structure
                betslipWager.innerHTML = `
                    <div class="betslip-active-wager">
                        <button class="wager-remove-btn" id="remove-wager">✕</button>
                        <div class="wager-match" id="wager-match">FaZe vs Vitality</div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
                            <span class="wager-pick" id="wager-pick">FaZe Clan</span>
                            <span class="wager-odds" id="wager-odds">1.95</span>
                        </div>
                    </div>
                `;
                // Re-bind remove btn
                document.getElementById('remove-wager').addEventListener('click', clearBetSlip);
            }
        });
    });

    // 6. LATEST ACTIVITY TICKER SWITCHER & STREAMER
    const winnerTabBtn = document.getElementById('winner-tab');
    const betTabBtn = document.getElementById('bet-tab');
    const tickerList = document.getElementById('activity-ticker-list');
    const valueHeaderLabel = document.getElementById('value-header-label');

    const topWinners = [
        { user: 'AlphaGamer', game: 'Aviator', amount: 450, payout: 2450 },
        { user: 'SkinsBroker', game: 'Gates of Olympus', amount: 120, payout: 1540 },
        { user: 'MidasTouch', game: 'Lucky 6', amount: 800, payout: 9600 },
        { user: 'ChallengerX', game: 'Sweet Bonanza', amount: 50, payout: 750 },
        { user: 'SniperWolf', game: 'Apex Legends', amount: 200, payout: 820 },
    ];

    const latestBets = [
        { user: 'RogueZero', game: 'Plinko', amount: 25, payout: 2.5 },
        { user: 'NinjaBet', game: 'Crash', amount: 150, payout: 300 },
        { user: 'CobraKai', game: 'Mines', amount: 40, payout: 0 },
        { user: 'PentaKill', game: 'Valorant Live', amount: 300, payout: 585 },
        { user: 'LuckyStriker', game: 'Roulette', amount: 100, payout: 0 },
    ];

    function renderTickerData(data, isWinners = true) {
        if (!tickerList) return;
        tickerList.innerHTML = '';
        valueHeaderLabel.textContent = isWinners ? 'Won Amount' : 'Bet Amount';

        data.forEach(item => {
            const row = document.createElement('div');
            row.className = 'activity-row';

            const payoutText = isWinners
                ? `$${item.payout.toLocaleString()}`
                : (item.payout > 0 ? `$${item.payout.toLocaleString()}` : '-');

            row.innerHTML = `
                <div class="activity-user">
                    <span class="user-avatar-dot"></span>
                    <div>
                        <div class="fw-bold">${item.user}</div>
                        <div class="activity-game-name">${item.game}</div>
                    </div>
                </div>
                <div class="activity-amount">$${item.amount}</div>
                <div class="activity-payout" style="color: ${item.payout > 0 ? '#2ecc71' : '#e74c3c'}">${payoutText}</div>
            `;
            tickerList.appendChild(row);
        });
    }

    if (winnerTabBtn && betTabBtn) {
        winnerTabBtn.addEventListener('click', () => {
            winnerTabBtn.classList.add('active');
            betTabBtn.classList.remove('active');
            renderTickerData(topWinners, true);
        });

        betTabBtn.addEventListener('click', () => {
            betTabBtn.classList.add('active');
            winnerTabBtn.classList.remove('active');
            renderTickerData(latestBets, false);
        });

        // Initial load
        renderTickerData(topWinners, true);
    }

    // Dynamic streaming element (Add new random bets periodically)
    const userNames = ['Frost', 'DemonSlayer', 'Ace', 'TenzLover', 'S1mpleGuy', 'Viper', 'Katarina', 'Mortal', 'ShroudFan'];
    const gamesList = ['Aviator', 'Lucky 6', 'Fortnite Live', 'Mines', 'Slots', 'CS2 Live', 'Roulette'];

    setInterval(() => {
        const isWinners = winnerTabBtn.classList.contains('active');
        const listToUpdate = isWinners ? topWinners : latestBets;

        const randomUser = userNames[Math.floor(Math.random() * userNames.length)] + Math.floor(Math.random() * 99);
        const randomGame = gamesList[Math.floor(Math.random() * gamesList.length)];
        const randomAmount = Math.floor(Math.random() * 400) + 10;
        const multiplier = Math.random() > 0.4 ? (Math.random() * 5 + 1) : 0;
        const randomPayout = multiplier > 0 ? Math.floor(randomAmount * multiplier) : 0;

        // Insert at beginning, remove last
        listToUpdate.unshift({
            user: randomUser,
            game: randomGame,
            amount: randomAmount,
            payout: randomPayout
        });
        if (listToUpdate.length > 5) {
            listToUpdate.pop();
        }

        renderTickerData(listToUpdate, isWinners);
    }, 4000);
});

/* ============================================================
   CSS HERO BANNER SLIDER CONTROLLER
   ============================================================ */
(function () {
    let currentSlide = 0;
    const totalSlides = 3;
    let autoTimer = null;

    function updateBanner(index) {
        const track = document.querySelector('.hero-banner-track');
        const dots = document.querySelectorAll('.hb-dot');
        if (!track) return;

        currentSlide = (index + totalSlides) % totalSlides;
        track.className = 'hero-banner-track slide-' + currentSlide;

        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    function startAuto() {
        autoTimer = setInterval(() => updateBanner(currentSlide + 1), 5000);
    }

    function resetAuto() {
        clearInterval(autoTimer);
        startAuto();
    }

    // Expose to global scope for onclick attributes
    window.goBannerSlide = (i) => { updateBanner(i); resetAuto(); };
    window.nextBannerSlide = () => { updateBanner(currentSlide + 1); resetAuto(); };
    window.prevBannerSlide = () => { updateBanner(currentSlide - 1); resetAuto(); };

    // Kick off auto-rotation after DOM is ready
    document.addEventListener('DOMContentLoaded', startAuto);
}());
