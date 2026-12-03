const MISSIONS = [
  {
    id: "search-rescue",
    category: "safety",
    categoryLabel: "구조·안전",
    icon: "🛟",
    title: "수색·구조 및 해양안전",
    summary: "조난 선박과 익수자를 신속히 구조하고, 연안·해수욕장·낚시어선 안전을 관리합니다.",
    details: [
      "해상 조난·충돌·침수 사고 발생 시 24시간 긴급 출동 및 인명 구조",
      "갯벌·방파제·해수욕장 등 연안 위험구역 순찰 및 안전시설 점검",
      "낚시어선·유도선·여객선 등 다중이용선박 안전점검 및 구명조끼 착용 계도",
      "122 해양긴급신고 및 '해로드(海Road)' 앱 기반 실시간 위치 파악·대응"
    ],
    tip: "연안 활동 전 기상특보와 물때를 반드시 확인하고, 구명조끼를 착용하면 사고 위험을 크게 줄일 수 있습니다."
  },
  {
    id: "maritime-security",
    category: "security",
    categoryLabel: "경비·수사",
    icon: "⚓",
    title: "해양경비 및 주권수호",
    summary: "대한민국 영해와 배타적경제수역(EEZ)을 빈틈없이 경비하고 해양 영토를 수호합니다.",
    details: [
      "독도·이어도 등 주요 도서 및 관할 해역 경비함정 상시 배치",
      "불법 조업 외국어선 단속 및 어족자원 보호",
      "국가 중요 해안·항만·해양시설 대테러 및 방호 활동",
      "해상 경계 감시와 유관기관 합동 해상훈련 수행"
    ],
    tip: "불법 어업이나 미확인 선박 등 의심스러운 해상 활동을 목격하면 해양경찰(122)로 제보해 주세요."
  },
  {
    id: "crime-investigation",
    category: "security",
    categoryLabel: "경비·수사",
    icon: "🔍",
    title: "해양범죄 수사 및 치안유지",
    summary: "해상 밀수·밀입국, 마약, 선원 인권침해 등 바다 위 불법 행위를 엄정하게 수사합니다.",
    details: [
      "해상 밀수·밀입국 및 국제성 해양범죄 단속·수사",
      "선박 음주운항, 무면허 운항, 정원 초과 등 해상 교통안전 저해 사범 단속",
      "선내 폭력·임금체불·인권침해 등 해양 종사자 대상 범죄 수사",
      "해양사고 원인 규명을 위한 과학수사 및 감식 지원"
    ],
    tip: "선박 운항 전 음주는 절대 금지되며, 선내 부당대우나 범죄 피해 시 언제든 신고할 수 있습니다."
  },
  {
    id: "pollution-response",
    category: "environment",
    categoryLabel: "환경·관제",
    icon: "🌊",
    title: "해양오염 예방 및 방제",
    summary: "기름·유해물질 유출 사고에 신속히 대응하고 깨끗한 해양환경을 보전합니다.",
    details: [
      "해상 유류·유해액체물질(HNS) 유출 사고 시 방제정·오일펜스 투입 및 방제 작업",
      "선박 폐유·폐기물 불법 배출 감시 및 항만·선박 환경점검",
      "해양오염방제자원봉사단 운영 및 지자체·민간 합동 방제훈련",
      "위성·항공기·드론을 활용한 광역 해양오염 감시"
    ],
    tip: "바다에 기름띠나 의심스러운 폐기물 투기를 발견하면 위치와 함께 122로 신고해 주세요."
  },
  {
    id: "vts-navigation",
    category: "environment",
    categoryLabel: "환경·관제",
    icon: "📡",
    title: "해양교통관제(VTS) 및 안전정보",
    summary: "주요 항만과 연안 해역의 선박 통항을 실시간 관제하여 충돌·좌초 사고를 예방합니다.",
    details: [
      "전국 주요 무역항·연안 해상교통관제센터(VTS) 24시간 운영",
      "선박 간 충돌 위험 경보, 기상특보 및 항행경보 실시간 전파",
      "선박 위치·속력 모니터링을 통한 해상 교통질서 유지",
      "국민 대상 해양기상·안전정보 및 '해로드' 앱 서비스 제공"
    ],
    tip: "소형 선박이나 레저보트도 출항 전 VTS 관제 구역과 항로 정보를 확인하면 안전하게 항해할 수 있습니다."
  },
  {
    id: "cooperation-education",
    category: "safety",
    categoryLabel: "구조·안전",
    icon: "🤝",
    title: "국제협력 및 국민 안전교육",
    summary: "주변국 해양치안기관과 협력하고 국민 대상 수상레저·연안안전 교육을 확대합니다.",
    details: [
      "한·중·일 등 주변국 해양치안기관과 수색구조·불법어업 공동 대응",
      "찾아가는 연안안전교실, 생존수영 및 심폐소생술 교육 운영",
      "수상레저기구 조종면허 시험·안전교육 및 등록 관리",
      "국민 참여형 해양안전 캠페인 및 명예해양감시원 제도 운영"
    ],
    tip: "수상레저 활동 전 조종면허 필요 여부와 기구 안전점검을 꼭 확인하세요."
  }
];

const SAFETY_GUIDES = {
  tidal: {
    title: "갯벌·연안 고립 시 행동요령",
    desc: "갯벌이나 갯바위는 밀물 속도가 매우 빠르므로 고립 시 침착하게 대응해야 합니다.",
    steps: [
      { title: "즉시 122 신고", text: "물이 차오르기 시작하면 지체 없이 122 또는 119에 신고하고 '해로드' 앱으로 위치를 전송하세요." },
      { title: "높은 지대로 이동", text: "무리하게 헤엄쳐 나오려 하지 말고, 주변의 가장 높은 바위나 구조물 위로 올라가 구조를 기다리세요." },
      { title: "체온 유지 및 신호", text: "젖은 옷은 체온을 빠르게 빼앗습니다. 호루라기나 손전등, 밝은 옷으로 구조대에 위치를 알리세요." }
    ]
  },
  vessel: {
    title: "선박 사고(화재·침수) 시 행동요령",
    desc: "선박 내 화재나 침수가 발생하면 승무원의 안내에 따라 신속히 대피해야 합니다.",
    steps: [
      { title: "구명조끼 즉시 착용", text: "사고 발생 즉시 구명조끼를 착용하고, 선박의 비상구와 구명정 위치를 확인하세요." },
      { title: "초기 대응 및 신고", text: "작은 화재는 소화기로 진압을 시도하되, 연기가 심하면 젖은 수건으로 코와 입을 막고 갑판으로 이동하세요." },
      { title: "질서 있는 퇴선", text: "선장의 퇴선 명령이 내려지면 안내에 따라 구명정에 탑승하거나, 바다로 뛰어들 때는 구명조끼를 꼭 잡으세요." }
    ]
  },
  leisure: {
    title: "수상레저 안전수칙",
    desc: "보트, 카약, 서핑 등 수상레저 활동 전 기본 수칙을 지키면 사고를 예방할 수 있습니다.",
    steps: [
      { title: "기상 및 장비 점검", text: "출발 전 풍속·파고 등 해양기상을 확인하고, 구명조끼·통신장비·연료 상태를 점검하세요." },
      { title: "음주 운항 절대 금지", text: "수상레저기구 역시 음주 상태에서 운항하면 법적 처벌 대상이며 대형 사고로 이어집니다." },
      { title: "운항 구역 준수", text: "해수욕장 수영 구역이나 양식장, 선박 항로 주변에서는 속도를 줄이고 안전거리를 유지하세요." }
    ]
  },
  pollution: {
    title: "해양오염 발견 시 신고 방법",
    desc: "기름 유출이나 폐기물 무단 투기를 목격하면 신속한 신고가 피해를 줄이는 핵심입니다.",
    steps: [
      { title: "발견 위치·시간 기록", text: "항구 이름, 해변 명칭, 인근 선박명 등 오염이 발견된 정확한 위치와 시간을 확인하세요." },
      { title: "사진·영상 촬영", text: "안전한 거리에서 기름띠의 범위나 오염원(선박·배출구 등)을 사진이나 영상으로 남겨두면 도움이 됩니다." },
      { title: "122 즉시 제보", text: "해양경찰(122)로 연락해 상황을 알리면 관할 해경서 방제정이 출동하여 신속히 조치합니다." }
    ]
  }
};

const FAQS = [
  {
    q: "바다에서 위급한 상황이 발생했을 때 몇 번으로 신고하나요?",
    a: "해양긴급신고 번호는 122입니다. 119로 신고하셔도 해양경찰 상황실과 연계되어 즉시 출동이 이루어집니다. 스마트폰에 '해로드(海Road)' 앱을 설치해 두시면 버튼 한 번으로 정확한 GPS 위치가 전송됩니다."
  },
  {
    q: "수상레저기구(모터보트, 수상오토바이 등)를 타려면 면허가 필요한가요?",
    a: "동력수상레저기구(추진기관 5마력 이상)를 조종하려면 동력수상레저기구 조종면허가 필요합니다. 무동력 기구(카약, 패들보드 등)는 면허가 필요 없지만 구명조끼 착용 등 안전수칙을 반드시 준수해야 합니다."
  },
  {
    q: "해루질이나 갯벌 체험 전 꼭 확인해야 할 것이 있나요?",
    a: "물때(간조·만조 시간)와 기상특보를 반드시 확인해야 합니다. 야간이나 안개가 짙은 날에는 방향 감각을 잃기 쉬우므로 출입을 자제하고, 구명조끼와 호루라기, 방수팩에 넣은 휴대전화를 지참하세요."
  },
  {
    q: "바다에서 기름띠나 불법 폐기물 투기를 목격하면 어떻게 하나요?",
    a: "안전한 곳에서 위치와 오염 상태를 확인한 뒤 해양경찰(122)로 신고해 주세요. 관할 해양경찰서 방제팀과 방제정이 출동해 오일펜스 설치 및 방제 작업을 진행합니다."
  }
];

const missionsGrid = document.getElementById("missionsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const safetyTabPanel = document.getElementById("safetyTabPanel");
const tabButtons = document.querySelectorAll(".tab-btn");
const faqList = document.getElementById("faqList");

const modal = document.getElementById("missionModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalDetails = document.getElementById("modalDetails");
const modalTip = document.getElementById("modalTip");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.querySelector(".main-nav");

function renderMissions(filter = "all") {
  const filtered = filter === "all"
    ? MISSIONS
    : MISSIONS.filter((item) => item.category === filter);

  missionsGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="mission-card" tabindex="0" data-id="${item.id}" role="button" aria-label="${item.title} 상세 보기">
        <div>
          <div class="mission-icon" aria-hidden="true">${item.icon}</div>
          <span class="mission-category">${item.categoryLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <span class="mission-more">세부 업무 보기 &rarr;</span>
      </article>
    `
    )
    .join("");
}

function openMissionModal(id) {
  const mission = MISSIONS.find((m) => m.id === id);
  if (!mission) return;

  modalCategory.textContent = mission.categoryLabel;
  modalTitle.textContent = `${mission.icon} ${mission.title}`;
  modalSummary.textContent = mission.summary;
  modalDetails.innerHTML = mission.details.map((d) => `<li>${d}</li>`).join("");
  modalTip.textContent = `국민 안내: ${mission.tip}`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeMissionModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function renderSafetyTab(key) {
  const guide = SAFETY_GUIDES[key];
  if (!guide) return;

  safetyTabPanel.innerHTML = `
    <h3>${guide.title}</h3>
    <p style="color: var(--text-muted); margin-top: 4px;">${guide.desc}</p>
    <div class="safety-grid">
      ${guide.steps
        .map(
          (step, idx) => `
        <div class="safety-step">
          <span class="safety-step-num">STEP ${idx + 1}</span>
          <h4>${step.title}</h4>
          <p>${step.text}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderFaqs() {
  faqList.innerHTML = FAQS.map(
    (item, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
        <span>${item.q}</span>
        <span class="faq-toggle" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer">${item.a}</div>
    </div>
  `
  ).join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderMissions(btn.dataset.filter);
  });
});

missionsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".mission-card");
  if (card) openMissionModal(card.dataset.id);
});

missionsGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".mission-card");
    if (card) {
      e.preventDefault();
      openMissionModal(card.dataset.id);
    }
  }
});

modalCloseBtn.addEventListener("click", closeMissionModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeMissionModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeMissionModal();
  }
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderSafetyTab(btn.dataset.tab);
  });
});

faqList.addEventListener("click", (e) => {
  const btn = e.target.closest(".faq-question");
  if (!btn) return;
  const item = btn.closest(".faq-item");
  const isOpen = item.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
});

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

renderMissions("all");
renderSafetyTab("tidal");
renderFaqs();
