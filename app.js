// Pengendali Utama Ekosistem HELIX (#MoreThanConnected)

const STORAGE_KEY = 'helix_ecosystem_v2';
let appState = loadState();
let activePlayer = null; // { dramaId, ep, subLang }

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...structuredClone(DEFAULT_STATE), ...parsed };
    }
  } catch (e) {
    console.warn('Fallback state:', e);
  }
  return structuredClone(DEFAULT_STATE);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    // ignore storage errors
  }
}

function addActivity(text, type = 'id') {
  appState.activityLog.unshift({
    id: Date.now(),
    text,
    time: 'Baru saja',
    type,
  });
  if (appState.activityLog.length > 15) appState.activityLog.pop();
}

function showToast(message, tone = 'blue') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const colors = {
    blue: 'bg-[#1C1E22] border-blue-500/60 text-gray-100',
    emerald: 'bg-[#1C1E22] border-emerald-500/60 text-emerald-300',
    amber: 'bg-[#1C1E22] border-amber-500/60 text-amber-300',
  };
  const toast = document.createElement('div');
  toast.className = `px-3.5 py-2 rounded-[10px] border text-[11px] font-medium shadow-xl transition-all duration-300 ${colors[tone] || colors.blue}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-6px)';
    setTimeout(() => toast.remove(), 250);
  }, 2400);
}

function navigateTo(page) {
  const validPages = ['growth', 'dramahits', 'pasargames', 'rewards', 'cbn-id', 'helix-360', 'densplay', 'care-ai'];
  if (!validPages.includes(page)) page = 'growth';
  appState.currentPage = page;
  if (window.location.hash !== '#' + page) {
    history.replaceState(null, '', '#' + page);
  }
  saveState();
  renderApp();
  const scrollArea = document.getElementById('main-scroll');
  if (scrollArea) scrollArea.scrollTop = 0;
}

const PAGE_META = {
  growth: { title: 'Beranda' },
  dramahits: { title: 'DramaHits' },
  pasargames: { title: 'PasarGames' },
  rewards: { title: 'Tukar Poin' },
  'cbn-id': { title: 'Akun CBN ID' },
  'helix-360': { title: 'Helix 360' },
  densplay: { title: 'DensPlay & Wi-Fi' },
  'care-ai': { title: 'Bantuan AI' },
};

function renderApp() {
  const main = document.getElementById('page-content');
  if (!main) return;

  const page = appState.currentPage;
  let html = '';
  if (page === 'growth') html = renderGrowthPage(appState);
  else if (page === 'dramahits') html = renderDramaHitsPage(appState);
  else if (page === 'pasargames') html = renderPasarGamesPage(appState);
  else if (page === 'rewards') html = renderRewardsPage(appState);
  else if (page === 'cbn-id') html = renderCbnIdPage(appState);
  else if (page === 'helix-360') html = renderHelix360Page(appState);
  else if (page === 'densplay') html = renderDensPlayPage(appState);
  else if (page === 'care-ai') html = renderCareAiPage(appState);

  main.innerHTML = html;

  const meta = PAGE_META[page] || PAGE_META.growth;
  const pageTitleEl = document.getElementById('header-page-title');
  const walletCoinsEl = document.getElementById('header-coins');
  const walletPtsEl = document.getElementById('header-points');

  if (pageTitleEl) pageTitleEl.textContent = meta.title;
  if (walletCoinsEl) walletCoinsEl.textContent = appState.wallet.dramaCoins;
  if (walletPtsEl) walletPtsEl.textContent = appState.wallet.cbnPoints.toLocaleString('id-ID');

  // Bottom Nav active state
  document.querySelectorAll('[data-nav-tab]').forEach(btn => {
    const target = btn.getAttribute('data-nav-tab');
    const isActive = target === page;
    btn.classList.toggle('text-blue-400', isActive);
    btn.classList.toggle('text-gray-400', !isActive);
    btn.classList.toggle('bg-[#23262B]', isActive);
  });

  // Top Segmented Switcher
  document.querySelectorAll('[data-mode-pill]').forEach(btn => {
    const target = btn.getAttribute('data-mode-pill');
    const isActive = target === page || (target === 'user' && ['growth', 'dramahits', 'pasargames', 'rewards', 'cbn-id'].includes(page));
    btn.classList.toggle('bg-blue-600', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('shadow-sm', isActive);
    btn.classList.toggle('text-gray-400', !isActive);
    btn.classList.toggle('hover:text-gray-200', !isActive);
  });

  // Bind live inputs
  const playerInput = document.getElementById('input-player-id');
  if (playerInput) {
    playerInput.addEventListener('input', (e) => {
      appState.playerIdInput = e.target.value;
      saveState();
    });
  }
  const serverInput = document.getElementById('input-server-id');
  if (serverInput) {
    serverInput.addEventListener('input', (e) => {
      appState.serverIdInput = e.target.value;
      saveState();
    });
  }
  const couponInput = document.getElementById('input-coupon');
  if (couponInput) {
    couponInput.addEventListener('input', (e) => {
      appState.couponInput = e.target.value;
      saveState();
    });
  }
}

function openDramaPlayer(dramaId, ep = 1) {
  const drama = DRAMAS.find(d => d.id === dramaId);
  if (!drama) return;
  activePlayer = { dramaId, ep, subLang: 'ID' };
  renderPlayerModal();
}

function renderPlayerModal() {
  const modal = document.getElementById('modal-overlay');
  if (!modal || !activePlayer) return;
  const drama = DRAMAS.find(d => d.id === activePlayer.dramaId);
  if (!drama) return;

  const isLocked = activePlayer.ep > drama.freeUntil;
  const showReviewPrompt = !appState.wallet.reviewSubmitted && appState.wallet.episodesWatchedSession >= 3;

  modal.classList.remove('hidden');
  modal.innerHTML = `
    <div class="w-full max-w-[360px] bg-[#121316] border border-[#2E3239] rounded-[10px] overflow-hidden shadow-2xl flex flex-col">
      <div class="relative h-[400px] bg-[#1C1E22] flex flex-col justify-between p-4">
        ${drama.image
          ? `<img src="${drama.image}" alt="${drama.title}" class="absolute inset-0 w-full h-full object-cover opacity-50">`
          : `<div class="absolute inset-0 bg-gradient-to-br ${drama.gradient} opacity-80"></div>`
        }
        <div class="absolute inset-0 bg-gradient-to-t from-[#121316] via-[#121316]/35 to-[#121316]/75"></div>

        <!-- Top Controls -->
        <div class="relative z-10 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <span class="text-[9.5px] font-medium px-2 py-0.5 rounded-[10px] bg-[#1C1E22]/90 border border-[#2E3239] text-gray-200">${drama.origin} • ${drama.rating}</span>
            <h3 class="font-display font-bold text-sm text-white mt-1 truncate">${drama.title}</h3>
          </div>
          <button data-action="close-modal" class="w-8 h-8 rounded-[10px] bg-[#1C1E22]/90 border border-[#2E3239] flex items-center justify-center text-gray-200 shrink-0">
            <span class="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        <!-- Center Video / Paywall / Review Prompt -->
        <div class="relative z-10 flex flex-col items-center text-center px-2">
          ${isLocked
            ? `<div class="bg-[#1C1E22]/95 border border-[#2E3239] rounded-[10px] p-4 w-full space-y-2.5">
                <span class="material-symbols-outlined text-amber-400 text-3xl">lock</span>
                <div class="font-display font-bold text-sm text-white">Episode ${activePlayer.ep} • Berbayar</div>
                <div class="text-[11px] text-gray-300">Buka dengan <span class="text-amber-300 font-bold">${drama.coinCost} Koin</span> (Saldo Anda: ${appState.wallet.dramaCoins} Koin)</div>
                <button data-action="unlock-episode" class="w-full py-2.5 rounded-[10px] bg-blue-600 hover:bg-blue-500 text-white font-display font-bold text-xs">
                  Buka Episode (${drama.coinCost} Koin)
                </button>
              </div>`
            : `<div class="w-12 h-12 rounded-[10px] bg-blue-600/80 border border-blue-400/50 flex items-center justify-center mb-2">
                <span class="material-symbols-outlined text-white text-3xl">play_arrow</span>
              </div>
              <div class="text-xs font-bold text-white">Memutar Episode ${activePlayer.ep} dari ${drama.episodes}</div>
              <div class="text-[10.5px] text-gray-200 mt-1 max-w-[260px]">${drama.cliffhanger}</div>`
          }
        </div>

        <!-- Bottom Player Bar -->
        <div class="relative z-10 space-y-2">
          <div class="flex items-center justify-between text-[10px] text-gray-300">
            <span>Ep. ${activePlayer.ep} • ${drama.duration}</span>
            <button data-action="toggle-sub" class="px-2 py-0.5 rounded-[10px] bg-[#1C1E22] border border-[#2E3239] text-gray-200">
              Teks: ${activePlayer.subLang}
            </button>
          </div>
          <div class="h-1.5 bg-[#24272C] rounded-[10px] overflow-hidden">
            <div class="h-full bg-blue-500 rounded-[10px] ${isLocked ? 'w-0' : 'animate-episode-progress'}"></div>
          </div>
        </div>
      </div>

      ${showReviewPrompt ? `
        <div class="px-3.5 py-2.5 bg-[#1C1E22] border-t border-[#2E3239] flex items-center justify-between gap-2">
          <div class="text-[10.5px] text-gray-200">Suka ceritanya? Beri nilai aplikasi kami</div>
          <button data-action="submit-app-review" class="px-2.5 py-1 rounded-[10px] bg-amber-500 text-gray-950 font-bold text-[10px] shrink-0">
            Beri 5 ★ (+10 Koin)
          </button>
        </div>
      ` : ''}

      <div class="p-3 bg-[#16181C] flex items-center justify-between gap-2 border-t border-[#2E3239]">
        <button data-action="prev-episode" class="px-3 py-2 rounded-[10px] bg-[#24272C] border border-[#2E3239] text-xs font-semibold text-gray-300">
          ← Ep. ${Math.max(1, activePlayer.ep - 1)}
        </button>
        <button data-action="next-episode" class="flex-1 py-2 rounded-[10px] bg-blue-600 hover:bg-blue-500 text-white font-display font-semibold text-xs">
          Lanjut Ep. ${activePlayer.ep + 1} →
        </button>
      </div>
    </div>
  `;
}

function openCheckoutReceipt(order) {
  const modal = document.getElementById('modal-overlay');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.innerHTML = `
    <div class="w-full max-w-[350px] bg-[#1C1E22] border border-[#2E3239] rounded-[10px] p-4 shadow-2xl space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          Masuk dalam 4.2 Detik
        </span>
        <button data-action="close-modal" class="text-gray-400 hover:text-white">
          <span class="material-symbols-outlined text-lg">close</span>
        </button>
      </div>

      <div class="text-center space-y-1">
        <div class="w-11 h-11 rounded-[10px] bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
          <span class="material-symbols-outlined text-emerald-400 text-2xl">check_circle</span>
        </div>
        <h3 class="font-display font-bold text-base text-gray-100">Top-Up Berhasil!</h3>
        <p class="text-[11px] text-gray-400">Dilindungi Garansi 100% Uang Kembali</p>
      </div>

      <div class="bg-[#24272C] border border-[#2E3239] rounded-[10px] p-3 space-y-1.5 text-[11px]">
        <div class="flex justify-between"><span class="text-gray-400">Game</span><span class="text-gray-100 font-semibold">${order.gameName}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">Item</span><span class="text-blue-400 font-semibold">${order.nominalLabel}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">ID Pemain</span><span class="font-mono-tech text-gray-100">${order.playerId}</span></div>
        <div class="flex justify-between"><span class="text-gray-400">Bayar via</span><span class="text-gray-100">${order.payment}</span></div>
        ${order.security ? `<div class="flex justify-between"><span class="text-gray-400">Tambahan</span><span class="text-emerald-400">Proteksi Keluarga</span></div>` : ''}
        ${order.couponDiscount > 0 ? `<div class="flex justify-between"><span class="text-gray-400">Diskon Kupon</span><span class="text-emerald-400">-${formatRp(order.couponDiscount)}</span></div>` : ''}
        <div class="flex justify-between border-t border-[#2E3239] pt-1.5 font-bold">
          <span class="text-gray-300">Total Bayar</span>
          <span class="font-mono-tech text-white">${formatRp(order.total)}</span>
        </div>
      </div>

      ${order.savedToCbn ? `
        <div class="bg-[#24272C] border border-blue-500/30 rounded-[10px] p-2.5 text-center text-[11px] text-gray-200">
          Bonus CBN ID Masuk: <span class="font-bold text-amber-300">+${order.bonusCoins} Koin</span> &amp; <span class="font-bold text-blue-400">+50 Poin</span>
        </div>
      ` : ''}

      <button data-action="close-modal" class="w-full py-2.5 rounded-[10px] bg-blue-600 hover:bg-blue-500 text-white font-display font-semibold text-xs">
        Tutup
      </button>
    </div>
  `;
}

// Event Delegation
document.addEventListener('click', (e) => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    navigateTo(navBtn.getAttribute('data-nav'));
    return;
  }

  const tabBtn = e.target.closest('[data-nav-tab]');
  if (tabBtn) {
    navigateTo(tabBtn.getAttribute('data-nav-tab'));
    return;
  }

  const dramaFilterBtn = e.target.closest('[data-drama-filter]');
  if (dramaFilterBtn) {
    appState.dramaFilter = dramaFilterBtn.getAttribute('data-drama-filter');
    saveState();
    renderApp();
    return;
  }

  const playCard = e.target.closest('[data-play-drama]');
  if (playCard) {
    openDramaPlayer(playCard.getAttribute('data-play-drama'), 1);
    return;
  }

  const gameBtn = e.target.closest('[data-select-game]');
  if (gameBtn) {
    appState.selectedGameId = gameBtn.getAttribute('data-select-game');
    appState.selectedNominalIdx = 0;
    saveState();
    renderApp();
    return;
  }

  const nomBtn = e.target.closest('[data-select-nominal]');
  if (nomBtn) {
    appState.selectedNominalIdx = parseInt(nomBtn.getAttribute('data-select-nominal'), 10);
    saveState();
    renderApp();
    return;
  }

  const secPlanBtn = e.target.closest('[data-select-secplan]');
  if (secPlanBtn) {
    appState.securityPlan = secPlanBtn.getAttribute('data-select-secplan');
    saveState();
    renderApp();
    return;
  }

  const payBtn = e.target.closest('[data-select-payment]');
  if (payBtn) {
    appState.selectedPayment = payBtn.getAttribute('data-select-payment');
    saveState();
    renderApp();
    return;
  }

  const useCouponBtn = e.target.closest('[data-use-coupon]');
  if (useCouponBtn) {
    const code = useCouponBtn.getAttribute('data-use-coupon');
    if (COUPONS[code]) {
      appState.couponInput = code;
      appState.appliedCoupon = COUPONS[code];
      addActivity(`DensPlay • Klaim kode promo ${code}`, 'game');
      saveState();
      navigateTo('pasargames');
      showToast(`Kode ${code} otomatis dipasang di PasarGames!`, 'emerald');
    }
    return;
  }

  const redeemBtn = e.target.closest('[data-redeem-reward]');
  if (redeemBtn) {
    const rw = REWARDS_CATALOG.find(r => r.id === redeemBtn.getAttribute('data-redeem-reward'));
    if (!rw || appState.wallet.cbnPoints < rw.cost) return;
    appState.wallet.cbnPoints -= rw.cost;
    if (rw.type === 'coins') {
      appState.wallet.dramaCoins += rw.amount;
      addActivity(`Tukar Poin • Dapat +${rw.amount} Koin DramaHits`, 'drama');
      showToast(`Berhasil! +${rw.amount} Koin DramaHits ditambahkan`, 'emerald');
    } else {
      const code = `${rw.codePrefix}-${Math.floor(100 + Math.random() * 900)}`;
      appState.vouchers.unshift({
        id: 'VCH-' + Date.now(),
        title: rw.title,
        source: 'Tukar Poin CBN',
        expiry: '31 Jan 2027',
        code,
      });
      addActivity(`Tukar Poin • Dapat ${rw.title}`, 'id');
      showToast(`Voucher ${code} siap digunakan!`, 'emerald');
    }
    saveState();
    renderApp();
    return;
  }

  const copyCodeBtn = e.target.closest('[data-copy-code]');
  if (copyCodeBtn) {
    const code = copyCodeBtn.getAttribute('data-copy-code');
    navigator.clipboard?.writeText(code).catch(() => {});
    showToast(`Kode ${code} disalin`, 'blue');
    return;
  }

  const carePromptBtn = e.target.closest('[data-care-prompt]');
  if (carePromptBtn) {
    const prompt = carePromptBtn.getAttribute('data-care-prompt');
    appState.careMessages.push({ sender: 'user', text: prompt, time: 'Baru saja' });
    appState.careMessages.push({
      sender: 'ai',
      text: 'Pemeriksaan selesai dalam 8 detik: Sesi akun dan saldo Anda sudah disinkronkan ulang secara otomatis.',
      time: 'Baru saja',
      diagnostics: [
        { label: 'Koneksi CBN Fiber', value: '11 ms • Lancar', color: 'text-emerald-400' },
        { label: 'Sinkronisasi Sesi & Saldo', value: 'Berhasil', color: 'text-blue-400' },
      ],
    });
    appState.helixMetrics.autoSolveRate = Math.min(99, appState.helixMetrics.autoSolveRate + 1);
    addActivity(`Bantuan AI • Periksa "${prompt}"`, 'id');
    saveState();
    renderApp();
    return;
  }

  const toggleBoolBtn = e.target.closest('[data-toggle-bool]');
  if (toggleBoolBtn) {
    const key = toggleBoolBtn.getAttribute('data-toggle-bool');
    if (key === 'biometrics') appState.user.biometricsEnabled = !appState.user.biometricsEnabled;
    if (key === 'parental') appState.user.parentalControl = !appState.user.parentalControl;
    saveState();
    renderApp();
    showToast('Pengaturan keamanan diperbarui', 'blue');
    return;
  }

  const actionBtn = e.target.closest('[data-action]');
  if (!actionBtn) return;
  const action = actionBtn.getAttribute('data-action');

  if (action === 'claim-fiber-coins') {
    if (!appState.wallet.fiberClaimedThisMonth) {
      appState.wallet.fiberClaimedThisMonth = true;
      appState.wallet.dramaCoins += 300;
      addActivity('DramaHits • Klaim +300 Koin CBN Fiber', 'drama');
      saveState();
      renderApp();
      showToast('+300 Koin CBN Fiber berhasil masuk!', 'emerald');
    }
  } else if (action === 'activate-magic-link') {
    appState.user.magicLinkActivated = true;
    addActivity('CBN ID • Aktivasi 1-Ketuk CBN Fiber selesai', 'id');
    saveState();
    renderApp();
    showToast('Akun CBN Fiber terhubung tanpa perlu password!', 'emerald');
  } else if (action === 'apply-coupon') {
    const code = (appState.couponInput || '').trim().toUpperCase();
    if (COUPONS[code]) {
      appState.appliedCoupon = COUPONS[code];
      saveState();
      renderApp();
      showToast(`Kupon ${code} berhasil dipasang!`, 'emerald');
    } else {
      showToast('Kode kupon tidak ditemukan (coba DENSPLAY10)', 'amber');
    }
  } else if (action === 'copy-referral') {
    navigator.clipboard?.writeText(appState.user.referralCode).catch(() => {});
    showToast(`Kode ${appState.user.referralCode} disalin!`, 'blue');
  } else if (action === 'save-consent') {
    addActivity('CBN ID • Pengaturan privasi UU PDP disimpan', 'id');
    saveState();
    renderApp();
    showToast('Pengaturan akun & privasi tersimpan!', 'emerald');
  } else if (action === 'trigger-retention') {
    appState.helixMetrics.autoRetentionSent = true;
    addActivity('Helix 360 • Promo retensi dikirim ke 128 akun', 'id');
    saveState();
    renderApp();
    showToast('Promo retensi terkirim ke 128 akun!', 'emerald');
  } else if (action === 'checkout-game') {
    if (appState.playerIdInput.trim().length < 5) {
      showToast('Masukkan ID Pemain minimal 5 angka', 'amber');
      return;
    }
    const game = GAMES.find(g => g.id === appState.selectedGameId) || GAMES[0];
    const nominal = game.nominals[appState.selectedNominalIdx] || game.nominals[0];
    const secPlan = SECURITY_PLANS[appState.securityPlan] || SECURITY_PLANS['1bln'];
    const securityCost = appState.includeSecurityAddon ? secPlan.price : 0;
    const couponDiscount = appState.appliedCoupon ? appState.appliedCoupon.discount : 0;
    const total = Math.max(1000, nominal.price + securityCost - couponDiscount);
    const bonusCoins = appState.saveToCbnId ? Math.max(5, Math.round((total / 1000) * 0.5)) : 0;

    if (appState.saveToCbnId) {
      appState.wallet.dramaCoins += bonusCoins;
      appState.wallet.cbnPoints += 50;
    }
    appState.wallet.dailyTopupUsed += total;
    appState.helixMetrics.pasarBuyers += 1;
    const fullPlayerId = game.needsServer && appState.serverIdInput ? `${appState.playerIdInput} (${appState.serverIdInput})` : appState.playerIdInput;
    addActivity(`PasarGames • ${appState.selectedPayment} ${game.shortName} ${nominal.label}`, 'game');
    saveState();
    renderApp();
    openCheckoutReceipt({
      gameName: game.name,
      nominalLabel: nominal.label,
      playerId: fullPlayerId,
      payment: appState.selectedPayment,
      security: appState.includeSecurityAddon,
      couponDiscount,
      total,
      savedToCbn: appState.saveToCbnId,
      bonusCoins,
    });
  } else if (action === 'reset-sso-token') {
    addActivity('Bantuan AI • Sesi DramaHits diperbaiki', 'id');
    saveState();
    renderApp();
    showToast('Sesi DramaHits diperbaiki! Silakan putar ulang.', 'emerald');
  } else if (action === 'escalate-cs') {
    showToast('Laporan diteruskan ke Tim CS CBN', 'blue');
  } else if (action === 'close-modal') {
    document.getElementById('modal-overlay')?.classList.add('hidden');
    activePlayer = null;
  } else if (action === 'toggle-sub' && activePlayer) {
    activePlayer.subLang = activePlayer.subLang === 'ID' ? 'EN' : 'ID';
    renderPlayerModal();
  } else if (action === 'prev-episode' && activePlayer) {
    activePlayer.ep = Math.max(1, activePlayer.ep - 1);
    renderPlayerModal();
  } else if (action === 'next-episode' && activePlayer) {
    activePlayer.ep += 1;
    appState.wallet.episodesWatchedSession += 1;
    if (appState.wallet.episodesWatchedSession % 3 === 0) {
      appState.wallet.dramaCoins += 15;
      showToast('Hadiah Nonton: +15 Koin DramaHits!', 'emerald');
    }
    const drama = DRAMAS.find(d => d.id === activePlayer.dramaId);
    addActivity(`DramaHits • Nonton Ep. ${activePlayer.ep} "${drama?.title || ''}"`, 'drama');
    saveState();
    renderApp();
    renderPlayerModal();
  } else if (action === 'submit-app-review') {
    appState.wallet.reviewSubmitted = true;
    appState.wallet.dramaCoins += 10;
    addActivity('DramaHits • Terima kasih atas ulasan 5★ (+10 Koin)', 'drama');
    saveState();
    renderApp();
    renderPlayerModal();
    showToast('Terima kasih! +10 Koin ditambahkan ke akun Anda', 'emerald');
  } else if (action === 'unlock-episode' && activePlayer) {
    const drama = DRAMAS.find(d => d.id === activePlayer.dramaId);
    if (!drama) return;
    if (appState.wallet.dramaCoins < drama.coinCost) {
      showToast('Koin kurang! Klaim di DramaHits atau Tukar Poin.', 'amber');
      return;
    }
    appState.wallet.dramaCoins -= drama.coinCost;
    drama.freeUntil = Math.max(drama.freeUntil, activePlayer.ep);
    addActivity(`DramaHits • Buka Ep. ${activePlayer.ep} (${drama.coinCost} Koin)`, 'drama');
    saveState();
    renderApp();
    renderPlayerModal();
    showToast(`Episode ${activePlayer.ep} berhasil dibuka!`, 'emerald');
  } else if (action === 'reset-demo') {
    localStorage.removeItem(STORAGE_KEY);
    appState = structuredClone(DEFAULT_STATE);
    navigateTo('growth');
    showToast('Demo dikembalikan ke awal', 'blue');
  }
});

// Checkbox / Toggle change events
document.addEventListener('change', (e) => {
  const consentKey = e.target.getAttribute('data-consent-key');
  if (consentKey) {
    appState.consents[consentKey] = e.target.checked;
    saveState();
    renderApp();
    return;
  }

  const toggleType = e.target.getAttribute('data-toggle');
  if (toggleType === 'security-addon') {
    appState.includeSecurityAddon = e.target.checked;
    saveState();
    renderApp();
  } else if (toggleType === 'save-cbn-id') {
    appState.saveToCbnId = e.target.checked;
    saveState();
    renderApp();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const hashPage = window.location.hash.replace('#', '');
  if (hashPage && PAGE_META[hashPage]) {
    appState.currentPage = hashPage;
  }
  renderApp();
});
