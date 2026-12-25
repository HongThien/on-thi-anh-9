/* Việc hàng ngày: bài ôn tập 20 câu máy chọn theo chỗ em sai nhiều + 10 từ. Luật: spec-anh-luyen-de.md §4.1. Nạp TRƯỚC app.js.
   S.ngay = bài của hôm nay (soạn một lần, làm dở thì làm tiếp) · S.nhat[ngày] = { bai: số câu đúng, tu: 1 } là sổ các ngày đã học. */
const MOI_NGAY = { cau: 20, tu: 10, tuCu: 5 }
// câu của đề chưa nộp thì không đưa vào, để đề còn nguyên khi em làm
const duocHoi = () => { const kin = new Set(D.de.filter(d => !S.de[d.id]?.nop).flatMap(d => d.cau)); return c => !kin.has(c.id) && soNgay(S.thay[c.id] || 0) < homNay() }
const phanYeu = () => HOC.map(d => ({ ma: d.ma, o: tt(d.ma) })).filter(x => x.o.n && x.o.p < .8).sort((a, b) => (b.o.n - b.o.d) - (a.o.n - a.o.d) || a.o.p - b.o.p).map(x => x.ma)

function soanCau() {
  const duoc = duocHoi(), lay = [], co = new Set(), phan = {}
  const cauCua = m => tron((KHO_DIEM.get(m) || []).filter(duoc)).sort(cuTruoc)
  const nhan = (c, tran = 3) => { if (lay.length >= MOI_NGAY.cau || co.has(c.id) || (phan[c.diem] || 0) >= tran) return 0; co.add(c.id); phan[c.diem] = (phan[c.diem] || 0) + 1; lay.push(c); return 1 }
  // lượt vòng: mỗi phần một câu rồi mới tới câu thứ hai của phần đầu
  const vongQua = (mas, can, moiPhan = 3) => { const xo = mas.map(cauCua); for (let v = 0; v < moiPhan && can > 0; v++) for (const x of xo) if (can > 0 && x[v]) can -= nhan(x[v]) }
  let sai = 5; for (const id of saiTheo().filter(id => !S.sai[id].lai).sort((a, b) => S.sai[b].n - S.sai[a].n)) if (sai > 0 && duoc(CAU.get(id))) sai -= nhan(CAU.get(id), 2)
  const yeu = phanYeu(), moi = [...D.chuyen_de].flatMap((c, i) => c.diem.map((m, k) => ({ m, k, i }))).sort((a, b) => a.k - b.k || a.i - b.i).map(x => x.m).filter(m => !S.diem[m])
  vongQua(yeu, 10); vongQua(denOn(), 3, 1); vongQua(moi, 2, 1)
  // chưa đủ 20: dạng câu đang yếu, phần cùng chuyên đề với phần yếu, phần chưa gặp, rồi câu lâu chưa làm
  const dangYeu = new Set(D.dang.filter(d => doDang(d.k).n && doDang(d.k).p < .8).map(d => d.k)), cdYeu = new Set(yeu.map(m => DIEM.get(m).cd))
  const con = tron(D.cau.filter(duoc)).sort(cuTruoc)
  for (const dk of [c => dangYeu.has(c.dang_de) || cdYeu.has(DIEM.get(c.diem)?.cd), c => !S.diem[c.diem], () => 1]) for (const c of con) if (dk(c)) nhan(c)
  for (const c of con) nhan(c, 9)
  // câu chung một đoạn văn đứng cạnh nhau
  const cum = new Map(); for (const c of lay) { const k = c.nl || c.id; cum.set(k, [...(cum.get(k) || []), c]) }
  return tron([...cum.values()]).flatMap(x => x.sort((a, b) => (a.vt || 0) - (b.vt || 0))).map(c => c.id)
}
function soanTu() {
  // chủ đề đang học dở đi trước, rồi lần lượt các chủ đề chưa học
  const cd = D.tv.map((t, i) => ({ i, n: thuoc(t.muc) })).sort((a, b) => (b.n > 0 && b.n < 16) - (a.n > 0 && a.n < 16) || a.i - b.i)
  const moi = cd.flatMap(x => D.tv[x.i].muc).filter(m => !S.cum[m.k]).slice(0, MOI_NGAY.tu), cu = denHan([...TU.values()].map(x => x.m)).sort((a, b) => S.cum[a.k].den - S.cum[b.k].den)
  return { moi: moi.map(m => m.k), cu: cu.slice(0, moi.length ? MOI_NGAY.tuCu : MOI_NGAY.tu).map(m => m.k), xong: [] }
}
const ngayHoc = () => { if (S.ngay?.ngay !== homNay()) { S.ngay = { ngay: homNay(), cau: soanCau(), tl: {}, tu: soanTu() }; luu() } return S.ngay }
const nhatNay = () => S.nhat[homNay()] || {}, duNgay = n => S.nhat[n]?.bai != null && !!S.nhat[n]?.tu
const ghiNhat = o => { S.nhat[homNay()] = { ...nhatNay(), ...o }; luu() }
// số ngày liền: hôm nay chưa xong thì chưa cắt chuỗi
const chuoi = () => { let n = 0, d = homNay(); if (!duNgay(d)) d--; while (duNgay(d)) { n++; d-- } return n }
// từ mới em tự học ở màn chủ đề trong ngày cũng tính là xong
const tuXongRoi = (g, k) => g.tu.xong.includes(k) || (g.tu.moi.includes(k) && !!S.cum[k])
const viecNgay = () => { const g = ngayHoc(), da = Object.keys(g.tl).length, tuCan = [...g.tu.moi, ...g.tu.cu], tuDa = tuCan.filter(k => tuXongRoi(g, k)).length; if (tuDa === tuCan.length && !nhatNay().tu) ghiNhat({ tu: 1 }); return { g, da, tong: g.cau.length, bai: nhatNay().bai != null, tuDa, tuTong: tuCan.length, soMoi: g.tu.moi.length, tu: !!nhatNay().tu } }

// ---------- khối "Hàng ngày" ở trang chính
const tuanNay = () => { const h = homNay(), t = (new Date(nay()).getDay() + 6) % 7; return Array.from({ length: 7 }, (_, i) => ({ n: h - t + i, ten: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i] })) }
const bayNgay = () => `<div class="bay-ngay">${tuanNay().map(({ n, ten }) => { const x = S.nhat[n] || {}, k = (x.bai != null) + !!x.tu; return `<span class="${n === homNay() ? 'nay' : n > homNay() ? 'sau' : ''}" title="${['chưa học', 'xong một việc', 'xong cả hai việc'][k]}">${cay(['trong', 'buon', 'vui'][k])}<b>${ten}</b></span>` }).join('')}</div>`
function khoiNgay() {
  const v = viecNgay(), c = chuoi(), o = (h, mau, icon, ten, mo, xong, da, tong, nut) => `<button class="viec ${xong ? 'xong' : ''}" data-di="${h}" style="--n:${mau[0]};--c:${mau[1]}">${xong ? `<span class="hinh ok">${ic('tich')}</span>` : da ? vong(da / tong, da + '/' + tong, mau[2]) : `<span class="hinh">${ic(icon)}</span>`}<span class="t"><b>${ten}</b><span class="mo">${mo}</span></span><span class="nut nho ${xong ? 'xong' : 'phu'}">${nut}</span></button>`
  return `<section class="hang-ngay"><div class="hai-viec"><h2>Việc hàng ngày</h2>${o('/ngay', ['#e4ecf7', '#4865a3', '#7f9acb'], 'de', `Bài ôn tập ${v.tong} câu`, v.bai ? `Đúng ${nhatNay().bai} / ${v.tong} câu` : Object.keys(S.diem).length ? 'Máy chọn từ những phần em hay sai' : 'Mỗi ngày một bài, máy chọn sẵn cho em', v.bai, v.da, v.tong, v.bai ? 'Xem lại' : v.da ? 'Làm tiếp' : 'Làm bài')}
    ${o(v.tu ? '/tv' : '/tungay', ['#ebe7f5', '#63519a', '#a497cf'], 'so', v.soMoi ? `Học ${v.soMoi} từ` : `Ôn ${v.tuTong} từ`, v.tu ? 'Đã xong hôm nay' : v.soMoi ? (v.g.tu.cu.length ? `Từ mới, kèm ôn ${v.g.tu.cu.length} từ cũ` : esc(D.tv[TU.get(v.g.tu.moi[0]).i].ten)) : 'Các từ đến ngày ôn lại', v.tu, v.tuDa, v.tuTong, v.tu ? 'Từ vựng' : v.tuDa ? 'Học tiếp' : 'Học từ')}</div>
  <div class="tuan"><h2>Tuần này</h2><div class="the">${bayNgay()}<p class="mo">${c ? `<b>${c} ngày liền</b> xong cả hai việc.` : 'Xong cả hai việc thì chậu cây của ngày đó ra hoa.'}</p></div></div></section>`
}

// ---------- bài ôn tập
function baiNgay() {
  const g = ngayHoc(), n = g.cau.length; let i = g.cau.findIndex(id => !g.tl[id]), chon = null
  if (i < 0) { if (nhatNay().bai == null) xongBai(); return ketNgay() }
  const ve = () => { const c = CAU.get(g.cau[i]), nl = c.nl && NL.get(c.nl), hien = chon != null, h = cauHtml(c, { chon, hien, diem: hien }), ok = chon === c.dap_an, cuoi = i === n - 1
    khung('Bài ôn tập hôm nay', `<p class="dem"><b>Câu ${i + 1} / ${n}</b>${S.sai[c.id] && !hien ? '<span class="nhan c">câu em từng sai</span>' : ''}</p><div class="thanh"><i style="width:${(i + hien) / n * 100}%"></i></div>${nl ? `<div class="doi">${nlHtml(nl, null, 1)}<div>${h}</div></div>` : h}`,
      { lui: '/', rong: !!nl, giu: hien, kq: hien ? (ok ? 'dung' : 'sai') : '', duoi: hien ? `${coVu(ok, 'Đọc lời giải rồi đi tiếp. Mấy hôm nữa em gặp lại phần này.')}<button class="nut" data-tiep="1">${cuoi ? 'Xem kết quả' : 'Câu tiếp'}</button>` : '' })
    const tra = k => { if (chon != null) return; chon = k; g.tl[c.id] = k; ghi(c, k === c.dap_an); if (cuoi) xongBai(); ve() }
    const tiep = () => { if (chon == null) return; chon = null; i++; i < n ? ve() : ketNgay() }
    app.onLam = e => { const lc = e.target.closest('button.lc'); if (lc) { tra(lc.dataset.tl); return 1 } if (e.target.closest('[data-tiep]')) { tiep(); return 1 } }
    phim = e => { const k = e.key.toUpperCase(); if (k.length === 1 && 'ABCD'.includes(k)) tra(k); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') tiep() } }
  ve()
}
const dungNgay = g => g.cau.filter(id => g.tl[id] === CAU.get(id).dap_an).length
function xongBai() { const g = S.ngay, p = {}; for (const id of g.cau) { const c = CAU.get(id); if (DIEM.get(c.diem)?.cd >= 0) p[c.diem] = (p[c.diem] ?? true) && g.tl[id] === c.dap_an } for (const m in p) datLich(S.lich, m, p[m]); ghiNhat({ bai: dungNgay(g) }) }
function ketNgay() {
  const g = S.ngay, d = dungNgay(g), n = g.cau.length, v = viecNgay(), sai = g.cau.filter(id => g.tl[id] !== CAU.get(id).dap_an), phan = [...new Set(sai.map(id => CAU.get(id).diem))]
  khung('Bài ôn tập hôm nay', `<div class="the kqtop">${vong(d / n, d + '/' + n, mauP(d / n))}<div><h1>Xong bài ôn tập hôm nay</h1><p class="mo">${sai.length ? `Em sai ${sai.length} câu ở ${phan.length} phần. Các phần đó sẽ quay lại trong bài những ngày tới.` : 'Em đúng hết. Bài ngày mai sẽ chuyển sang phần khác.'}</p></div>${cay(netDiem(d / n))}</div>
  ${v.tu ? xongNgay() : `<button class="ngang-o" data-di="/tungay" style="--n:#ebe7f5;--c:#63519a"><span class="hinh">${ic('so')}</span><span class="t"><b>Còn ${v.soMoi ? v.soMoi + ' từ mới' : v.tuTong + ' từ cần ôn'} hôm nay</b><span class="mo">Học xong là đủ việc của ngày</span></span><span class="nut nho">Học từ</span></button>`}
  ${sai.length ? `<h2>Xem lại ${sai.length} câu sai</h2>${sai.map(id => { const c = CAU.get(id); return `<details class="the cau-gap"><summary><span class="t"><b>${esc(catTu(chuCau(c), 110))}</b><span class="mo">${DANG[c.dang_de]} · ${esc(DIEM.get(c.diem).ten)}</span></span></summary>${c.nl ? nlHtml(NL.get(c.nl), null, 1) : ''}${cauHtml(c, { chon: g.tl[id], hien: 1 })}</details>` }).join('')}` : ''}`, { lui: '/' })
}
const xongNgay = () => { const c = chuoi(); return `<div class="the xong-ngay">${cay('vui')}<div><b>Xong việc hôm nay</b><p class="mo">${c > 1 ? `Em đã học ${c} ngày liền. ` : ''}Còn thời gian thì em làm thêm một đề, không thì nghỉ thôi, mai học tiếp.</p><div class="hangnut"><button class="nut phu nho" data-di="/de">Luyện đề</button><button class="nut phu nho" data-di="/">Về trang chính</button></div></div></div>` }

// ---------- 10 từ
function tuNgay() {
  const g = ngayHoc(), con = k => !tuXongRoi(g, k), ds = [...g.tu.moi, ...g.tu.cu].filter(con).map(k => TU.get(k).m)
  if (!ds.length) { if (!nhatNay().tu) ghiNhat({ tu: 1 }); return di('/tv') }
  hocCum(g.tu.moi.length ? 'Từ mới hôm nay' : 'Ôn từ hôm nay', ds, '/', false, null, { cu: new Set(g.tu.cu), xongMot: m => { g.tu.xong.push(m.k); if (![...g.tu.moi, ...g.tu.cu].some(con)) ghiNhat({ tu: 1 }) }, ket: () => nhatNay().bai != null ? xongNgay() : `<button class="ngang-o" data-di="/ngay" style="--n:#e4ecf7;--c:#4865a3"><span class="hinh">${ic('de')}</span><span class="t"><b>Còn bài ôn tập hôm nay</b><span class="mo">${g.cau.length} câu từ những phần em hay sai</span></span><span class="nut nho">Làm bài</span></button>` })
}
