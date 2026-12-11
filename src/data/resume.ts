// 이력서 데이터 — 추후 Supabase 테이블로 옮기기 쉽게 한 파일에 분리
export const resumeData = {
  name: "김성덕",
  nameEn: "Sung-Deok Kim",
  title: "Principal Cloud Specialist",
  subtitle: "Technical Account Manager Candidate",
  location: "서울, 대한민국",
  email: "[이메일 주소]",
  phone: "[전화번호]",
  linkedin: "linkedin.com/in/sungdeok-kim",

  // Executive Profile — 2개 문단 + Approach 한 줄
  summary: `30년+ ICT 경력(1996.01 입사~현재)의 클라우드 플랫폼 전문가. Samsung SDS·삼성네트웍스·유니텔주식회사에서 프로젝트 관리, PMO, 서비스·솔루션 개발, 연구개발 및 기술 기획을 수행했습니다. Samsung Cloud Platform(SCP) 개발 리더로서 CMP 자체 개발과 IaaS/PaaS·Kubernetes·클라우드 상품 개발을 이끌었고, Ansible/AWX 자동화와 VMware·OpenStack 기반 자체 클라우드 개발 경험을 보유하고 있습니다.

통신 빌링에서 출발해 RFID/USN·위치추적 솔루션, 오픈소스·PostgreSQL·빅데이터 전환을 거쳐 클라우드 플랫폼 내재화까지, 시기마다 새로운 기술 영역을 직접 개발해 왔습니다. 정보관리기술사·수석감리원·PMP 등 전문 자격과 특허 공보 31건(국내 출원 21건·해외·국제 문헌 10건), 10회 이상의 기고 경험을 바탕으로 기술과 기획을 연결합니다.`,
  approach:
    "클라우드와 AI를 기술 도입 자체가 아닌 운영 효율과 기술 내재화의 수단으로 보고, 자동화·표준화·벤더 종속 완화 관점에서 설계와 도입을 판단합니다.",

  stats: [
    { value: "30+", label: "Years in ICT (1996~)" },
    { value: "31", label: "Patent Publications (KR 21 · Global 10)" },
    { value: "10+", label: "Publications & Contributions" },
    { value: "40+", label: "Major Projects" },
    { value: "6", label: "Core Certifications" },
    { value: "10+", label: "Years on Cloud (2016~)" },
  ],

  competencies: [
    { title: "Cloud Platform Leadership", desc: "Samsung Cloud Platform(SCP) 개발 리더로서 SCP CMP 자체 개발, IaaS/PaaS 플랫폼 및 클라우드 상품 개발을 주도.", aud: ["cloud-tam", "solution-architect", "rnd"] },
    { title: "Cloud Architecture", desc: "Kubernetes, OpenStack, VMware 기반 자체 클라우드와 IaaS·PaaS·SaaS의 엔드투엔드 설계 및 내재화.", aud: ["cloud-tam", "solution-architect", "rnd"] },
    { title: "DevOps & Automation", desc: "Ansible, AWX, Container, CI/CD, GitOps를 활용한 클라우드 자동화와 운영 효율화.", aud: ["cloud-tam", "solution-architect", "rnd"] },
    { title: "Project Management & PMO", desc: "프로젝트 관리와 PMO를 통한 일정·품질·리스크·이해관계자 관리 및 개발 조직 조율.", aud: ["pm-strategy", "cloud-tam", "solution-architect"] },
    { title: "Service & Solution R&D", desc: "서비스 개발, 솔루션 개발, 연구개발 전 과정을 아우르는 기획·구현·검증 역량.", aud: ["rnd", "solution-architect", "pm-strategy"] },
    { title: "Technical Account Management", desc: "엔터프라이즈 고객 기술 파트너로서 RCA, SLA 관리, 솔루션 자문 수행.", aud: ["cloud-tam"] },
    { title: "Technology Planning & Strategy", desc: "기술 기획, 기술 로드맵 개발, 솔루션 기획, IT 거버넌스 및 경영혁신 마스터플랜 수립.", aud: ["pm-strategy", "solution-architect"] },
    { title: "Incident & RCA", desc: "성능 이슈 분석, 근본 원인 분석, 인시던트 관리 및 안정화 프로세스 구축.", aud: ["cloud-tam"] },
    { title: "Open Source & Data", desc: "오픈소스SW 솔루션 개발, PostgreSQL 내재화, 빅데이터·Hadoop·MapReduce·NoSQL 기반 분석.", aud: ["rnd", "solution-architect", "pm-strategy"] },
  ],

  currentRole: {
    company: "Samsung SDS",
    role: "Principal Cloud Engineer",
    sub: "Cloud Technical Lead · Technical Account Manager 역할 수행",
    period: "2018.01 — 현재 (8년+)",
    location: "서울, 대한민국",
    responsibilities: [
      "Samsung Cloud Platform(SCP) 개발 리더 및 SCP CMP(Cloud Management Platform) 자체 개발",
      "IaaS/PaaS 플랫폼, Kubernetes(K8s) 기반 서비스 및 클라우드 상품 개발",
      "Ansible/AWX 기반 클라우드 자동화 및 배포·구성 변경 체계 구축",
      "VMware·OpenStack 기반 자체 클라우드 개발 (2016년~현재)",
      "프로젝트 관리·PMO·서비스/솔루션 개발·연구개발·기술 기획 수행",
      "성능 이슈 분석·근본 원인 분석(RCA) 및 인시던트 관리",
      "엔지니어 팀과 고객 간 기술 중재 및 Issue Resolution 주도",
    ],
    scope:
      "Samsung Cloud Platform(SCP) 개발 리더로서 CMP·IaaS/PaaS 플랫폼과 클라우드 상품의 기획·개발·내재화를 이끌고 있습니다.",
    selectedCases: [
      { name: "SCP 내재화 상품 — NURI · Nuri Compute (2024–2025)", desc: "Python 기반 클라우드 서비스 백엔드와 SaaS Compute 상품의 기획·개발을 리드." },
      { name: "Generative AI SCP Console (2023)", desc: "SCP 위에서 동작하는 GenAI 콘솔 SaaS를 기획·개발." },
      { name: "CMP · SCP 2.0 (2019–2022)", desc: "Ansible/AWX 기반 CMP 안정화와 CMP/VMware 통합 개발." },
      { name: "OpenStack 내재화 (2024)", desc: "OpenStack 기반 클라우드 시스템 설계·구현 1단계 수행." },
    ],
    impact: [
      "SCP의 핵심 IaaS/CMP/PaaS 상품 라인업을 다년간 리드",
      "SCP CMP 자체 개발로 플랫폼 관리 역량 내재화",
      "Ansible/AWX 기반 운영 자동화로 배포·구성 변경 효율 향상",
      "OpenStack/VMware 듀얼 스택 내재화로 벤더 종속성 완화",
      "GenAI Console 등 AI SaaS 콘솔 기획으로 차세대 서비스 라인 확장",
      "클라우드·AI·위치추적·보안·인프라 분야 특허 공보 31건(국내 21 · 해외·국제 10)",
    ],
  },

  recentProjects: [
    { year: "2025", name: "Nuri Compute 상품 개발", desc: "SCP 내재화 기반 Python SaaS Compute 상품 기획 및 개발 리드 (2025.01–2025.12 · 12.1MM).", tags: ["SCP", "Python", "SaaS", "IaaS"] },
    { year: "2024", name: "NURI 내재화 상품 개발", desc: "SCP 내재화 상품 개발 — Python 기반 클라우드 서비스 백엔드 구축 (2024.02–2024.12 · 11.0MM).", tags: ["SCP", "Python", "Cloud Native"] },
    { year: "2024", name: "OpenStack 내재화 개발", desc: "OpenStack 기반 클라우드 시스템 설계 및 구현 — 내재화 1단계 (2024.01 · 1.0MM).", tags: ["OpenStack", "IaaS", "Open Source"] },
    { year: "2023", name: "Generative AI SCP Console 개발", desc: "Samsung Cloud Platform 위에서 동작하는 GenAI 콘솔 SaaS 기획 및 개발 (2023.06–2023.12 · 6.1MM).", tags: ["GenAI", "SaaS", "Console"] },
    { year: "2023", name: "VMWare 기반 SCP 개발", desc: "서버 애플리케이션 프레임워크 활용, VM 기반 SCP 플랫폼 개발, SCP 플랫폼 개발그룹 활동 병행 (2023.01–2023.12 · 12.0MM).", tags: ["VMware", "VM", "Framework"] },
    { year: "2022", name: "CMP_VMWare 개발 (SCP 2.0)", desc: "클라우드 인프라 기술과 AWX를 활용한 CMP/VMware 통합 개발 (2022.07–2022.12 · 6.0MM).", tags: ["CMP", "VMware", "AWX", "Ansible"] },
    { year: "2021–22", name: "21년/22년 클라우드 플랫폼 개발", desc: "솔루션 개발자로서 IaaS/Container 기반 SCP 플랫폼 통합 개발 및 운영 (2021.01–2022.06 · 18.0MM).", tags: ["IaaS", "Container", "Ansible", "AWX"] },
    { year: "2020", name: "20년 클라우드 플랫폼 개발", desc: "PaaS·Container·Ansible 기반 클라우드 플랫폼 개발 — 솔루션 개발자 (2020.01–2020.12 · 12.0MM).", tags: ["PaaS", "Container", "Ansible"] },
    { year: "2019", name: "CMP 안정화 및 개선", desc: "Ansible/AWX 기반 IaaS·PaaS 클라우드 관리 플랫폼 안정화 — 솔루션 개발자 (2019.02–2019.12 · 11.0MM).", tags: ["CMP", "Ansible", "AWX"] },
    { year: "2018", name: "차세대 클라우드 플랫폼 구축 [SS지원]", desc: "솔루션 기획자로서 차세대 클라우드 플랫폼 아키텍처 설계 및 자동화 도입 (2018.01–2018.09 · 8.1MM).", tags: ["Cloud Platform", "Ansible", "AWX"] },
  ],

  earlierHighlights: [
    { period: "2017 (1년)", title: "B2B 클라우드향 자동화 (Smart Workflow R&D)", desc: "공공/기업 대상 워크플로우 자동화 솔루션 연구개발.", aud: ["rnd", "solution-architect"] },
    { period: "2015–2016 (2년)", title: "PostgreSQL 적용/전환 과제", desc: "오픈소스 DBMS 도입·전환 프로젝트 리드 (18.0MM).", aud: ["rnd", "solution-architect", "pm-strategy"] },
    { period: "2014 (1년)", title: "DB 동기화 고도화 / CDN 분배시스템 개발 TF", desc: "Oracle·MySQL·PostgreSQL 동기화, GSLB·CDN 분배 시스템 설계.", aud: ["rnd", "solution-architect"] },
    { period: "2013 (1년)", title: "VDI 로그 관리/검색 시스템 구축 · 빅데이터 실습 TF", desc: "Java/RHEL/Apache/Tomcat 기반 로그 시스템 및 빅데이터 전문가 양성.", aud: ["rnd", "solution-architect"] },
    { period: "2010–2012 (3년)", title: "기술 로드맵 / 경영혁신 마스터플랜", desc: "인프라본부 기술 로드맵, 본부 솔루션 경쟁력 강화 혁신과제 (BPM, 전략경영).", aud: ["pm-strategy", "solution-architect"] },
    { period: "2004–2009 (6년)", title: "RFID/USN 위치추적 솔루션 개발", desc: "PRO*C, Oracle, Windows Server 기반 SmartCity 위치추적 솔루션 개발.", aud: ["rnd"] },
    { period: "1996–2003 (빌링 경력 7년)", title: "Billing System 개발/운영 (유니텔·삼성네트웍스)", desc: "유니텔·방송·e삼성 등 빌링/청구/수납 시스템 개발 및 운영, 청구 자동화 시스템 구축.", aud: ["rnd"] },
  ],

  // 시기별 경력 — "소속/역할 · 기간 · 한 줄 범위 · 주요 업무 · Selected Impact Cases" 형식
  // org가 비어 있으면 역할명만 표시한다 (재직 기간이 확인된 회사만 org에 기입).
  careerStages: [
    {
      org: "Samsung SDS",
      title: "오픈소스·데이터 플랫폼 전환 | 연구개발·연구기획",
      period: "2013 – 2017",
      scope: "상용 중심 인프라를 오픈소스 DBMS·빅데이터 기반으로 전환하는 과제와 B2B 클라우드 자동화 R&D를 연구 개발자·연구기획자로 수행했습니다.",
      bullets: [
        "**B2B 클라우드향 자동화** (2017.01–2017.12 · 11.9MM · 연구 개발자) — Smart Workflow 기반 공공/기업 대상 워크플로우 자동화 솔루션 연구개발",
        "**PostgreSQL 적용/전환 과제** (2015.07–2016.12 · 18.0MM · 연구 개발자) — 오픈소스 DBMS 도입·전환",
        "**DB 동기화 고도화** (2014.05–2014.06 · 1.9MM · 연구기획자) — Oracle Database·MySQL·PostgreSQL 동기화",
        "**CDN 분배시스템 개발 TF** (2014.01–2014.04 · 3.0MM · 연구 개발자) — CDN·GSLB 분배 시스템",
        "**VDI 로그 관리/검색 시스템 구축** (2013.08–2013.12 · 4.4MM) — Java, RHEL, MySQL, Apache/Tomcat, NAS/SAN 기반 응용서비스 설계·개발 및 프로젝트 관리",
        "**VDI 로그 분석** (2013.08–2013.10 · 2.9MM) — ICT·프로세스 컨설팅, Agile 방식 프로젝트 관리",
        "**빅데이터 실습과제 TF** (2013.05–2013.07 · 2.9MM) — Python·PHP·MySQL 기반 솔루션 개발",
        "**센터 내 빅데이터 전문가 양성** (2013.01–2013.04 · 3.5MM) — Java·RHEL·MySQL 기반 실습 및 프로젝트 관리",
      ],
      cases: [
        { name: "오픈소스 DBMS 전환", desc: "18.0MM 규모의 PostgreSQL 적용/전환 과제를 수행하고, 「PostgreSQL 전환 과제」 사내 기술 보고서(2016.12)로 정리." },
        { name: "GSLB·CDN 분배", desc: "관련 분야 특허 — [글로벌 서버 로드 밸런서의 동적 캐쉬 유효 기간 제어](https://djj-patent.lovable.app/patents/KR102295664B1)" },
        { name: "빅데이터 역량", desc: "전문가 양성 과정과 실습과제 TF를 수행했고, 같은 해 CCAH 취득(2013.07)." },
      ],
      aud: ["rnd", "solution-architect", "pm-strategy"],
    },
    {
      org: "Samsung SDS",
      title: "기술 기획·전략 | 기술 로드맵·경영혁신",
      period: "2010 – 2012",
      scope: "인프라본부의 기술 방향, 신규 솔루션, 솔루션 경쟁력 강화를 위한 중장기 계획을 수립하고 추진했습니다.",
      bullets: [
        "**본부 솔루션 경쟁력 강화 혁신과제** (2011.01–2012.12 · 연 11.9MM) — 기술기획, BPM, MS Project, 전략경영",
        "**경영혁신 마스터플랜 수립 및 추진** (2010.09–2012.08 · 23.9MM)",
        "**빅데이터 플랫폼 구축 사전 TF** (2012.08 · 0.3MM) — 기술기획",
        "**ARC Plan 3.0** (2010.01–2010.12 · 11.9MM) — 프로젝트 관리, 프로젝트 사업관리",
        "**신규 솔루션 발굴** (2010.02–2010.08 · 6.9MM) — 비즈니스 서비스 분석, 연구개발, 기술기획",
        "**인프라본부 기술로드맵 개발** (2010.02–2010.08 · 6.3MM) — 정보전략/기획, 고객분석, IT 전략/거버넌스 수립",
      ],
      cases: [],
      aud: ["pm-strategy", "solution-architect"],
    },
    {
      org: "삼성네트웍스",
      title: "RFID/USN·위치추적 솔루션 R&D | 연구개발",
      period: "2000 – 2009",
      scope: "초기 빌링 소프트웨어 직무를 거쳐 RFID/USN/RTLS 기반 위치추적 솔루션을 개발하고 SmartCity 구축에 적용했습니다.",
      bullets: [
        "초기 빌링 업무 수행 — Billing Software 직무 (2001.04–2003.07)",
        "위치추적·측위 분야 특허 11건 출원 (2007–2009) — 근거리 정밀 측정, 양방향 거리 측정, 위치 정보 관리 등",
        "**RFID/USN 위치추적 솔루션 개발** (2009.01–2009.12 · 11.9MM) — 연구개발·솔루션 개발·프로젝트 관리, SmartCity 구축",
        "PRO*C, Oracle Database, Windows Server, Apache, SVN, MS Project 활용",
        "RFID/USN/RTLS 솔루션 개발 5년, 위치추적 솔루션 개발 3년",
        "전자신문 「진화하는 위치추적서비스」 등 위치추적 분야 기고",
      ],
      cases: [],
      aud: [] as string[], // 회사 구분을 위해 모든 템플릿에 노출
    },
    {
      org: "유니텔주식회사",
      title: "Billing System 개발·운영",
      period: "1996 – 2000",
      scope: "통신·방송 서비스의 빌링·청구·수납 시스템을 개발하고 운영했습니다. 이후 삼성네트웍스에서도 빌링 소프트웨어 직무를 수행해 총 7년의 빌링 경험을 보유하고 있습니다.",
      bullets: [
        "**UNITEL Billing System 개발** (1996.05–1999.02 · 32.4MM)",
        "**AT&T Billing System 개발 및 운영** (1997.07–1998.10 · 15.6MM)",
        "**유니텔 빌링 청구시스템 운영** (1997.12–1999.11 · 23.6MM)",
        "**유니텔 빌링 수납시스템 운영** (1996.11–1997.12 · 13.0MM)",
        "**유니텔 빌링시스템(고객) 운영** (1999.05–1999.11 · 6.0MM)",
        "**청구작업자동화 시스템 개발** (1999.08–2000.02 · 6.0MM)",
        "도움방관리시스템 (1997.03–1997.08 · 5.0MM), 우편물관리시스템 (1996.08–1996.11 · 3.0MM)",
      ],
      cases: [],
      aud: [] as string[], // 회사 구분을 위해 모든 템플릿에 노출
    },
  ],

  skillGroups: [
    { title: "Cloud Platforms & Products", items: ["Samsung Cloud Platform(SCP) 개발 리더", "SCP CMP 자체 개발", "IaaS/PaaS 플랫폼 개발", "Kubernetes(K8s) 기반 개발", "클라우드 상품 개발", "VMware·OpenStack 기반 자체 클라우드 개발 (2016년~현재)"] },
    { title: "DevOps & Automation", items: ["Ansible/AWX 기반 클라우드 자동화", "Container (Docker)", "Kubernetes", "GitOps", "CI/CD", "SVN / CVS / Git"] },
    { title: "Open Source & Data (기술별 3년)", items: ["오픈소스SW 기반 솔루션 개발", "PostgreSQL DB 내재화", "빅데이터·Hadoop·MapReduce·NoSQL 기반 분석"] },
    { title: "Solution & Service Development", items: ["RFID/USN/RTLS 솔루션 개발 (5년)", "위치추적 솔루션 개발 (3년)", "빌링 시스템 — 유니텔·방송·e삼성 등 (7년)"] },
    { title: "Infrastructure & Databases", items: ["Linux (RHEL)", "Windows Server", "NAS / SAN", "Apache / Tomcat", "CDN / GSLB", "Oracle Database", "PostgreSQL", "MySQL"] },
    { title: "Languages", items: ["Python", "Java", "Shell Script", "PHP", "PRO*C", "Ruby"] },
    { title: "Project & Technology Management", items: ["프로젝트 관리", "PMO", "서비스 개발", "솔루션 개발", "연구개발", "기술 기획", "Agile", "IT 전략/거버넌스", "기술 로드맵", "BPM", "MS Project"] },
  ],

  certifications: [
    { name: "정보관리기술사 (74회)", org: "HRD Korea", year: "2004.11 취득 · 2024.10", featured: true },
    { name: "PMP — 프로젝트관리전문가", org: "PMI", year: "2004.04", featured: true },
    { name: "SCP — 클라우드개발전문가 (Samsung Cloud Platform Certified Cloud Engineer – Associate)", org: "Samsung SDS", year: "2022.08", featured: true },
    { name: "수석감리원", org: "한국정보통신공사협회", year: "2008.10", featured: true },
    { name: "CCAH — 빅데이터전문가", org: "Cloudera", year: "2013.07", featured: true },
    { name: "SCJP — 자바프로그래머", org: "SUN Microsystems", year: "1999.12", featured: true },
    { name: "SW검정 (Professional)", org: "Samsung", year: "2017.06" },
    { name: "GB (Green Belt)", org: "한국커리어개발원", year: "2005.08" },
    { name: "정보처리 산업기사", org: "HRD Korea", year: "1999.01" },
    { name: "워드프로세서 2급", org: "대한상공회의소", year: "1999.01" },
  ],


  education: { school: "한양대학교 대학원", degree: "석사 · 컴퓨터공학" },

  // ───────── 채용자(Recruiter) 관점 추가 섹션 ─────────

  // 1) Headline / Value Proposition — 이름 바로 아래 1~2줄 핵심 가치 제안
  headline: "30년+ ICT | SCP·CMP 개발 리더 | PM·PMO·기술기획 | 특허 공보 31건·기고 10회+",
  // Positioning Statement — 이름·직함 바로 아래에 놓이는 한 문단
  valueProposition:
    "기업의 클라우드 플랫폼을 직접 설계·개발·내재화해 온 기술 리더. 통신 빌링 → 솔루션 R&D → 오픈소스·빅데이터 → 클라우드 플랫폼으로 이어지는 30년의 경험과 적극적·긍정적·열정적인 실행력으로, 기술 개발과 기술 기획을 연결해 고객과 조직의 문제를 끝까지 해결합니다.",
  companies: ["Samsung SDS", "삼성네트웍스", "유니텔주식회사"],
  // 회사별 재직 구간 (최근 순) — 경력 블록의 회사 머리글과 특허 묶음에 사용
  companyInfo: [
    { name: "Samsung SDS", period: "2010 — 현재", focus: "클라우드 플랫폼 · 오픈소스·데이터 · 기술 기획" },
    { name: "삼성네트웍스", period: "2000 — 2009", focus: "빌링 소프트웨어 · RFID/USN·위치추적 솔루션 연구개발" },
    { name: "유니텔주식회사", period: "1996 — 2000", focus: "빌링 시스템 개발·운영" },
  ],
  jobFunctions: ["프로젝트 관리", "PMO", "서비스 개발", "솔루션 개발", "연구개발", "기술 기획"],
  strengths: ["적극적·긍정적·열정적인 실행력", "기술 개발과 기술 기획을 아우르는 균형 역량"],
  // Additional — 경험한 도메인 범위 (기존 경력 항목에서 정리)
  // 직무 이력 (인사 기록 기준)
  jobTrack: ["시스템개발(프로그래밍) 1999.04–2001.04", "Billing Software 2001.04–2003.07", "연구개발 2003.08–2022.04", "클라우드개발 2022.05–현재"],
  interests: ["고객 중심 기술 전략 수립", "엔터프라이즈 클라우드 최적화", "멀티/하이브리드 클라우드 아키텍처", "AI 기반 클라우드 SaaS 서비스 기획", "오픈소스 기반 기술 기획 및 전환 전략"],
  domainCoverage: ["엔터프라이즈 클라우드", "통신·방송 빌링", "SmartCity·위치추적", "공공·기업 업무 자동화", "데이터센터·인프라"],
  patents: {
    total: "총 31건",
    domestic: "국내 출원 21건",
    overseas: "해외·국제 문헌 10건",
    period: "2007–2025",
    checkedDate: "2026.12.03",
    archiveUrl: "https://djj-patent.lovable.app",
    fields: ["클라우드 운영", "AI·번역 자동화", "보안·인증(OTP)", "데이터센터·인프라·CDN", "DB 전환", "위치추적·측위"],
  },
  representativePatents: [
    {
      title: "컴퓨팅 자원에 대한 라이프 사이클 관리 방법 및 시스템",
      category: "Cloud Operations",
      year: "2024",
      number: "KR102944677B1",
      status: "유지 표시(공식 원부 미확인)",
      desc: "클라우드 자원 작업을 하위 요청으로 나누고, 실패 시 시퀀스 기반으로 롤백하는 자원 수명주기 관리 기술.",
      url: "https://djj-patent.lovable.app/patents/KR102944677B1",
    },
    {
      title: "클라우드 어플리케이션 프로비저닝 방법 및 시스템",
      category: "Cloud · AI",
      year: "2024–2025",
      number: "KR20250149086A · US20250315323A1",
      status: "출원 진행 표시",
      desc: "메시지에서 워크플로우와 프로토콜 스펙을 도출하고 실행 코드를 결정해 클라우드 애플리케이션을 프로비저닝하는 기술.",
      url: "https://djj-patent.lovable.app/patents/KR20250149086A",
    },
    {
      title: "클라우드 자원 정합성 관리 방법 및 시스템",
      category: "Cloud Operations",
      year: "2024",
      number: "KR20250153060A",
      status: "출원 진행 표시",
      desc: "실제 자원·콘솔·과금 목록을 대조해 오류 자원을 찾고 처리 솔루션을 제공하는 클라우드 운영 정합성 기술.",
      url: "https://djj-patent.lovable.app/patents/KR20250153060A",
    },
    {
      title: "로컬룰 기반 번역 자동화 방법, 장치, 시스템 및 컴퓨터 프로그램",
      category: "AI · Automation",
      year: "2024–2025",
      number: "KR20250133132A · US20250278581A1",
      status: "출원 진행 표시",
      desc: "우선순위 테이블과 고유 표현 세트를 적용해 번역하고, 결과로 우선순위를 갱신하는 로컬룰 기반 자동화 기술.",
      url: "https://djj-patent.lovable.app/patents/KR20250133132A",
    },
    {
      title: "OTP 기반 인증 시스템 및 방법",
      category: "Security · Authentication",
      year: "2014–2015",
      number: "KR102252396B1 · US9998456B2",
      status: "유지 표시(공식 원부 미확인)",
      desc: "인증 성공 통계의 시각 정보를 활용해 서버 측 OTP를 생성하고 클라이언트를 인증하는 기술.",
      url: "https://djj-patent.lovable.app/patents/KR102252396B1",
    },
    {
      title: "글로벌 서버 로드 밸런서의 동적 캐쉬 유효 기간 제어",
      category: "Infrastructure · CDN",
      year: "2014",
      number: "KR102295664B1 · US9954941B2",
      status: "유지 표시(공식 원부 미확인)",
      desc: "GSLB 상태와 부하량에 따라 DNS 캐시 TTL을 동적으로 갱신해 지역 서버 간 부하 분산을 제어하는 기술.",
      url: "https://djj-patent.lovable.app/patents/KR102295664B1",
    },
  ],
  publicationSummary: "전자신문·정보처리학회·삼성블로그 등 10회 이상 기고",

  // 2) Expertise Matrix — 영역별 숙련도 (Expert / Advanced / Proficient)
  expertiseMatrix: [
    { area: "Cloud Architecture (IaaS/PaaS/SaaS)", level: "Expert", years: "10+", aud: ["cloud-tam", "solution-architect", "rnd"] },
    { area: "OpenStack / VMware 자체 클라우드", level: "Expert", years: "10+", aud: ["solution-architect", "rnd", "cloud-tam"] },
    { area: "DevOps Automation (Ansible/AWX)", level: "Expert", years: "7+", aud: ["cloud-tam", "rnd", "solution-architect"] },
    { area: "Open Source Strategy & DBMS 전환", level: "Expert", years: "10+", aud: ["rnd", "solution-architect", "pm-strategy"] },
    { area: "Technical Account Management", level: "Advanced", years: "8+", aud: ["cloud-tam"] },
    { area: "Solution Architecture & Roadmap", level: "Advanced", years: "15+", aud: ["solution-architect", "pm-strategy"] },
    { area: "Container / Kubernetes", level: "Advanced", years: "5+", aud: ["cloud-tam", "solution-architect", "rnd"] },
    { area: "GenAI Platform / LLMOps", level: "Proficient", years: "2+", aud: ["solution-architect", "rnd"] },
    { area: "Big Data (Hadoop/Spark)", level: "Proficient", years: "3+", aud: ["rnd", "solution-architect"] },
  ],

  // 3) Key Achievements (Quantified) — 사용자가 제공한 실제 수치 중심
  // theme + statement는 "**주제:** 한 문장(핵심 수치 굵게)" 형식의 Highlighted Impact에 사용
  keyAchievements: [
    {
      theme: "Cloud Platform 내재화",
      statement: "Samsung Cloud Platform(SCP) 개발 리더로서 **CMP 자체 개발**과 IaaS/PaaS·Kubernetes·클라우드 상품 개발을 주도하고, **2016년부터** VMware·OpenStack 기반 자체 클라우드를 개발",
      metric: "2016년~",
      label: "VMware·OpenStack 기반 자체 클라우드 개발",
      detail: "SCP 개발 리더로서 CMP 자체 개발, IaaS/PaaS, Kubernetes, 클라우드 상품 및 Ansible/AWX 자동화를 추진.",
    },
    {
      theme: "운영 자동화",
      statement: "**Ansible/AWX** 기반 클라우드 자동화로 배포·구성 변경 체계를 구축하고 CMP 안정화를 추진",
      metric: "Ansible/AWX",
      label: "클라우드 운영 자동화",
      detail: "Ansible/AWX 기반 배포·구성 변경 체계 구축과 CMP 안정화.",
    },
    {
      theme: "지식재산",
      statement: "클라우드 운영·AI·보안·인프라·위치추적 분야 **특허 공보 31건**(국내 출원 21건 · 해외·국제 문헌 10건, 2007–2025)",
      metric: "31건",
      label: "특허 공보 (국내 출원 21건 · 해외·국제 문헌 10건)",
      detail: "2007–2025년 공개 공보 기준으로 클라우드 운영, AI, 위치추적, 보안·인증, 데이터센터·인프라 기술의 독창성을 입증.",
    },
    {
      theme: "오픈소스·데이터 전환",
      statement: "오픈소스SW 솔루션 개발 **3년**, PostgreSQL DB 내재화 **3년**, 빅데이터·Hadoop·MapReduce·NoSQL 분석 **3년**",
      metric: "3년 + 3년 + 3년",
      label: "오픈소스·PostgreSQL·빅데이터 기술 경험",
      detail: "오픈소스SW 솔루션 개발 3년, PostgreSQL DB 내재화 3년, 빅데이터·Hadoop·MapReduce·NoSQL 분석 3년.",
    },
    {
      theme: "솔루션 R&D",
      statement: "RFID/USN/RTLS 솔루션 개발 **5년**, 위치추적 솔루션 개발 **3년**의 현장 적용 경험",
      metric: "5년 + 3년",
      label: "RFID/USN/RTLS 및 위치추적 솔루션 개발",
      detail: "RFID/USN/RTLS 솔루션 개발 5년과 위치추적 솔루션 개발 3년의 현장 적용 경험 보유.",
    },
    {
      theme: "빌링 도메인",
      statement: "유니텔·방송·e삼성 등 빌링 시스템 **7년** 개발·운영",
      metric: "7년",
      label: "빌링 시스템 기술 경험",
      detail: "유니텔, 방송, e삼성 등 빌링 시스템의 개발·운영 경험을 통해 대용량 트랜잭션과 정합성 관리 역량 축적.",
    },
    {
      theme: "대외 활동",
      statement: "전자신문·정보처리학회·삼성블로그 등 **10회 이상** 기고",
      metric: "10회+",
      label: "전문 매체·학회·기업 블로그 기고",
      detail: "전자신문, 정보처리학회, 삼성블로그 등에 오픈소스·클라우드·위치추적 관련 기술 인사이트를 기고.",
    },
  ],


  // 4) Leadership & People Management
  leadership: {
    teamSize: "5~15명 규모 솔루션/플랫폼 팀 리드 경험",
    mentoring: "주니어/시니어 엔지니어 멘토링, 빅데이터 전문가 양성 TF(2013) 운영 참여",
    crossFunctional: "기획·개발·운영·고객사 PM 간 기술 중재 및 의사결정 조율",
    bullets: [
      "솔루션 기획자 ↔ 개발 리드 ↔ TAM 역할을 모두 경험한 ‘T자형’ 리더십",
      "30년 동안 단 한 차례의 큰 ‘기술 노선 전환’(통신→솔루션→OSS→Cloud) 없이도 매번 새로운 영역을 학습/적응",
      "엔지니어 출신이 가진 디테일과 전략 기획자가 가진 큰 그림을 동시에 구사",
    ],
  },

  // 5) Languages — 언어 능력
  languages: [
    { name: "한국어", level: "Native (모국어)" },
    { name: "English", level: "회화 중상 · 영어 PT 및 비즈니스 커뮤니케이션 가능" },
  ],

  // 6) Speaking & Community — 발표·커뮤니티 활동
  speaking: [
    { year: "2021", title: "클라우드 플랫폼 Ansible/AWX 자동화 사례", venue: "사내 기술 세미나" },
    { year: "2016", title: "PostgreSQL 전환 프로젝트 회고", venue: "사내 기술 보고서" },
    { year: "2013", title: "VDI 로그 관리/검색 시스템 구축", venue: "사내 워크숍" },
    { year: "정기", title: "오픈소스SW 시리즈 5부작 기고", venue: "Samsung SDS 인사이트" },
  ],

  // 7) Education & Certifications 보강 — Education은 위 education 객체와 별도로 상세 영역
  educationDetail: [
    { school: "한양대학교 대학원", degree: "석사 · 컴퓨터공학", period: "" },
  ],

  // 8) References
  references: "요청 시 제공 가능 (Available upon request)",

  ossSeries: [
    { n: 1, title: "오픈소스SW 이해", desc: "개념, 역사, 라이선스 종류 및 적용 사례 소개", url: "https://www.samsungsds.com/global/ko/news/story/1203252_2919.html" },
    { n: 2, title: "기업 인프라로 진화하는 OSS", desc: "기업 활용, 도입 전략, 인프라 전환 사례", url: "https://www.samsungsds.com/kr/insights/index.html?category=cat_1222819" },
    { n: 3, title: "오픈소스 DBMS 기술", desc: "PostgreSQL, MariaDB 등 도입 및 운영 전략", url: "https://www.samsungsds.com/kr/insights/1233750_4627.html" },
    { n: 4, title: "빅데이터 시대의 OSS 기술", desc: "Hadoop, Spark, Kafka 등 빅데이터 처리 OSS", url: "https://www.samsungsds.com/kr/insights/index.html?category=cat_1222819" },
    { n: 5, title: "OSS 차세대 트렌드", desc: "AI, 클라우드, IoT, SDN 등과 OSS의 연계 발전 방향", url: "https://www.samsungsds.com/kr/insights/1233720_4627.html" },
  ],

  articles: [
    { title: "진화하는 위치추적서비스", outlet: "전자신문", url: "https://www.etnews.com/" },
    { title: "스토킹범죄, 위치추적 전자장치가 대안이 될 수 있을까?", outlet: "한국일보", url: "https://www.hankookilbo.com/" },
    { title: "PostgreSQL 전환 과제: 오픈소스 데이터베이스의 도입과 활용", outlet: "사내 기술 보고서 · 2016.12", url: "" },
    { title: "클라우드 플랫폼에서의 Ansible 및 AWX를 활용한 자동화 사례", outlet: "사내 세미나 · 2021.06", url: "" },
    { title: "VDI 로그 관리/검색 시스템 구축 경험 공유", outlet: "사내 워크숍 · 2013.12", url: "" },
  ],
  // Career Reflections — 각 시기별 "역할 / 성과 / 가장 인상 깊었던 점 / 배운 점"
  // 빈 항목은 추후 직접 채워 넣을 수 있도록 placeholder로 두었습니다.
  reflections: [
    {
      era: "Samsung Cloud Platform 시대",
      period: "2018 — 현재",
      role: "(예) Cloud Technical Lead로서 SCP 내재화/상품 기획·개발을 리드하고, 엔터프라이즈 고객의 기술 자문(TAM 역할)을 병행.",
      achievements: "(예) Nuri Compute·GenAI Console 등 신규 상품 라인업 출시, OpenStack/VMware 듀얼 스택 내재화로 벤더 종속 완화, Ansible/AWX 자동화로 운영 효율 N% 향상.",
      mostMemorable: "(예) GenAI Console 0→1 기획 단계에서 시장 요구를 직접 정의하고, 첫 PoC를 사내 데모에서 성공시킨 순간.",
      lessons: "(예) ‘기술’ 보다 ‘고객의 문제 정의’가 먼저라는 점. 플랫폼은 결국 운영 자동화와 표준화의 누적이라는 것.",
    },
    {
      era: "오픈소스 & 데이터 인프라 전환기",
      period: "2013 — 2017",
      role: "(예) PostgreSQL 전환·CDN 분배·VDI 로그 시스템 등 오픈소스 기반 인프라 설계/리드.",
      achievements: "(예) 상용 DBMS → PostgreSQL 전환으로 라이선스 비용 절감 및 운영 표준화, 빅데이터 전문가 양성 TF 운영.",
      mostMemorable: "(예) 미션 크리티컬 시스템을 오픈소스로 전환하며 ‘안정성에 대한 조직의 두려움’을 데이터로 설득해 낸 경험.",
      lessons: "(예) 기술 도입은 ‘증명’과 ‘설득’의 합. 오픈소스는 자유를 주지만 책임도 함께 가져온다는 것.",
    },
    {
      era: "전략 기획 & 솔루션 R&D",
      period: "2009 — 2012",
      role: "(예) 인프라본부 기술 로드맵 수립, RFID/USN 위치추적 솔루션 개발, 경영혁신 마스터플랜 수행.",
      achievements: "(예) 본부 단위 3개년 기술 로드맵 정립, SmartCity 위치추적 솔루션 상용화, BPM 기반 업무 표준화.",
      mostMemorable: "(예) 현장 엔지니어 → 전략 기획자 역할 전환을 경험하며 비즈니스 언어로 기술을 번역하는 법을 배움.",
      lessons: "(예) ‘무엇을 만들 것인가’ 보다 ‘왜 만드는가’를 정의하는 일이 가장 어렵고 가치 있다.",
    },
    {
      era: "통신 빌링 시스템 — 커리어 시작점",
      period: "1996 — 2003",
      role: "(예) UNITEL·AT&T Billing System 개발/운영, 청구 자동화 시스템 구축.",
      achievements: "(예) 대용량 청구 배치 처리 안정화, 수납 정합성 99.9% 달성, 신입에서 PL 역할까지 성장.",
      mostMemorable: "(예) 첫 야간 배치 장애를 새벽까지 잡아내며 시스템 운영의 무게를 실감한 경험.",
      lessons: "(예) 도메인 이해 없는 코드는 위험하다. 그리고 ‘문서화’는 미래의 나를 살린다.",
    },
  ],
};

export type ResumeData = typeof resumeData;
