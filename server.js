const express = require('express');
const app = express();
app.use(express.json());

// 간단한 메모리 저장용
let records = [];

// 1️⃣ 기록 추가 API (약 복용, 병원 방문)
app.post('/add-record', (req, res) => {
    const { type, date, note } = req.body; // type: "약" 또는 "병원"
    if (!type || !date) return res.status(400).send({ error: "type과 date 필요" });

    // 기록 저장
    const record = { type, date, note };
    records.push(record);

    // 프롬프트: 기록 후 자동 안내 메시지 생성
    let guidance = "";
    if (type === "약") {
        guidance = `약 복용 기록이 추가되었습니다. 오늘 약을 잊지 않고 복용했는지 확인하세요.`;
    } else if (type === "병원") {
        guidance = `병원 방문 기록이 추가되었습니다. 예약 확인과 필요 서류를 챙기세요.`;
    }

    res.send({ message: "기록이 추가되었습니다", record, guidance });
});

// 2️⃣ 기록 조회 API
app.get('/get-records', (req, res) => {
    res.send(records);
});

// 3️⃣ 간단 분석 API (이번 달 약 복용/병원 방문 요약)
app.get('/analysis', (req, res) => {
    const totalMedicine = records.filter(r => r.type === "약").length;
    const totalHospital = records.filter(r => r.type === "병원").length;

    // 프롬프트: 분석 도움 메시지
    const analysisGuidance = `이번 달 총 약 복용 ${totalMedicine}회, 병원 방문 ${totalHospital}회입니다. 건강 관리를 계속 체크하세요.`;

    res.send({
        totalMedicine,
        totalHospital,
        message: analysisGuidance
    });
});

// 4️⃣ 알림 기능 (간단 예시: 매일 오전 9시에 콘솔 출력)
function sendDailyReminder() {
    console.log("💊 오늘 약 복용을 기록할 시간이에요!");
    console.log("🏥 병원 방문 기록도 잊지 마세요!");
}

// 실제 배포 환경에서는 cron, Render cron job 등을 사용 가능
setInterval(sendDailyReminder, 24 * 60 * 60 * 1000); // 24시간마다 반복

// 서버 실행
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
