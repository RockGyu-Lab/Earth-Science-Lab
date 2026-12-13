// 지질 시대 짝 맞추기 — 카드 자료 (16종 × 4장 = 64장)
// 내용은 학생 자료 '지질시대_카드_내용최종'과 글자 하나까지 같게 둡니다. 고칠 때는 학생 자료도 함께 고칩니다.
// 시대(era)는 그 생물이 '가장 번성했던 시대'입니다.
// 카드 번호: 종류 순서(시대 0, 이름 1, 특징 2, 사진 3) × 16 + 생물 순서(0~15)
//   예) 삼엽충(3)의 특징 카드 = 2 × 16 + 3 = 35
// 시대 카드는 같은 시대끼리 바꿔 써도 되므로, 채점은 시대 카드의 '시대'만 비교합니다.

export const ERAS = [
  { ko: '선캄브리아 시대', en: 'Precambrian' },
  { ko: '고생대', en: 'Paleozoic Era' },
  { ko: '중생대', en: 'Mesozoic Era' },
  { ko: '신생대', en: 'Cenozoic Era' },
];

export const KINDS = [
  { key: 'e', ko: '시대' },
  { key: 'n', ko: '이름' },
  { key: 'f', ko: '특징' },
  { key: 'p', ko: '사진' },
];

// img: Geotime/img/ 안의 사진 파일 이름. 파일이 없으면 '사진 준비 중' 칸으로 보입니다.
export const SPECIES = [
  { ko: '남세균', en: 'Cyanobacteria', era: 0, img: 'cyanobacteria.jpg', f: [
    '▪선캄브리아 시대에 출현하여 번성, 현재까지 생존',
    '▪광합성을 하는 단세포 생물(세균)',
    '▪지구 대기에 산소를 공급',
    ' → 오존층 형성에 기여',
    '▪일부는 바위에 붙어 살면서 점액질을 분비하여 스트로마톨라이트를 형성' ] },
  { ko: '스트로마톨라이트', en: 'Stromatolite', era: 0, img: 'stromatolite.jpg', f: [
    '▪선캄브리아 시대를 대표하는 가장 오래된 생물 활동의 흔적 중 하나(약 35억 년 전부터 산출)',
    '▪남세균이 만든 층상 퇴적 구조를 지닌 화석',
    '▪남세균이 분비한 끈적한 점액질에 모래, 석회질 앙금 등의 퇴적물 입자가 붙어 켜켜이 쌓이면서 형성 → 나무의 나이테처럼 보이는 층 구조를 만듦',
    '▪현재 호주의 샤크만 등에서 지금도 형성' ] },
  { ko: '에디아카라 동물군', en: 'Ediacaran Fauna', era: 0, img: 'ediacaran.jpg', f: [
    '▪선캄브리아 시대 말기에만 나타나는 얕은 바다 해저에 서식했던 다세포 생물',
    '▪호주 남부 에디아카라 언덕에서 발견되어 이름이 붙음',
    '▪껍데기나 뼈가 없는 연체성 조직으로 구성',
    '▪대부분 편평하거나 원형, 나뭇잎 모양의 형태를 띠고, 표면적이 넓은 구조를 가짐',
    '▪몸 표면을 통해 유기물을 직접 흡수했을 것으로 추정',
    ' → 뚜렷한 포식 흔적이 발견되지 않음',
    '▪대표 생물: Dickinsonia, Tribrachidium' ] },
  { ko: '삼엽충', en: 'Trilobite', era: 1, img: 'trilobite.jpg', f: [
    '▪고생대에 출현 & 번성, 고생대 말에 멸종',
    '▪해저를 기어다니며 살았던 해양 절지동물',
    '▪1개의 축엽과 2개의 측엽을 가짐(엽이 3개)',
    '▪방해석(탄산칼슘)의 껍데기를 가짐',
    '▪탈피하면서 성장, 위험할 때 몸을 공처럼 말아서 방어',
    '▪방해석으로 이루어진 정교한 눈을 가짐',
    '▪청소 동물, 여과 섭식자, 포식자' ] },
  { ko: '완족류', en: 'Brachiopod', era: 1, img: 'brachiopod.jpg', f: [
    '▪고생대 초기에 크게 번성, 현재까지 일부가 생존',
    '▪바닥에 부착하며 살았던 해양 무척추동물',
    '▪겉모습은 조개와 비슷하지만, 각 껍데기가 좌우 대칭임(조개는 두 껍데기가 서로 대칭)',
    '▪촉수관을 이용해 물속의 미세한 유기물과 플랑크톤을 걸러 먹는 여과 섭식자' ] },
  { ko: '산호', en: 'Coral', era: 1, img: 'coral.jpg', f: [
    '▪고생대 오르도비스기에 출현, 실루리아기에서 데본기 사이에 크게 번성한 종(판상, 사방 산호)은 사라졌으나 중생대에 등장한 육방산호는 현재까지 생존',
    '▪얕고 따뜻한 바다의 바닥이나 바위에 부착하여 살아가는 해양 무척추동물',
    '▪탄산칼슘(석회질) 골격을 형성하여 산호초를 조성',
    '▪촉수를 이용해 포식 & 조류와 공생하며 영양분 얻음' ] },
  { ko: '갑주어', en: 'Ostracoderm', era: 1, img: 'ostracoderm.jpg', f: [
    '▪고생대 오르도비스기에 출현, 실루리아기에서 데본기에 번성 후 멸종',
    '▪얕은 바다와 민물에 서식했던 초기 어류로, 몸 앞부분이 단단한 골질판(갑옷 형태의 뼈)으로 둘러싸여 있음',
    '▪턱이 없는 무악어류로, 바닥의 진흙과 유기물 등을 입으로 빨아들여 걸러 먹음' ] },
  { ko: '양서류', en: 'Amphibian', era: 1, img: 'amphibian.jpg', f: [
    '▪고생대 출현 & 번성, 현재까지 생존',
    '▪물에서 육상 환경으로 진출한 초기 척추동물',
    '▪어류로부터 진화(지느러미가 다리로 발달)',
    '▪어린 시기에는 아가미로 호흡, 성체가 되면 폐와 피부 호흡 → 물과 육지 환경에 모두 서식 가능하지만 물을 완전히 벗어날 수는 없음',
    '▪물속에 껍질이 없는 알을 낳음' ] },
  { ko: '양치식물', en: 'Fern', era: 1, img: 'fern.jpg', f: [
    '▪고생대에 출현 & 번성, 현재까지 생존',
    '▪온난하고 습윤한 환경에서 서식',
    '▪포자를 이용하여 번식',
    ' → 수정 과정에서 물이 필수적임',
    ' → 습한 환경에서 서식',
    '▪고생대 석탄기에 대규모로 매몰되어 전 세계에 다량의 석탄을 형성' ] },
  { ko: '암모나이트', en: 'Ammonite', era: 2, img: 'ammonite.jpg', f: [
    '▪중생대 출현 & 번성, 중생대 말에 멸종',
    '▪해양 연체동물(두족류)로 중생대의 표준화석',
    '▪나선형으로 말린 탄산칼슘 재질의 단단한 껍데기(외각)를 가짐',
    '▪껍데기 내부에 공기의 양을 조절하여 유영하거나 부유 생활을 함',
    '▪촉수를 이용해 작은 어류, 갑각류 등을 잡아먹는 해양 포식자' ] },
  { ko: '공룡', en: 'Dinosaur', era: 2, img: 'dinosaur.jpg', f: [
    '▪중생대 출현 & 번성, 중생대 말에 멸종',
    '▪육상을 지배했던 파충류, 중생대의 표준화석',
    '▪다리가 몸 바로 아래로 곧게 뻗은 직립 자세',
    ' → 뛰어난 이동성',
    '▪골반 구조에 따라 용반목, 조반목으로 분류',
    '▪일부 공룡은 깃털을 지녔고, 조류로 진화',
    '▪종에 따라 식성이 뚜렷하게 나뉨(초식, 육식)' ] },
  { ko: '시조새', en: 'Archaeopteryx', era: 2, img: 'archaeopteryx.jpg', f: [
    '▪중생대 쥐라기 후기에 출현 & 멸종',
    '▪수각류 공룡과 조류(새)의 특징을 모두 가진 진화의 중간 단계의 생물로, 조류의 기원을 보여 줌',
    '▪비행을 위한 깃털을 가지고 있고, 날개를 이용하여 짧은 거리를 활공하거나 날 수 있었음',
    '▪부리에 이빨이 있고, 날개 끝에 갈고리 발톱이 있음' ] },
  { ko: '겉씨식물', en: 'Gymnosperm', era: 2, img: 'gymnosperm.jpg', f: [
    '▪고생대 후기 출현, 중생대 번성, 현재까지 생존',
    '▪중생대 온난 건조한 육상 환경에서 대규모 숲을 이루며 번성한 식물',
    '▪씨방이 없어 씨가 표면에 노출되어 있음',
    '▪수분 과정에서 물 대신 바람을 이용하는 방식을 도입(풍매화)하여 건조한 육상 환경에 잘 적응함',
    '▪대표 식물: 소철, 은행나무' ] },
  { ko: '화폐석', en: 'Nummulite', era: 3, img: 'nummulite.jpg', f: [
    '▪신생대에 얕고 따뜻한 바다 밑에 서식했던 대형 단세포 생물(유공충류)',
    '▪신생대 고진기, 신진기의 표준화석',
    '▪단세포 생물이지만 매우 큼(수 cm)',
    '▪동전(화폐)처럼 납작하고 둥근 형태의 석회질 껍데기를 가짐',
    '▪껍데기의 작은 구멍을 통해 위족(가짜 발)을 내밀어 미세한 플랑크톤이나 유기물을 섭취' ] },
  { ko: '매머드', en: 'Mammoth', era: 3, img: 'mammoth.jpg', f: [
    '▪신생대 제4기에 추운 빙기의 환경에서 서식한 포유류(장비목-코가 긴 동물류)',
    '▪신생대 제4기의 표준화석',
    '▪긴 털과 두꺼운 피하 지방층',
    ' → 추운 환경에 특화된 신체 구조',
    '▪거대한 체구를 유지하기 위해 풀, 관목 등을 하루에 대량으로 섭취하는 초식 동물' ] },
  { ko: '속씨식물', en: 'Angiosperm', era: 3, img: 'angiosperm.jpg', f: [
    '▪중생대에 출현, 신생대에 가장 번성',
    '▪현재 식물계 대부분을 차지',
    '▪씨방이 발달하여 씨가 열매 속에 싸여 있음',
    '▪많은 속씨식물은 꽃을 피우고 꿀을 분비하여 곤충을 통해 수분을 함(충매화) → 곤충과 공진화',
    '▪대표 식물: 참나무, 단풍나무' ] },
];

export const N = SPECIES.length;          // 16
export const TOTAL = N * KINDS.length;    // 64

export const kindOf = id => Math.floor(id / N);   // 0 시대, 1 이름, 2 특징, 3 사진
export const spOf = id => id % N;

// 고른 4장이 한 짝인지 판정합니다. 맞으면 생물 번호, 틀리면 -1
export function judge(ids) {
  if (!Array.isArray(ids) || ids.length !== 4) return -1;
  const by = [];
  for (const id of ids) {
    if (!Number.isInteger(id) || id < 0 || id >= TOTAL) return -1;
    const k = kindOf(id);
    if (by[k] !== undefined) return -1;   // 같은 종류를 두 장 고름
    by[k] = id;
  }
  if (by.some(v => v === undefined) || by.length !== 4) return -1;
  const s = spOf(by[1]);
  if (spOf(by[2]) !== s || spOf(by[3]) !== s) return -1;   // 이름·특징·사진은 같은 생물
  if (SPECIES[spOf(by[0])].era !== SPECIES[s].era) return -1; // 시대 카드는 시대만 같으면 됨
  return s;
}

// 카드 한 장의 HTML. opts.big: 크게 보기용
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function cardInner(id, base = './img/') {
  const k = kindOf(id), sp = SPECIES[spOf(id)];
  if (k === 0) { const e = ERAS[sp.era]; return `<b class="ko">${e.ko}</b><span class="en">${e.en}</span>`; }
  if (k === 1) return `<b class="ko">${sp.ko}</b><span class="en">${sp.en}</span>`;
  if (k === 2) return `<div class="ft">${sp.f.map(l => `<span${l.startsWith(' →') ? ' class="ar"' : ''}>${esc(l.trim())}</span>`).join('')}</div>`;
  return `<img src="${base}${sp.img}" alt="" loading="lazy" draggable="false"><span class="ph" aria-hidden="true">사진 준비 중<br>${sp.ko}</span>`;
}
// 화면 낭독기용 이름(사진 카드는 생물 이름을 말하지 않음)
export function cardLabel(id) {
  const k = kindOf(id), sp = SPECIES[spOf(id)];
  if (k === 0) return `시대 카드: ${ERAS[sp.era].ko}`;
  if (k === 1) return `이름 카드: ${sp.ko}`;
  if (k === 2) return `특징 카드: ${sp.f.join(' ').replace(/▪/g, '')}`;
  return `사진 카드 ${id - 3 * N + 1}번`;
}

// 섞인 카드 순서: 종류마다 16장을 따로 섞어, 매회 종류별로 한 장씩 엽니다.
export function newDeck() {
  const deck = {};
  KINDS.forEach((kd, k) => {
    const a = Array.from({ length: N }, (_, i) => k * N + i);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    deck[kd.key] = a;
  });
  return deck;
}
