// Halaman Terfragmentasi - Modern Basic Dark Mode & Uniform 10px Radius

function formatRp(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

function renderGrowthPage(state) {
  const { user, wallet } = state;
  return `
    <div class="space-y-3.5 page-enter pb-3">
      <!-- Kartu Profil & Saldo -->
      <div class="bg-gradient-to-br from-blue-600/20 via-[#1A1C20] to-cyan-500/15 border border-cyan-500/30 rounded-[10px] p-3.5">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-10 h-10 rounded-[10px] bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center font-display font-bold text-xs text-white shrink-0 shadow-md shadow-blue-600/25">
              ${user.initials}
            </div>
            <div class="min-w-0">
              <div class="text-[13px] font-bold text-white truncate">${user.name}</div>
              <div class="text-[11px] text-cyan-300 truncate">${user.cbnId} • ${user.fiberPlan}</div>
            </div>
          </div>
          <button data-nav="helix-360" class="text-[10.5px] font-semibold px-2.5 py-1.5 rounded-[10px] bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 hover:bg-cyan-500/25 shrink-0 transition active:scale-95">
            Analitik
          </button>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div class="bg-[#121316]/80 border border-white/[0.08] rounded-[10px] p-2.5">
            <div class="text-[10px] text-gray-400">Poin CBN Anda</div>
            <div class="font-display text-[15px] font-bold text-white tabular-nums mt-0.5">${wallet.cbnPoints.toLocaleString('id-ID')} <span class="text-[11px] font-semibold text-cyan-400">Poin</span></div>
          </div>
          <div class="bg-[#121316]/80 border border-white/[0.08] rounded-[10px] p-2.5">
            <div class="text-[10px] text-gray-400">Koin DramaHits</div>
            <div class="font-display text-[15px] font-bold text-amber-300 tabular-nums mt-0.5">${wallet.dramaCoins.toLocaleString('id-ID')} <span class="text-[11px] font-semibold text-amber-400">Koin</span></div>
          </div>
        </div>
      </div>

      <!-- Menu Cepat Layanan -->
      <div class="grid grid-cols-4 gap-2">
        <button data-nav="dramahits" class="modern-card hover:border-rose-500/60 p-2.5 flex flex-col items-center gap-1.5 transition active:scale-95">
          <div class="w-8 h-8 rounded-[10px] bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center shadow-sm shadow-rose-500/25">
            <span class="material-symbols-outlined text-white text-[18px]">play_circle</span>
          </div>
          <span class="text-[10px] font-semibold text-gray-200">DramaHits</span>
        </button>
        <button data-nav="pasargames" class="modern-card hover:border-violet-500/60 p-2.5 flex flex-col items-center gap-1.5 transition active:scale-95">
          <div class="w-8 h-8 rounded-[10px] bg-gradient-to-br from-violet-600 to-indigo-500 flex items-center justify-center shadow-sm shadow-violet-500/25">
            <span class="material-symbols-outlined text-white text-[18px]">stadia_controller</span>
          </div>
          <span class="text-[10px] font-semibold text-gray-200">PasarGames</span>
        </button>
        <button data-nav="densplay" class="modern-card hover:border-emerald-500/60 p-2.5 flex flex-col items-center gap-1.5 transition active:scale-95">
          <div class="w-8 h-8 rounded-[10px] bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-sm shadow-emerald-500/25">
            <span class="material-symbols-outlined text-white text-[18px]">live_tv</span>
          </div>
          <span class="text-[10px] font-semibold text-gray-200">DensPlay</span>
        </button>
        <button data-nav="care-ai" class="modern-card hover:border-cyan-500/60 p-2.5 flex flex-col items-center gap-1.5 transition active:scale-95">
          <div class="w-8 h-8 rounded-[10px] bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-sm shadow-cyan-500/25">
            <span class="material-symbols-outlined text-white text-[18px]">support_agent</span>
          </div>
          <span class="text-[10px] font-semibold text-gray-200">Bantuan</span>
        </button>
      </div>

      <!-- Promo Unggulan -->
      <div class="bg-gradient-to-br from-violet-600/20 via-[#1A1C20] to-cyan-500/15 border border-violet-500/35 rounded-[10px] p-3.5">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[10px] font-bold text-white bg-gradient-to-r from-violet-600 to-fuchsia-500 px-2 py-0.5 rounded-[10px]">Penawaran Spesial</span>
          <span class="text-[10px] text-cyan-300 font-medium">Pelanggan CBN</span>
        </div>
        <div class="font-display font-bold text-sm text-white leading-snug mb-1">
          Top-Up Game di PasarGames, Gratis Koin DramaHits
        </div>
        <p class="text-[11px] text-gray-300 mb-3 leading-relaxed">
          Nikmati potongan harga hingga 10% dan bonus 5% Koin DramaHits setiap isi ulang lewat akun CBN ID.
        </p>
        <button data-nav="pasargames" class="w-full py-2.5 rounded-[10px] bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white font-display font-semibold text-xs transition active:scale-[0.98] shadow-md shadow-blue-600/25">
          Lihat Promo Top-Up
        </button>
      </div>

      <!-- Ajak Teman -->
      <div class="modern-card p-3.5 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-semibold text-emerald-400">Ajak Teman &amp; Keluarga</span>
          <span class="text-[10px] text-gray-400">Hadiah Keduanya</span>
        </div>
        <div class="text-xs font-medium text-gray-200 leading-snug">
          Bagikan kode Anda untuk dapat kuota tambahan dan Koin DramaHits gratis.
        </div>
        <div class="flex items-center gap-2">
          <span class="font-mono-tech text-xs font-semibold text-gray-100 bg-[#121316] border border-white/[0.08] px-3 py-2 rounded-[10px] flex-1">${user.referralCode}</span>
          <button data-action="copy-referral" class="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-2 rounded-[10px] transition active:scale-95">
            Salin Kode
          </button>
        </div>
      </div>

      <!-- Catatan Poin -->
      <div class="modern-card p-3.5 space-y-2">
        <div class="flex items-center justify-between mb-0.5">
          <span class="text-xs font-bold text-white">Riwayat Poin Terbaru</span>
          <button data-nav="rewards" class="text-[11px] font-medium text-blue-400 hover:text-blue-300">Tukar →</button>
        </div>
        <div class="flex justify-between text-[11px] bg-[#121316]/60 border border-white/[0.05] rounded-[10px] px-3 py-2">
          <span class="text-gray-200">Bayar Tagihan CBN Fiber</span>
          <span class="font-mono-tech text-emerald-400 font-semibold">+500 Poin</span>
        </div>
        <div class="flex justify-between text-[11px] bg-[#121316]/60 border border-white/[0.05] rounded-[10px] px-3 py-2">
          <span class="text-gray-200">Nonton Rutin DramaHits</span>
          <span class="font-mono-tech text-amber-300 font-semibold">+650 Koin</span>
        </div>
        <div class="flex justify-between text-[11px] bg-[#121316]/60 border border-white/[0.05] rounded-[10px] px-3 py-2">
          <span class="text-gray-200">Top-Up Game PasarGames</span>
          <span class="font-mono-tech text-blue-400 font-semibold">+300 Poin</span>
        </div>
      </div>
    </div>
  `;
}

function renderDramaHitsPage(state) {
  const { wallet, dramaFilter, autoplayEnabled } = state;
  const filters = ['Semua', 'Original Lokal', 'Drama Asia', 'DensPlay Original'];
  const list = dramaFilter === 'Semua' ? DRAMAS : DRAMAS.filter(d => d.origin === dramaFilter);

  return `
    <div class="space-y-3.5 page-enter pb-3">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <div class="font-display font-bold text-base text-white flex items-center gap-2">
            DramaHits
            <span class="text-[10px] font-medium px-2 py-0.5 rounded-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Usia 13+</span>
          </div>
          <div class="text-[11px] text-gray-400">Episode 1–3 gratis tanpa perlu login</div>
        </div>
        <div class="flex items-center gap-1.5 modern-card px-2.5 py-1.5">
          <span class="material-symbols-outlined text-amber-400 text-sm">monetization_on</span>
          <span class="font-mono-tech font-bold text-xs text-amber-300 tabular-nums">${wallet.dramaCoins} Koin</span>
        </div>
      </div>

      <!-- Klaim 1-Ketuk Pelanggan CBN Fiber -->
      <div class="bg-gradient-to-br from-rose-500/20 via-[#1A1C20] to-amber-500/15 border border-rose-500/35 rounded-[10px] p-3.5">
        <div class="flex items-center justify-between mb-1">
          <span class="text-[10px] font-bold text-rose-300">Bonus Pelanggan CBN Fiber</span>
          <span class="text-[10px] text-amber-300">Maks 2 Perangkat</span>
        </div>
        <div class="text-xs font-bold text-white leading-snug mb-2.5">
          Klaim 300 Koin Gratis per bulan langsung dengan akun CBN (tanpa cari email).
        </div>
        ${wallet.fiberClaimedThisMonth
          ? `<div class="w-full py-2 rounded-[10px] bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold text-xs text-center flex items-center justify-center gap-1.5">
              <span class="material-symbols-outlined text-sm">check_circle</span>
              <span>300 Koin Bulan Ini Sudah Masuk</span>
            </div>`
          : `<button data-action="claim-fiber-coins" class="w-full py-2.5 rounded-[10px] bg-gradient-to-r from-rose-500 to-amber-500 hover:opacity-95 text-white font-display font-bold text-xs transition active:scale-[0.98] shadow-md shadow-rose-500/25">
              Klaim 300 Koin Sekarang
            </button>`
        }
      </div>

      <!-- Filter Kategori -->
      <div class="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        ${filters.map(f => `
          <button data-drama-filter="${f}" class="shrink-0 text-[11px] font-medium px-3 py-1.5 rounded-[10px] border transition ${
            dramaFilter === f
              ? 'bg-blue-600 border-blue-500 text-white'
              : 'bg-[#1A1C20] border-white/[0.08] text-gray-400 hover:text-gray-200'
          }">${f}</button>
        `).join('')}
      </div>

      <!-- Daftar Drama -->
      <div class="grid grid-cols-2 gap-2.5">
        ${list.map(d => `
          <div data-play-drama="${d.id}" class="cursor-pointer group relative rounded-[10px] overflow-hidden border border-white/[0.08] hover:border-blue-500/60 h-48 bg-[#1A1C20] transition active:scale-[0.98]">
            ${d.image
              ? `<img src="${d.image}" alt="${d.title}" class="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-300">`
              : `<div class="w-full h-full bg-gradient-to-br ${d.gradient} flex items-center justify-center">
                  <span class="material-symbols-outlined text-white/20 text-5xl">movie</span>
                </div>`
            }
            <div class="absolute inset-0 bg-gradient-to-t from-[#121316] via-[#121316]/45 to-transparent"></div>
            <div class="absolute top-2 left-2 right-2 flex items-center justify-between gap-1">
              <span class="${d.badgeClass} font-semibold text-[9px] px-1.5 py-0.5 rounded-[10px] truncate backdrop-blur-sm">${d.badge}</span>
              <span class="bg-[#121316]/85 text-gray-200 text-[9px] px-1.5 py-0.5 rounded-[10px] border border-white/10">${d.rating}</span>
            </div>
            <div class="absolute bottom-2.5 left-2.5 right-2.5">
              <div class="text-[9.5px] text-gray-300">${d.episodes} Ep • ${d.totalCoinsFull} Koin</div>
              <div class="text-xs font-bold text-white leading-tight mt-0.5">${d.title}</div>
              <div class="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-white bg-blue-600/95 px-2.5 py-1 rounded-[10px]">
                <span class="material-symbols-outlined text-[12px]">play_arrow</span>
                <span>Tonton</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Hadiah Nonton -->
      <div class="modern-card px-3 py-2.5 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-8 h-8 rounded-[10px] bg-amber-500/15 flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-amber-400 text-base">redeem</span>
          </div>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-white">Hadiah Nonton Harian</div>
            <div class="text-[10px] text-gray-400 truncate">+15 Koin tiap 3 episode • Autoplay ${autoplayEnabled ? 'Aktif' : 'Mati'}</div>
          </div>
        </div>
        <span class="text-[10px] font-semibold text-blue-300 bg-blue-500/15 px-2.5 py-1 rounded-[10px] border border-blue-500/25 shrink-0">${wallet.watchStreakDays} Hari</span>
      </div>
    </div>
  `;
}

function renderPasarGamesPage(state) {
  const game = GAMES.find(g => g.id === state.selectedGameId) || GAMES[0];
  const nominal = game.nominals[state.selectedNominalIdx] || game.nominals[0];
  const secPlan = SECURITY_PLANS[state.securityPlan] || SECURITY_PLANS['1bln'];
  const securityCost = state.includeSecurityAddon ? secPlan.price : 0;
  const couponDiscount = state.appliedCoupon ? state.appliedCoupon.discount : 0;
  const totalAmount = Math.max(1000, nominal.price + securityCost - couponDiscount);
  const isPlayerValid = state.playerIdInput.trim().length >= 5;
  const bonusCoins = state.saveToCbnId ? Math.max(5, Math.round((totalAmount / 1000) * 0.5)) : 0;

  return `
    <div class="space-y-3.5 page-enter pb-3">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-[10px] bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center">
            <span class="material-symbols-outlined text-indigo-400 text-lg">stadia_controller</span>
          </div>
          <div>
            <div class="font-display font-bold text-sm text-white">PasarGames</div>
            <div class="text-[10px] text-emerald-400">Garansi 100% Uang Kembali • Kirim &lt;10 Detik</div>
          </div>
        </div>
        <span class="text-[10px] font-medium text-gray-300 modern-card px-2 py-1">${game.igrs}</span>
      </div>

      <!-- Banner Promo Khusus Game -->
      <div class="bg-gradient-to-r from-violet-600/25 via-[#1A1C20] to-fuchsia-600/15 border border-violet-500/35 rounded-[10px] p-3 flex items-center justify-between gap-2">
        <div>
          <span class="text-[9px] font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-gray-950 px-2 py-0.5 rounded-[10px]">HARGA PALING MURAH</span>
          <div class="font-display font-bold text-xs text-white mt-1.5">Promo Turnamen CBN &amp; MPL Pass</div>
          <div class="text-[10.5px] text-violet-200">Diskon hingga 10% + Bonus Koin DramaHits</div>
        </div>
        <span class="material-symbols-outlined text-amber-400 text-2xl shrink-0">emoji_events</span>
      </div>

      <!-- Pilih Game -->
      <div class="grid grid-cols-2 gap-2">
        ${GAMES.map(g => {
          const active = g.id === game.id;
          return `
            <button data-select-game="${g.id}" class="flex items-center gap-2.5 rounded-[10px] p-2 text-left border transition active:scale-[0.98] ${
              active
                ? 'bg-[#23262B] border-blue-500'
                : 'bg-[#1A1C20] border-white/[0.08] hover:border-white/20'
            }">
              ${g.image
                ? `<img src="${g.image}" alt="${g.shortName}" class="w-9 h-9 rounded-[10px] object-cover shrink-0">`
                : `<div class="w-9 h-9 rounded-[10px] bg-gradient-to-br ${g.gradient} flex items-center justify-center shrink-0">
                    <span class="material-symbols-outlined text-white text-base">sports_esports</span>
                  </div>`
              }
              <div class="min-w-0">
                <div class="text-[11px] font-bold text-white truncate">${g.shortName}</div>
                <div class="text-[9.5px] ${active ? 'text-blue-400' : 'text-gray-400'}">${active ? 'Dipilih' : g.currency}</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Input Player ID -->
      <div class="modern-card p-3 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-semibold text-gray-200">ID Pemain ${game.needsServer ? '&amp; Server' : ''}</span>
          <span class="text-[10px] font-medium ${isPlayerValid ? 'text-emerald-400' : 'text-amber-300'}">${isPlayerValid ? 'ID Siap' : 'Minimal 5 angka'}</span>
        </div>
        <div class="flex items-center gap-2">
          <input id="input-player-id" type="text" value="${state.playerIdInput}" placeholder="Masukkan Player ID" class="flex-1 min-w-0 bg-[#121316] border border-white/[0.08] focus:border-blue-500 outline-none rounded-[10px] px-2.5 py-2 font-mono-tech text-xs text-white tabular-nums">
          ${game.needsServer ? `
            <input id="input-server-id" type="text" value="${state.serverIdInput}" placeholder="Server" class="w-20 bg-[#121316] border border-white/[0.08] focus:border-blue-500 outline-none rounded-[10px] px-2 py-2 font-mono-tech text-xs text-white tabular-nums text-center">
          ` : ''}
        </div>
      </div>

      <!-- Pilihan Nominal -->
      <div>
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-xs font-semibold text-gray-200">Pilih Jumlah Top-Up</span>
          <span class="text-[10px] text-blue-400">Harga Spesial CBN</span>
        </div>
        <div class="grid grid-cols-2 gap-2">
          ${game.nominals.map((n, idx) => {
            const selected = idx === state.selectedNominalIdx;
            return `
              <button data-select-nominal="${idx}" class="text-left rounded-[10px] p-2.5 relative border transition active:scale-[0.98] ${
                selected
                  ? 'bg-[#23262B] border-blue-500'
                  : 'bg-[#1A1C20] border-white/[0.08] hover:border-white/20'
              }">
                <span class="inline-block ${selected ? 'bg-blue-600 text-white' : 'bg-amber-500/20 text-amber-300'} text-[8.5px] font-bold px-1.5 py-0.5 rounded-[10px] mb-1">${n.discount} • ${n.tag}</span>
                <div class="text-[11px] font-bold text-white">${n.label}</div>
                <div class="flex items-baseline gap-1.5 mt-0.5">
                  <span class="text-[11px] font-mono-tech text-blue-400 font-bold tabular-nums">${formatRp(n.price)}</span>
                  <span class="text-[9px] font-mono-tech text-gray-500 line-through tabular-nums">${formatRp(n.normalPrice)}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Paket Keamanan Keluarga -->
      <div class="modern-card p-3 space-y-2">
        <label class="flex items-center justify-between cursor-pointer gap-2">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-[10px] bg-emerald-500/15 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-emerald-400 text-base">shield_person</span>
            </div>
            <div>
              <div class="text-[11px] font-bold text-white">Tambah Proteksi Keluarga (5 Perangkat)</div>
              <div class="text-[10px] text-gray-400">Cegah penipuan top-up &amp; VPN aman (${secPlan.note})</div>
            </div>
          </div>
          <input type="checkbox" data-toggle="security-addon" ${state.includeSecurityAddon ? 'checked' : ''} class="rounded-[10px] border-gray-600 bg-[#121316] text-blue-500 w-4 h-4 shrink-0">
        </label>
        ${state.includeSecurityAddon ? `
          <div class="grid grid-cols-3 gap-1.5 pt-1">
            ${Object.entries(SECURITY_PLANS).map(([k, plan]) => `
              <button data-select-secplan="${k}" class="py-1.5 px-2 rounded-[10px] border text-[10px] font-semibold transition ${
                state.securityPlan === k
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-[#121316] border-white/[0.08] text-gray-300'
              }">${plan.label}</button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Kode Kupon -->
      <div class="modern-card p-3 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-semibold text-gray-200">Punya Kode Kupon?</span>
          <span class="text-[10px] text-gray-400">Coba: DENSPLAY10</span>
        </div>
        <div class="flex items-center gap-2">
          <input id="input-coupon" type="text" value="${state.couponInput}" placeholder="Masukkan kode promo" class="flex-1 min-w-0 bg-[#121316] border border-white/[0.08] focus:border-blue-500 outline-none rounded-[10px] px-2.5 py-1.5 font-mono-tech text-xs text-white uppercase">
          <button data-action="apply-coupon" class="px-3.5 py-1.5 rounded-[10px] bg-white/[0.06] border border-white/10 hover:border-blue-500 text-xs font-semibold text-blue-400 transition">
            Pakai
          </button>
        </div>
        ${state.appliedCoupon ? `
          <div class="text-[10.5px] text-emerald-400 font-medium">${state.appliedCoupon.desc} aktif!</div>
        ` : ''}
      </div>

      <!-- Pembayaran -->
      <div class="modern-card p-3 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-white">Metode Bayar</span>
          <span class="text-[10px] text-emerald-400">Bisa Tanpa Daftar</span>
        </div>
        <div class="grid grid-cols-3 gap-1.5">
          ${PAYMENT_METHODS.map(pm => `
            <button data-select-payment="${pm.id}" class="py-2 px-2 rounded-[10px] border text-center transition ${
              state.selectedPayment === pm.id
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-[#121316] border-white/[0.08] text-gray-300'
            }">
              <div class="text-[10.5px] font-semibold">${pm.id}</div>
            </button>
          `).join('')}
        </div>

        <label class="flex items-center gap-2.5 bg-[#121316]/70 border border-white/[0.06] rounded-[10px] p-2.5 cursor-pointer">
          <input type="checkbox" data-toggle="save-cbn-id" ${state.saveToCbnId ? 'checked' : ''} class="rounded-[10px] border-gray-600 bg-[#121316] text-blue-500 w-4 h-4 shrink-0">
          <span class="text-[10.5px] text-gray-200 leading-tight">
            Simpan ke CBN ID untuk dapat <span class="text-amber-300 font-semibold">+${bonusCoins || 5} Koin DramaHits</span> &amp; +50 Poin
          </span>
        </label>

        <div class="flex items-center justify-between text-[10px] text-gray-400 px-0.5">
          <span>Batas aman harian: ${formatRp(state.wallet.dailyTopupUsed)} / ${formatRp(state.wallet.dailyTopupLimit)}</span>
          <span class="text-emerald-400">Aman</span>
        </div>

        <button data-action="checkout-game" class="w-full py-2.5 rounded-[10px] bg-gradient-to-r from-violet-600 to-blue-600 hover:opacity-95 text-white font-display font-bold text-xs transition active:scale-[0.98] shadow-md shadow-violet-600/25">
          Bayar ${formatRp(totalAmount)} • ${state.selectedPayment}
        </button>
      </div>
    </div>
  `;
}

function renderRewardsPage(state) {
  const { user, wallet, vouchers } = state;
  return `
    <div class="space-y-3.5 page-enter pb-3">
      <!-- Ringkasan Poin -->
      <div class="bg-gradient-to-br from-amber-500/20 via-[#1A1C20] to-orange-500/15 border border-amber-500/35 rounded-[10px] p-3.5 flex items-center justify-between">
        <div>
          <div class="font-display font-bold text-base text-white">Tukar Poin CBN</div>
          <div class="text-[11px] text-amber-300 font-semibold">${user.tier}</div>
        </div>
        <div class="bg-[#121316]/80 border border-amber-400/35 px-3 py-1.5 rounded-[10px]">
          <span class="font-mono-tech font-bold text-xs text-amber-300 tabular-nums">${wallet.cbnPoints.toLocaleString('id-ID')} Poin</span>
        </div>
      </div>

      <!-- Pilihan Hadiah -->
      <div class="space-y-2">
        <div class="text-xs font-semibold text-gray-300">Pilih Hadiah Lintas Layanan</div>
        ${REWARDS_CATALOG.map(rw => {
          const canAfford = wallet.cbnPoints >= rw.cost;
          return `
            <div class="flex items-center justify-between modern-card p-3 gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-xs font-bold text-white truncate">${rw.title}</span>
                  <span class="text-[9px] font-medium px-1.5 py-0.5 rounded-[10px] bg-white/[0.06] text-blue-300 shrink-0">${rw.badge}</span>
                </div>
                <div class="text-[10.5px] text-gray-400 mt-0.5">${rw.desc}</div>
                <div class="text-[10.5px] font-mono-tech text-blue-400 mt-1">${rw.cost} Poin</div>
              </div>
              <button data-redeem-reward="${rw.id}" ${!canAfford ? 'disabled' : ''} class="shrink-0 px-3.5 py-1.5 rounded-[10px] font-semibold text-[11px] transition active:scale-95 ${
                canAfford
                  ? 'bg-blue-600 hover:bg-blue-500 text-white'
                  : 'bg-[#23262B] text-gray-500 cursor-not-allowed'
              }">Tukar</button>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Voucher Aktif -->
      <div class="space-y-2">
        <div class="text-xs font-semibold text-gray-300">Voucher Saya (${vouchers.length})</div>
        ${vouchers.map(v => `
          <div class="modern-card px-3 py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-[11px] font-bold text-white truncate">${v.title}</div>
              <div class="text-[10px] text-gray-400">${v.source} • s/d ${v.expiry}</div>
            </div>
            <button data-copy-code="${v.code}" class="shrink-0 text-[10px] font-mono-tech font-bold text-blue-300 bg-[#121316] border border-white/10 px-2.5 py-1.5 rounded-[10px] hover:border-blue-500 transition">
              ${v.code}
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCbnIdPage(state) {
  const { user, consents, connectedApps } = state;
  return `
    <div class="space-y-3.5 page-enter pb-3">
      <!-- Header Akun -->
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-[10px] bg-blue-600 flex items-center justify-center">
            <span class="material-symbols-outlined text-white text-xl">fingerprint</span>
          </div>
          <div>
            <div class="font-display font-bold text-base text-white">Akun CBN ID</div>
            <div class="text-[11px] text-gray-400">Satu akun untuk semua layanan • ${user.cbnId}</div>
          </div>
        </div>
        <span class="text-[10px] font-semibold px-2 py-1 rounded-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Aman UU PDP</span>
      </div>

      <!-- Aktivasi 1-Ketuk CBN Fiber -->
      <div class="modern-card p-3 flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold text-white">Masuk Instan Pelanggan CBN Fiber</div>
          <div class="text-[10.5px] text-gray-400">Aktifkan akses tanpa cari email &amp; password lama</div>
        </div>
        <button data-action="activate-magic-link" class="shrink-0 px-3 py-1.5 rounded-[10px] text-[11px] font-semibold transition active:scale-95 ${
          user.magicLinkActivated
            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
            : 'bg-blue-600 hover:bg-blue-500 text-white'
        }">${user.magicLinkActivated ? 'Terhubung' : 'Aktifkan'}</button>
      </div>

      <!-- Layanan Terhubung -->
      <div class="modern-card p-3">
        <div class="text-[11px] font-semibold text-gray-300 mb-2 flex items-center justify-between">
          <span>Layanan yang Tersambung</span>
          <span class="text-[10px] text-blue-400">${connectedApps.length} Layanan</span>
        </div>
        <div class="grid grid-cols-2 gap-2">
          ${connectedApps.map(app => `
            <div class="flex items-center justify-between bg-[#121316]/70 border border-white/[0.06] rounded-[10px] px-2.5 py-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-2 h-2 rounded-full ${app.dot} shrink-0"></span>
                <span class="text-xs font-semibold text-white truncate">${app.name}</span>
              </div>
              <span class="text-[9px] text-gray-400 shrink-0">${app.status}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Keamanan & Kontrol Orang Tua -->
      <div class="space-y-2">
        <div class="flex items-center justify-between modern-card px-3 py-2.5">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-[10px] bg-blue-500/15 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-blue-400 text-lg">verified_user</span>
            </div>
            <div>
              <div class="text-xs font-semibold text-white">Kunci Sidik Jari / Wajah</div>
              <div class="text-[10px] text-gray-400">Masuk cepat &amp; aman di perangkat Anda</div>
            </div>
          </div>
          <button data-toggle-bool="biometrics" class="text-[10px] font-semibold px-2.5 py-1 rounded-[10px] border transition ${
            user.biometricsEnabled
              ? 'text-blue-300 bg-blue-500/15 border-blue-500/30'
              : 'text-gray-400 bg-[#121316] border-white/10'
          }">${user.biometricsEnabled ? 'Aktif' : 'Mati'}</button>
        </div>

        <div class="flex items-center justify-between modern-card px-3 py-2.5">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-[10px] bg-amber-500/15 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-amber-400 text-lg">family_restroom</span>
            </div>
            <div>
              <div class="text-xs font-semibold text-white">Verifikasi Usia &amp; Kontrol Anak</div>
              <div class="text-[10px] text-gray-400">Sesuai aturan PP Tunas &amp; rating IGRS</div>
            </div>
          </div>
          <button data-toggle-bool="parental" class="text-[10px] font-semibold px-2.5 py-1 rounded-[10px] border transition ${
            user.parentalControl
              ? 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30'
              : 'text-gray-400 bg-[#121316] border-white/10'
          }">${user.parentalControl ? '13+ Aktif' : 'Bebas'}</button>
        </div>
      </div>

      <!-- Privasi UU PDP -->
      <div class="modern-card p-3.5 space-y-3">
        <div class="flex items-center justify-between border-b border-white/[0.06] pb-2">
          <div class="flex items-center gap-1.5">
            <span class="material-symbols-outlined text-blue-400 text-sm">shield_lock</span>
            <span class="text-xs font-bold text-white">Pengaturan Privasi Data (UU PDP)</span>
          </div>
          <span class="text-[10px] text-gray-400">Bisa Diubah</span>
        </div>

        ${[
          { key: 'crossProductData', label: 'Gabungkan Poin &amp; Kupon Antar Layanan', sub: 'Agar poin game &amp; drama bisa saling dipakai' },
          { key: 'personalization', label: 'Saran Tayangan &amp; Promo Pribadi', sub: 'Tampilkan drama dan promo game yang relevan' },
          { key: 'termsAccepted', label: 'Syarat &amp; Ketentuan Layanan CBN', sub: 'Keamanan data standar ISO/IEC 27001' },
        ].map(item => `
          <label class="flex items-center justify-between cursor-pointer gap-2">
            <div>
              <div class="text-[11px] text-gray-200 font-medium">${item.label}</div>
              <div class="text-[10px] text-gray-400">${item.sub}</div>
            </div>
            <input type="checkbox" data-consent-key="${item.key}" ${consents[item.key] ? 'checked' : ''} class="sr-only">
            <div class="w-9 h-5 rounded-[10px] p-0.5 flex items-center transition shrink-0 ${consents[item.key] ? 'bg-blue-600 justify-end' : 'bg-[#2E3239] justify-start'}">
              <div class="w-4 h-4 bg-white rounded-[10px]"></div>
            </div>
          </label>
        `).join('')}
      </div>

      <button data-action="save-consent" class="w-full py-2.5 rounded-[10px] bg-blue-600 hover:bg-blue-500 text-white font-display font-semibold text-xs transition active:scale-[0.98]">
        Simpan Pengaturan Akun
      </button>
    </div>
  `;
}

function renderHelix360Page(state) {
  const { user, helixMetrics, activityLog } = state;
  return `
    <div class="space-y-3.5 page-enter pb-3">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <div class="font-display font-bold text-base text-white">Helix 360: Ringkasan Bisnis</div>
          <div class="text-[10.5px] text-gray-400">Pantau target bisnis &amp; keamanan ekosistem</div>
        </div>
        <span class="text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-[10px]">Live</span>
      </div>

      <!-- 4 Metrik Utama -->
      <div class="grid grid-cols-2 gap-2">
        <div class="modern-card p-2.5">
          <div class="text-[10px] text-gray-400">Pelanggan CBN Fiber</div>
          <div class="font-display text-base font-bold text-white tabular-nums mt-0.5">${helixMetrics.fiberUsers.toLocaleString('id-ID')}</div>
          <div class="text-[10px] text-blue-400">&gt;1 Juta Homepass</div>
        </div>
        <div class="modern-card p-2.5">
          <div class="text-[10px] text-gray-400">Penonton DramaHits</div>
          <div class="font-display text-base font-bold text-white tabular-nums mt-0.5">${helixMetrics.dramaActive.toLocaleString('id-ID')}</div>
          <div class="text-[10px] text-emerald-400">Target Aktivasi ≥40%</div>
        </div>
        <div class="modern-card p-2.5">
          <div class="text-[10px] text-gray-400">Pembeli PasarGames</div>
          <div class="font-display text-base font-bold text-white tabular-nums mt-0.5">${helixMetrics.pasarBuyers.toLocaleString('id-ID')}</div>
          <div class="text-[10px] text-blue-400">Konversi ≥36%</div>
        </div>
        <div class="bg-rose-500/10 border border-rose-500/30 rounded-[10px] p-2.5">
          <div class="text-[10px] text-rose-300">Berisiko Berhenti</div>
          <div class="font-display text-base font-bold text-white tabular-nums mt-0.5">${helixMetrics.churnAlerts} Akun</div>
          <button data-action="trigger-retention" class="mt-1 text-[9.5px] font-semibold px-2 py-0.5 rounded-[10px] bg-amber-500/20 border border-amber-400/40 text-amber-300">
            ${helixMetrics.autoRetentionSent ? 'Promo Terkirim' : 'Kirim Retensi'}
          </button>
        </div>
      </div>

      <!-- Indikator Kesehatan Ekosistem -->
      <div class="modern-card p-3 space-y-2">
        <div class="text-xs font-bold text-white">Indikator Kesehatan &amp; Kontrol</div>
        <div class="grid grid-cols-2 gap-2 text-[10.5px]">
          <div class="bg-[#121316]/70 border border-white/[0.06] rounded-[10px] p-2">
            <div class="text-gray-400">Selisih Churn Fiber</div>
            <div class="font-bold text-emerald-400 mt-0.5">${helixMetrics.churnDiffFiber} (Lebih Awet)</div>
          </div>
          <div class="bg-[#121316]/70 border border-white/[0.06] rounded-[10px] p-2">
            <div class="text-gray-400">Kecepatan Kirim</div>
            <div class="font-bold text-blue-400 mt-0.5">${helixMetrics.deliveryMedianSec} (&lt;10s)</div>
          </div>
          <div class="bg-[#121316]/70 border border-white/[0.06] rounded-[10px] p-2">
            <div class="text-gray-400">Risiko Fraud (% GMV)</div>
            <div class="font-bold text-emerald-400 mt-0.5">${helixMetrics.fraudLossPct} (&lt;0.5%)</div>
          </div>
          <div class="bg-[#121316]/70 border border-white/[0.06] rounded-[10px] p-2">
            <div class="text-gray-400">Stabilitas Aplikasi</div>
            <div class="font-bold text-blue-400 mt-0.5">${helixMetrics.crashFreeRate}% Lancar</div>
          </div>
        </div>
      </div>

      <!-- Corong Konversi -->
      <div class="modern-card p-3 space-y-2">
        <div class="flex justify-between items-center">
          <span class="text-xs font-bold text-white">Corong Konversi Pelanggan</span>
          <span class="text-[10px] text-gray-400">Balik Modal ≤24 Bln</span>
        </div>
        ${[
          { label: 'Pelanggan Fiber Terjangkau', pct: '100%', bar: 'w-full bg-blue-600' },
          { label: 'Install ke Mulai Nonton', pct: '40%', bar: 'w-[40%] bg-blue-500' },
          { label: 'Bertahan di Minggu ke-4', pct: '15%', bar: 'w-[15%] bg-emerald-500' },
          { label: 'Checkout PasarGames', pct: '36%', bar: 'w-[36%] bg-amber-400' },
        ].map(f => `
          <div>
            <div class="flex justify-between text-[10.5px] mb-0.5"><span class="text-gray-300">${f.label}</span><span class="font-mono-tech text-gray-200 font-semibold">${f.pct}</span></div>
            <div class="h-2 bg-[#121316] rounded-[10px] overflow-hidden"><div class="h-full ${f.bar} rounded-[10px]"></div></div>
          </div>
        `).join('')}
      </div>

      <!-- Profil Pelanggan & Aktivitas Langsung -->
      <div class="modern-card p-3 space-y-2">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-[10px] bg-blue-600 flex items-center justify-center font-bold text-[10px] text-white">${user.initials}</div>
            <div>
              <div class="text-xs font-bold text-white">${user.name}</div>
              <div class="text-[10px] text-gray-400">${user.cbnId}</div>
            </div>
          </div>
          <span class="text-[10px] font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-[10px]">Risiko Churn: ${user.churnRisk}%</span>
        </div>
        <div class="space-y-1.5 max-h-32 overflow-y-auto no-scrollbar">
          ${activityLog.slice(0, 5).map(ev => `
            <div class="text-[10.5px] text-gray-300 bg-[#121316]/70 border border-white/[0.05] rounded-[10px] px-2.5 py-1.5 flex justify-between gap-2">
              <span class="truncate">${ev.text}</span>
              <span class="text-gray-500 shrink-0">${ev.time}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderDensPlayPage(state) {
  return `
    <div class="space-y-3.5 page-enter pb-3">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <div class="font-display font-bold text-base text-white">DensPlay &amp; Portal Wi-Fi CBN</div>
          <div class="text-[10.5px] text-gray-400">Tayangan esports &amp; akses Wi-Fi publik terhubung</div>
        </div>
        <span class="text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-[10px]">Dens.TV</span>
      </div>

      <!-- Tayangan Esports -> Kode Promo PasarGames -->
      <div class="space-y-2">
        <div class="text-xs font-semibold text-gray-200">Tayangan Esports &amp; Kode Promo</div>
        ${DENSPLAY_STREAMS.map(st => `
          <div class="modern-card p-3.5 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-semibold text-blue-400">${st.channel}</span>
              <span class="text-[10px] text-gray-400">${st.viewers}</span>
            </div>
            <div class="text-xs font-bold text-white">${st.title}</div>
            <p class="text-[10.5px] text-gray-400">${st.rewardNote}</p>
            <button data-use-coupon="${st.coupon}" class="w-full py-2 rounded-[10px] bg-blue-600 hover:bg-blue-500 text-white font-semibold text-[11px] transition active:scale-[0.98]">
              Pakai Kode ${st.coupon} di PasarGames
            </button>
          </div>
        `).join('')}
      </div>

      <!-- Simulasi Portal Wi-Fi Publik & Hotel -->
      <div class="modern-card p-3.5 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-semibold text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-[10px]">Portal Wi-Fi Publik &amp; Hotel</span>
          <span class="text-[10px] text-gray-400">Langsung Putar</span>
        </div>
        <div class="text-xs font-bold text-white">Tonton Episode 1 Gratis Saat Terhubung Wi-Fi CBN</div>
        <p class="text-[11px] text-gray-400 leading-relaxed">
          Tamu hotel dan pengguna Wi-Fi publik dapat langsung menonton Episode 1 DramaHits, lalu lanjutkan di aplikasi dengan 1 ketukan.
        </p>
        <button data-play-drama="cinta-jakarta" class="w-full py-2 rounded-[10px] bg-white/[0.06] border border-white/10 hover:border-blue-500 text-white font-semibold text-xs transition active:scale-[0.98]">
          Coba Tonton Ep. 1 Sekarang
        </button>
      </div>
    </div>
  `;
}

function renderCareAiPage(state) {
  const { user, careMessages, helixMetrics } = state;
  return `
    <div class="space-y-3.5 page-enter pb-3 flex flex-col">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-[10px] bg-blue-600 flex items-center justify-center">
            <span class="material-symbols-outlined text-white text-lg">support_agent</span>
          </div>
          <div>
            <div class="font-display font-bold text-sm text-white">Bantuan AI 24 Jam</div>
            <div class="text-[10px] text-emerald-400">Periksa masalah aplikasi &amp; saldo otomatis</div>
          </div>
        </div>
        <span class="text-[10px] font-mono-tech text-gray-300 modern-card px-2 py-1">${user.cbnId}</span>
      </div>

      <!-- Pilihan Masalah Cepat -->
      <div class="flex gap-1.5 overflow-x-auto no-scrollbar">
        <button data-care-prompt="DramaHits keluar sendiri di episode 2" class="shrink-0 text-[10.5px] modern-card hover:border-blue-500 text-gray-200 px-2.5 py-1.5">
          Aplikasi keluar sendiri
        </button>
        <button data-care-prompt="Koin paket CBN Fiber belum masuk" class="shrink-0 text-[10.5px] modern-card hover:border-blue-500 text-gray-200 px-2.5 py-1.5">
          Koin belum masuk
        </button>
        <button data-care-prompt="Top-up MLBB belum masuk ke akun game" class="shrink-0 text-[10.5px] modern-card hover:border-blue-500 text-gray-200 px-2.5 py-1.5">
          Top-up tertunda
        </button>
      </div>

      <!-- Percakapan -->
      <div class="space-y-2.5">
        ${careMessages.map(msg => {
          if (msg.sender === 'user') {
            return `
              <div class="flex justify-end">
                <div class="bg-blue-600/20 border border-blue-500/35 rounded-[10px] px-3 py-2 text-[11px] text-gray-100 max-w-[85%]">
                  ${msg.text}
                </div>
              </div>
            `;
          }
          return `
            <div class="modern-card p-3 space-y-2">
              <div class="flex items-center gap-1.5 text-[10px] font-semibold text-blue-400">
                <span class="material-symbols-outlined text-xs">smart_toy</span>
                <span>Asisten CBN • ${msg.time}</span>
              </div>
              <p class="text-[11px] text-gray-200 leading-relaxed">${msg.text}</p>
              ${msg.diagnostics ? `
                <div class="space-y-1.5 text-[10.5px]">
                  ${msg.diagnostics.map(d => `
                    <div class="flex justify-between bg-[#121316]/70 border border-white/[0.06] rounded-[10px] px-2.5 py-1.5">
                      <span class="text-gray-300">${d.label}</span>
                      <span class="font-semibold ${d.color}">${d.value}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="grid grid-cols-2 gap-2 pt-1">
                  <button data-action="reset-sso-token" class="py-2 rounded-[10px] bg-blue-600 hover:bg-blue-500 text-white font-semibold text-[10.5px] transition">Perbaiki Sesi</button>
                  <button data-action="escalate-cs" class="py-2 rounded-[10px] bg-white/[0.06] border border-white/10 text-gray-200 font-semibold text-[10.5px] transition">Hubungi CS</button>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <!-- Kinerja Bantuan -->
      <div class="grid grid-cols-3 gap-2 text-center pt-1">
        <div class="modern-card p-2">
          <div class="font-display font-bold text-xs text-blue-400 tabular-nums">${helixMetrics.autoSolveRate}%</div>
          <div class="text-[9.5px] text-gray-400">Selesai Otomatis</div>
        </div>
        <div class="modern-card p-2">
          <div class="font-display font-bold text-xs text-emerald-400 tabular-nums">12 dtk</div>
          <div class="text-[9.5px] text-gray-400">Rata-rata Respon</div>
        </div>
        <div class="modern-card p-2">
          <div class="font-display font-bold text-xs text-amber-300 tabular-nums">4.8/5</div>
          <div class="text-[9.5px] text-gray-400">Kepuasan</div>
        </div>
      </div>
    </div>
  `;
}
