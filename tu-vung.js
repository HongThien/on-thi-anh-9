/* Từ vựng theo chủ đề · học từ và cụm (thẻ → nhớ nghĩa → điền → chọn) · đoạn đọc · chạm từ để tra · sổ từ · cách làm dạng câu.
   Nạp TRƯỚC app.js: ở đây chỉ khai báo hàm, mọi thứ dùng chung (S, khung, ic, loa…) nằm ở app.js. */

// ---------- chạm từ để tra: chữ trong khối .tra bọc thành <span class="tu">; không bật khi đang làm đề tính giờ
let TU_DIEN = null
const traTu = chu => {
  TU_DIEN ??= new Map(D.tu.map(t => [t[0], { goc: t[1], hien: t[2], ipa: t[3], nghia: t[4] }]))
  const k = chu.toLowerCase().replace(/[’‘]/g, "'"), c = TU_DIEN
  return c.get(k) || c.get(k.replace(/'s$|'$/, '')) || null
}
function boTu(goc = document) {
  for (const khoi of $$('.tra', goc)) {
    const nut = [], w = document.createTreeWalker(khoi, NodeFilter.SHOW_TEXT)
    while (w.nextNode()) if (!w.currentNode.parentElement.closest('.cho,.tu,.loa')) nut.push(w.currentNode)
    for (const n of nut) {
      const f = document.createDocumentFragment()
      for (const p of n.data.split(/([A-Za-z][A-Za-z'’-]*)/)) {
        if (!/^[A-Za-z]/.test(p)) { f.append(p); continue }
        const s = document.createElement('span'); s.className = 'tu'; s.textContent = p; f.append(s)
      }
      n.replaceWith(f)
    }
  }
}
function moTra(el) {
  dongTra(); el.classList.add('dang')
  const t = traTu(el.textContent), khoi = el.closest('.tra'), chu = khoi.innerText.replace($('.tieu-de', khoi)?.innerText || '', '').replace(/\s+/g, ' ')
  const cau = (chu.match(/[^.!?]+[.!?]?/g) || []).find(x => new RegExp('\\b' + el.textContent.replace(/[^A-Za-z-]/g, '.') + '\\b').test(x))?.trim().slice(0, 170)
  const d = document.createElement('div'); d.className = 'hop-tra'; d.setAttribute('role', 'dialog')
  const ve = () => {
    const co = t && S.so[t.goc]
    d.innerHTML = `<div class="dau-tra">${loa(t?.hien || el.textContent)}<div class="t"><b>${esc(t?.hien || el.textContent)}</b>${t ? `<span class="ipa">${esc(t.ipa)}</span>` : ''}</div><button class="nho" data-dongtra="1" aria-label="Đóng">${ic('x')}</button></div>
      <p>${t ? esc(t.nghia) : 'Từ này chưa có trong từ điển. Có thể là tên riêng.'}</p>${t ? `<button class="nut nho ${co ? 'phu' : ''}" data-luutu="1">${co ? ic('tich') + 'Đã lưu vào sổ từ' : ic('so') + 'Lưu vào sổ từ'}</button>` : ''}`
    const b = $('[data-luutu]', d)
    if (b) b.onclick = e => { e.stopPropagation(); if (co) delete S.so[t.goc]; else S.so[t.goc] = { hien: t.hien, ipa: t.ipa, nghia: t.nghia, cau, bac: 0, den: homNay() + 1 }; luu(); ve() }
  }
  ve(); app.appendChild(d)
}
const dongTra = () => { $('.hop-tra')?.remove(); $$('.tu.dang').forEach(x => x.classList.remove('dang')) }

// ---------- danh sách chủ đề
const NET_TV = ['<path d="M3 11l6-5 6 5v9H3zM15 12h6v8h-6M7 20v-5h4v5"/>', '<path d="M4 21V8h7M11 21V3h9v18M2 21h20M7 12h1M7 16h1M14.500 7.500h2M14.500 11.500h2M14.500 15.500h2"/>', '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l-3 2"/>', '<path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z"/>', '<path d="M3 11h18a9 9 0 0 1-18 0zM8 20h8M14 8l6-5M11 8l5-5"/>', '<path d="M2 20L9 7l4 7 3-4 6 10z"/><circle cx="17.500" cy="5.500" r="1.800"/>', '<path d="M4 8h16v12H4zM9 8V4h6v4M9 8v12M15 8v12"/>', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3 3.500 15 0 18M12 3c-3.500 3-3.500 15 0 18"/>', '<circle cx="12" cy="12" r="5.500"/><path d="M7 14.500c-4 3-5.500 5-4.500 5.800 1.500 1.200 7-2.300 11.500-6.800S22 4.500 21 3.500c-.9-.8-3.500.5-6.500 3"/>', '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', '<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/>', '<path d="M9 18V5l10-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>', '<path d="M12 21v-9M12 12c-4 0-6-3-6-8 4 0 6 3 6 8zM12 15c4 0 6-3 6-7-4 0-6 3-6 7z"/>', '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>', '<path d="M12 2v3M8 5h8M8 17h8M8 5c-4 3-4 9 0 12M16 5c4 3 4 9 0 12M12 5v12M12 17v4"/>', '<path d="M7 15a4 4 0 0 1 0-8 5 5 0 0 1 10-1 4.500 4.500 0 0 1 0 9zM8 18l-1 3M12 18l-1 3M16 18l-1 3"/>', '<path d="M5 8h14l1 13H4zM9 11V7a3 3 0 0 1 6 0v4"/>', '<path d="M9 3h6M10 3v6L4 20h16L14 9V3M7 15h10"/>']
const icTv = i => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${NET_TV[i % NET_TV.length]}</svg>`
const SAC6 = [['#e4ecf7', '#4865a3'], ['#e3efe3', '#3c7454'], ['#fbe9dd', '#9a5430'], ['#ebe7f5', '#63519a'], ['#dfeeee', '#2c6c70'], ['#f6e4ea', '#94476a']]
const thuoc = ds => ds.filter(m => S.cum[m.k]).length, denHan = ds => ds.filter(m => S.cum[m.k] && S.cum[m.k].den <= homNay())
const soDenHan = () => Object.entries(S.so).filter(([, t]) => t.den <= homNay())

const oTuNgay = () => { const x = viecNgay(); return `<button class="ngang-o" data-di="/tungay" style="--n:#ebe7f5;--c:#63519a" ${x.tu ? 'disabled' : ''}><span class="hinh">${ic(x.tu ? 'tich' : 'the')}</span><span class="t"><b>${x.tu ? 'Xong từ của hôm nay' : x.soMoi ? x.soMoi + ' từ hôm nay' : 'Ôn ' + x.tuTong + ' từ hôm nay'}</b><span class="mo">${x.tu ? 'Ngày mai có 10 từ khác' : x.tuDa ? `Đã học ${x.tuDa} / ${x.tuTong} từ` : x.g.tu.cu.length && x.soMoi ? `Kèm ôn ${x.g.tu.cu.length} từ cũ` : 'Học xong là đủ cho hôm nay'}</span></span>${x.tu ? '' : ic('toi')}</button>` }
function dsTv() {
  const so = Object.keys(S.so).length, han = soDenHan().length, tong = D.tv.flatMap(t => t.muc)
  khung('Từ vựng', `<h1>Từ vựng</h1><p class="mo dan">Mỗi ngày 10 từ là đủ. Muốn học thêm thì chọn một chủ đề ở dưới. Em đã thuộc ${thuoc(tong)} / ${tong.length} từ.</p>
  <div class="hai-o">${oTuNgay()}<button class="ngang-o" data-di="/sotu" style="--n:#fbf2dc;--c:#7d5710"><span class="hinh">${ic('so')}</span><span class="t"><b>Sổ từ của em</b><span class="mo">${so ? so + ' từ đã lưu' + (han ? ', ' + han + ' từ cần ôn hôm nay' : '') : 'Chạm vào từ lạ khi đọc để lưu vào đây'}</span></span>${ic('toi')}</button></div>
  <h2>19 chủ đề của lớp 8 và 9</h2><div class="luoi-tv">${D.tv.map((t, i) => { const n = thuoc(t.muc), h = denHan(t.muc).length, [a, b] = SAC6[i % 6]
    return `<button class="o-tv" data-di="/tv/${i}" style="--n:${a};--c:${b}"><span class="hinh">${icTv(i)}</span><b>${esc(t.ten)}</b><span class="mo">${h ? `<span class="chu-c">${h} từ cần ôn</span>` : n === t.muc.length ? '<span class="chu-d">thuộc hết</span>' : n ? `thuộc ${n} / ${t.muc.length}` : t.muc.length + ' từ'}</span><span class="thanh"><i class="d" style="width:${n / t.muc.length * 100}%"></i></span></button>` }).join('')}</div>`, { tab: 'tv' })
}
const dongTu = m => { const s = S.cum[m.k]; return `<div class="dong-tu">${loa(m.cum)}<div class="t"><p><b>${esc(m.cum)}</b>${m.ipa ? `<span class="ipa">${esc(m.ipa)}</span>` : ''}</p><p class="mo">${esc(m.nghia)}</p></div>${s ? `<span class="nhan ${s.den <= homNay() ? 'c' : 'd'}">${s.den <= homNay() ? 'cần ôn' : 'thuộc'}</span>` : ''}</div>` }
function motTv(i) {
  const t = D.tv[i], n = thuoc(t.muc), han = denHan(t.muc), moi = t.muc.filter(m => !S.cum[m.k]), [a, b] = SAC6[i % 6]
  khung('Từ vựng', `<div class="dau-cd" style="--n:${a};--c:${b}"><span class="hinh">${icTv(i)}</span><div class="t"><h1>${esc(t.ten)}</h1><p class="mo">Thuộc ${n} / ${t.muc.length} từ</p><div class="thanh"><i class="d" style="width:${n / t.muc.length * 100}%"></i></div></div></div>
  ${[0, 8].map((k, l) => `<h2>Lượt ${l + 1}</h2><div class="the hai-cot">${t.muc.slice(k, k + 8).map(dongTu).join('')}</div>`).join('')}
  <button class="ngang-o" data-di="/doan/${i}" style="--n:${a};--c:${b};margin-top:22px"><span class="hinh">${ic('sach')}</span><span class="t"><b>Đọc: ${esc(t.doan.tieu_de)}</b><span class="mo">Một đoạn văn, ${t.doan.cau.length} chỗ trống điền bằng từ của chủ đề này</span></span>${ic('toi')}</button>`,
    { lui: '/tv', duoi: `<div class="day"></div>${han.length ? `<button class="nut phu" data-hoc="on">Ôn ${han.length} từ</button>` : ''}${moi.length ? `<button class="nut" data-hoc="moi">Học ${Math.min(8, moi.length)} từ ${n ? 'tiếp theo' : 'đầu tiên'}</button>` : `<button class="nut" data-di="/doan/${i}">Đọc đoạn văn</button>`}` })
  app.onLam = e => { const h = e.target.closest('[data-hoc]')?.dataset.hoc; if (h) { hocCum(t.ten, h === 'on' ? han.slice(0, 12) : moi.slice(0, 8), '/tv/' + i, h === 'on'); return 1 } }
}

// ---------- học từ / cụm. Mới: xem từng thẻ rồi ba lần, ba kiểu hỏi. Ôn: một lần. Sai thì quay lại sau hai câu bằng câu hỏi khác.
const KIEU = ['Nhớ nghĩa', 'Điền chữ còn thiếu', 'Chọn cho hợp với câu']
// o.cu = các từ cũ (chỉ hỏi một lần, không xem thẻ) · o.xongMot(m) gọi khi một từ đủ lần đúng · o.ket() = khối cuối màn kết
function hocCum(ten, ds, lui, on = false, diem = null, o = {}) {
  const goiTu = ds[0]?.tl ? 'từ' : 'cụm', cac = m => on || o.cu?.has(m.k) ? [2] : [0, 1, 2], moi = ds.filter(m => cac(m).length > 1), can = ds.reduce((a, m) => a + cac(m).length, 0), tot = new Map(ds.map(m => [m.k, 0])), sai = new Set()
  let xem = 0, q = [0, 1, 2].flatMap(l => tron(ds.filter(m => cac(m).includes(l))).map(m => ({ m, l, v: Math.floor(Math.random() * 2) }))), hien = null, thu = null
  const cham = () => `<div class="cham-hoc">${ds.map(m => `<span title="${esc(m.cum)}">${cac(m).map((_, x) => `<i class="${x < tot.get(m.k) ? 'd' : ''}"></i>`).join('')}</span>`).join('')}</div>`
  const theTu = () => { const m = moi[xem]
    khung(ten, `<p class="dem"><b>Xem qua ${xem + 1} / ${moi.length}</b></p><div class="thanh"><i style="width:${(xem + 1) / moi.length * 100}%"></i></div>
    <div class="the-tu"><div class="tren-tu">${loa(m.cum)}</div><p class="chu-tu">${esc(m.cum)}</p>${m.ipa ? `<p class="ipa">${esc([m.tl, m.ipa].filter(Boolean).join(' · '))}</p>` : ''}<p class="nghia-tu">${esc(m.nghia)}</p><div class="vd-tu"><p>${esc(m.vi_du[0])}</p><p class="mo">${esc(m.vi_du[1])}</p></div></div>`,
    { lui, duoi: `${xem ? '<button class="nut phu" data-truoc="1">Trước</button>' : ''}<div class="day"></div><button class="nut" data-sau="1">${xem < moi.length - 1 ? 'Từ tiếp theo'.replace('Từ', goiTu === 'từ' ? 'Từ' : 'Cụm') : 'Vào luyện'}</button>` })
    const buoc = x => { xem += x; xem < moi.length ? theTu() : hoi() }
    app.onLam = e => { if (e.target.closest('[data-sau]')) { buoc(1); return 1 } if (e.target.closest('[data-truoc]')) { buoc(-1); return 1 } }
    phim = e => { if (e.key === 'ArrowRight' || (e.key === 'Enter' && e.target.tagName !== 'BUTTON')) buoc(1); else if (e.key === 'ArrowLeft' && xem) buoc(-1) } }
  const het = () => { for (const m of ds) datLich(S.cum, m.k, !sai.has(m.k)); luu()
    khung(ten, `<div class="the kqtop"><div><b>${moi.length ? 'Thuộc thêm ' + moi.length : 'Ôn xong ' + ds.length} ${goiTu}</b><p class="mo">${sai.size ? `${sai.size} ${goiTu} em từng nhầm sẽ quay lại vào ngày mai.` : 'Em không nhầm lần nào. Rất tốt.'}</p></div>${cay(sai.size > ds.length / 2 ? 'thuong' : 'vui')}</div>${o.ket?.() || ''}
    <div class="the hai-cot">${ds.map(m => `<div class="dong-tu">${loa(m.cum)}<div class="t"><p><b>${esc(m.cum)}</b></p><p class="mo">${esc(m.nghia)}</p></div>${sai.has(m.k) ? '<span class="nhan c">từng nhầm</span>' : ''}</div>`).join('')}</div>
    ${o.ket ? '' : `<div class="hangnut"><button class="nut" data-di="${lui}">Xong</button></div>`}`, { lui }) }
  const hoi = () => { if (!q.length) return het()
    const { m, l, v, lai } = q[0], x = m.hoi[l][v % m.hoi[l].length]; if (!hien) thu = tron(x.o); const dung = hien === x.o[0], xong = [...tot.values()].reduce((a, b) => a + b, 0)
    khung(ten, `<p class="dem"><b>${KIEU[l]}</b>${lai ? '<span class="nhan c">hỏi lại</span>' : ''}</p><div class="thanh"><i style="width:${xong / can * 100}%"></i></div>
    <div class="cau"><div class="dau"><span class="day"></span><button class="nho" data-gopy="${esc(goiTu)} ${esc(m.cum)} · ${KIEU[l]} · ${esc(x.q)}">${ic('bao')}Báo lỗi</button></div><div class="de">${esc(x.q)}</div>${thu.map((t, y) => `<${hien ? 'div' : 'button'} class="lc ${hien ? t === x.o[0] ? 'd' : t === hien ? 's' : '' : ''}" data-o="${y}"><b>${'ABCD'[y]}</b><span>${esc(t)}</span></${hien ? 'div' : 'button'}>`).join('')}
    ${hien ? `<div class="ghinho"><b>${ic('nho')}${esc(m.cum)}</b><p>${esc(m.nghia)}</p>${x.g ? `<p class="phu-ghi">${esc(x.g)}</p>` : ''}</div>` : ''}</div>${cham()}`,
    { lui, giu: !!hien, kq: hien ? (dung ? 'dung' : 'sai') : '', duoi: hien ? `${coVu(dung, goiTu === 'từ' ? 'Từ này sẽ quay lại ngay sau đây.' : 'Cụm này sẽ quay lại ngay sau đây.')}<button class="nut" data-tiep="1">Câu tiếp</button>` : '' })
    const tra = y => { if (hien || thu[y] == null) return; hien = thu[y]; const ok = hien === x.o[0]; if (diem) ghi({ diem, id: 'cum:' + m.k }, ok); if (ok) tot.set(m.k, tot.get(m.k) + 1); else sai.add(m.k); if (ok && tot.get(m.k) === cac(m).length) { datLich(S.cum, m.k, !sai.has(m.k)); o.xongMot?.(m); luu() } hoi() }
    const tiep = () => { if (!hien) return; const h = q.shift(); if (hien !== x.o[0]) { const s = q.findIndex(z => z.m === m); q.splice(Math.min(2, s < 0 ? 2 : s, q.length), 0, { ...h, v: h.v + 1, lai: 1 }) } hien = null; hoi() }
    app.onLam = e => { const b = e.target.closest('button[data-o]'); if (b) { tra(+b.dataset.o); return 1 } if (e.target.closest('[data-tiep]')) { tiep(); return 1 } }
    phim = e => { const y = 'ABCD'.indexOf(e.key.toUpperCase()); if (y >= 0 && e.key.length === 1) tra(y); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') tiep() } }
  if (!ds.length) return di(lui)
  moi.length ? theTu() : hoi()
}

// ---------- đoạn đọc của chủ đề
function docDoan(i) {
  const t = D.tv[i], d = t.doan, chon = {}, o = Object.fromEntries(d.cau.map(c => [c.so, tron(c.o)])); let dich = false
  const ve = giu => { const xong = d.cau.every(c => chon[c.so]), dung = d.cau.filter(c => chon[c.so] === c.o[0]).length
    khung(t.ten, `<div class="doi"><div class="dinh"><div class="nl tra"><p class="tieu-de">${esc(d.tieu_de)}</p>${esc(d.noi_dung).replace(/\((\d+)\)\s*_{2,}/g, (m, k) => { const c = d.cau.find(x => x.so === +k); return chon[k] ? `<b class="cho xong">${esc(c.o[0])}</b>` : `<span class="cho">${k}</span>` })}</div><p class="mo goi-y">${ic('cham')}Chạm vào từ để xem nghĩa.</p>${dich ? `<div class="nl dich"><p class="tieu-de">Bản dịch</p>${esc(d.dich)}</div>` : ''}</div>
    <div>${d.cau.map(c => { const v = chon[c.so]; return `<div class="cau"><div class="dau"><span class="so">Chỗ trống ${c.so}</span></div><div class="ngang">${o[c.so].map((x, y) => `<${v ? 'div' : 'button'} class="lc ${v ? x === c.o[0] ? 'd' : x === v ? 's' : '' : ''}" data-doan="${c.so}|${y}"><b>${'ABCD'[y]}</b><span>${esc(x)}</span></${v ? 'div' : 'button'}>`).join('')}</div>${v ? `<p class="vi-sao">${esc(c.g)}</p>` : ''}</div>` }).join('')}</div></div>`,
    { lui: '/tv/' + i, rong: 1, giu, duoi: xong ? `<div class="cv"><div><b>Đúng ${dung} / ${d.cau.length}</b></div></div><button class="nut phu" data-dich="1">${dich ? 'Ẩn bản dịch' : 'Xem bản dịch'}</button><button class="nut" data-di="/tv/${i}">Xong</button>` : '' })
    app.onLam = e => { const b = e.target.closest('button[data-doan]'); if (b) { const [s, y] = b.dataset.doan.split('|'); chon[s] = o[s][y]; ve(1); return 1 } if (e.target.closest('[data-dich]')) { dich = !dich; ve(1); return 1 } } }
  ve()
}

// ---------- sổ từ
const ngayGon = d => { const x = new Date(d * 864e5 + 432e5); return x.getUTCDate() + '/' + (x.getUTCMonth() + 1) }
function soTu() {
  const ds = Object.entries(S.so).sort((a, b) => a[1].den - b[1].den), han = soDenHan()
  khung('Sổ từ của em', `<h1>Sổ từ của em</h1>${ds.length ? `<p class="mo dan">${ds.length} từ em đã lưu khi đọc. Nhớ đúng thì lâu hơn mới gặp lại, chưa nhớ thì mai gặp lại.</p><div class="the">${ds.map(([k, t]) => `<div class="dong-tu">${loa(t.hien)}<div class="t"><p><b>${esc(t.hien)}</b><span class="ipa">${esc(t.ipa)}</span></p><p>${esc(t.nghia)}</p>${t.cau ? `<p class="mo cau-so">${esc(t.cau)}</p>` : ''}</div><span class="nhan ${t.den <= homNay() ? 'c' : ''}">${t.den <= homNay() ? 'cần ôn' : 'ôn ' + ngayGon(t.den)}</span><button class="nho" data-botu="${esc(k)}" aria-label="Bỏ từ ${esc(t.hien)}">${ic('x')}</button></div>`).join('')}</div>`
    : `<div class="the rong-trang">${cay('buon')}<div><b>Sổ còn trống</b><p class="mo">Khi đọc đoạn văn ở phần Từ vựng, phần luyện hoặc lúc xem lại đề, em chạm vào từ chưa biết rồi bấm Lưu.</p><div class="hangnut"><button class="nut nho" data-di="/doan/0">Mở một đoạn văn</button></div></div></div>`}`,
    { lui: '/tv', duoi: ds.length ? `<div class="day"></div><button class="nut" data-on="1" ${han.length ? '' : 'disabled'}>${han.length ? `Ôn ${Math.min(12, han.length)} từ` : 'Hôm nay chưa có từ cần ôn'}</button>` : '' })
  app.onLam = e => { const b = e.target.closest('[data-botu]'); if (b) { delete S.so[b.dataset.botu]; luu(); soTu(); return 1 } if (e.target.closest('[data-on]')) { onSo(han.slice(0, 12)); return 1 } }
}
function onSo(ds) {
  let i = 0, chon = null, dung = 0, o = null
  const ve = () => { if (i >= ds.length) return khung('Ôn sổ từ', `<div class="the kqtop"><div class="diem">${dung}/${ds.length}</div><div><b>từ em còn nhớ</b><p class="mo">${dung === ds.length ? 'Lần sau sẽ lâu hơn mới gặp lại các từ này.' : 'Từ chưa nhớ sẽ quay lại vào ngày mai.'}</p></div>${cay(netDiem(dung / ds.length))}</div><div class="hangnut"><button class="nut" data-di="/sotu">Về sổ từ</button></div>`, { lui: '/sotu' })
    const [k, t] = ds[i]; o ??= tron([t.nghia, ...tron(D.tu.filter(x => x[4] !== t.nghia && x[1] === x[0])).slice(0, 3).map(x => x[4])]); const ok = chon === t.nghia
    khung('Ôn sổ từ', `<p class="dem"><b>Từ ${i + 1} / ${ds.length}</b></p><div class="thanh"><i style="width:${i / ds.length * 100}%"></i></div><div class="cau"><div class="tu-on">${loa(t.hien)}<p class="chu-tu">${esc(t.hien)}</p></div>${t.cau ? `<p class="mo cau-so">${esc(t.cau)}</p>` : ''}${o.map((x, y) => `<${chon ? 'div' : 'button'} class="lc ${chon ? x === t.nghia ? 'd' : x === chon ? 's' : '' : ''}" data-o="${y}"><b>${'ABCD'[y]}</b><span>${esc(x)}</span></${chon ? 'div' : 'button'}>`).join('')}</div>`,
      { lui: '/sotu', giu: !!chon, kq: chon ? (ok ? 'dung' : 'sai') : '', duoi: chon ? `${coVu(ok, 'Ngày mai em gặp lại từ này.')}<button class="nut" data-tiep="1">Tiếp</button>` : '' })
    const tra = y => { if (chon || o[y] == null) return; chon = o[y]; if (chon === t.nghia) dung++; datLich(S.so, k, chon === t.nghia); luu(); ve() }, tiep = () => { if (!chon) return; i++; chon = o = null; ve() }
    app.onLam = e => { const b = e.target.closest('button[data-o]'); if (b) { tra(+b.dataset.o); return 1 } if (e.target.closest('[data-tiep]')) { tiep(); return 1 } }
    phim = e => { const y = 'ABCD'.indexOf(e.key.toUpperCase()); if (y >= 0 && e.key.length === 1) tra(y); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') tiep() } }
  ve()
}

// ---------- cách làm một dạng câu: các bước, chỗ hay nhầm, làm thử một câu
function cachLam(k) {
  const d = D.dang.find(x => x.k === k), c = CAU.get(d.mau), n = c.nl && NL.get(c.nl), o = doDang(k); let chon = null
  const ve = giu => { khung('Cách làm', `<h1>${DANG[k]}</h1><p class="mo dan">${esc(d.nhan_ra)}</p>
    <div class="the"><h3>Làm theo thứ tự này</h3><ol class="buoc">${d.buoc.map(b => `<li>${esc(b)}</li>`).join('')}</ol></div>
    <div class="the bay"><h3>Chỗ hay nhầm</h3><p>${esc(d.nham)}</p></div>
    <h2>Làm thử một câu theo các bước trên</h2>${n ? `<div class="doi">${nlHtml(n, null, 1)}<div>${cauHtml(c, { chon, hien: !!chon })}</div></div>` : cauHtml(c, { chon, hien: !!chon })}`,
    { lui: '/cd/dang', rong: !!n, giu, duoi: `<div class="day mo">${o.n ? `Em đang đúng ${o.d} / ${o.n} câu dạng này` : ''}</div><button class="nut" data-di="/luyendang/${k}">Luyện dạng này</button>` })
    app.onLam = e => { const b = e.target.closest('button.lc'); if (b) { chon = b.dataset.tl; ve(1); return 1 } } }
  ve()
}
const luyenDang = k => luyen(DANG[k], tron(D.cau.filter(c => c.dang_de === k)).sort((a, b) => (a.nguon === 'cd' ? 0 : 1) - (b.nguon === 'cd' ? 0 : 1) || (S.thay[a.id] || 0) - (S.thay[b.id] || 0)).slice(0, 10), '/dang/' + k)
