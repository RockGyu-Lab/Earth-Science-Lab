// 지질 시대 짝 맞추기 — Firebase 연결(진행자 화면·조 화면 공통)
import { firebaseConfig } from '../firebase-config.js';

const V = '13.5.0';
const SDK = `https://www.gstatic.com/firebasejs/${V}/`;

// 시험용: 주소 끝에 ?emu=1 을 붙이면 이 컴퓨터의 Firebase 에뮬레이터에 연결합니다(실제 수업 자료에는 영향 없음).
const EMU = new URLSearchParams(location.search).has('emu');

export let db, auth, uid, F;
let offset = 0;
export const now = () => Date.now() + offset;   // 서버 시각(ms)

export async function connect() {
  const [appM, authM, dbM] = await Promise.all([
    import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-database.js')]);
  F = { ...dbM };
  const app = appM.initializeApp(firebaseConfig);
  auth = authM.getAuth(app);
  db = dbM.getDatabase(app);
  if (EMU) {
    authM.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    dbM.connectDatabaseEmulator(db, '127.0.0.1', 9000);
  }
  // 익명 로그인: 이 기기(브라우저)에 같은 번호가 남아 있어 새로 고쳐도 같은 조로 이어집니다.
  // 먼저 이 기기에 저장된 로그인을 불러온 뒤, 없을 때만 새로 로그인합니다(새로 고쳐도 같은 번호).
  await auth.authStateReady();
  if (!auth.currentUser) await authM.signInAnonymously(auth);
  uid = auth.currentUser.uid;
  dbM.onValue(dbM.ref(db, '.info/serverTimeOffset'), s => { offset = s.val() || 0; });
  return { db, uid };
}

export const r = path => F.ref(db, path);
export const TS = () => F.serverTimestamp();

// 연결이 끊겼는지 알려 주는 표시
export function watchConnection(el) {
  F.onValue(r('.info/connected'), s => { el.hidden = !!s.val(); });
}

// 초를 '0:25'처럼
export const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
