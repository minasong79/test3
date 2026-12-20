// 샘플 예약 폼: 서버로 전송하지 않고 화면에만 안내를 표시합니다.
document.getElementById('reserveForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = document.getElementById('msg');
  msg.hidden = false;
  msg.textContent = `${f.get('name')}님, ${f.get('people')}명 예약 요청이 접수되었습니다. (샘플)`;
  e.target.reset();
});
