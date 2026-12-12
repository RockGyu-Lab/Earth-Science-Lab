/* Firebase 연결 설정값 (실시간 데이터베이스: 싱가포르 asia-southeast1)
   이 값은 비밀번호가 아니라 '어느 Firebase 프로젝트에 연결할지'를 알려 주는 주소입니다.
   웹페이지에 공개되어도 되며, 실제 접근은 Firebase 보안 규칙(database.rules.json)이 막습니다.
   게임 화면에서는 다음처럼 불러 씁니다.
     import { firebaseConfig } from '../firebase-config.js'; */
export const firebaseConfig = {
  apiKey: "AIzaSyDoP5amvKYl5noOaevqapY-oCusRLeTnAE",
  authDomain: "earth-science-lab.firebaseapp.com",
  databaseURL: "https://earth-science-lab-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "earth-science-lab",
  storageBucket: "earth-science-lab.firebasestorage.app",
  messagingSenderId: "234672682513",
  appId: "1:234672682513:web:3e4763f997de82897a63b0"
};
