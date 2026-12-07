import bleLockerArchitecture from "../assets/projects/ble-locker-architecture.png";
import constructionAttendanceArchitecture from "../assets/projects/construction-attendance-architecture.png";
import msaReverseProxyArchitecture from "../assets/projects/msa-reverse-proxy-architecture.png";
import msaGrpcArchitecture from "../assets/projects/msa-grpc-architecture.png";
import gasAlertArchitecture from "../assets/projects/gas-alert-architecture.png";
import omsArchitecture from "../assets/projects/oms-architecture.svg";
import erpArchitecture from "../assets/projects/erp-architecture.svg";
import gpuPlatformArchitecture from "../assets/projects/gpu-platform-architecture.svg";
import kioskArchitecture from "../assets/projects/kiosk-architecture.svg";
import idCardArchitecture from "../assets/projects/id-card-architecture.svg";

export const projects = [
    {
        id: "logistics-oms",
        title: "물류 출고·송장 관리 시스템 (OMS)",
        description:
            "송장 단위로 패킹·창고 보관·출고를 추적하고 예외 처리, 업무 마감 통제, 감사 로그를 갖춘 현장 운영 시스템입니다. 평시 일 약 200건, 명절 성수기 일 2,000~4,000건을 처리합니다.",
        period: "2026년 8월 → 현재",
        tags: ["Java", "Spring Boot", "JPA", "PostgreSQL", "React", "TypeScript", "Electron"],
        span: "md:col-span-4",
        architectureImages: [
            {
                src: omsArchitecture,
                alt: "물류 출고·송장 관리 시스템 아키텍처",
            },
        ],
        githubUrl: "#",
        detail: {
            summary:
                "송장번호를 중심으로 작업 배치, 프리패킹, 패킹 스캔, 창고 보관, 출고 대기까지 출고 현장의 단계별 흐름을 관리하는 운영 시스템입니다. 백엔드와 프런트엔드를 주 담당으로 구현했고, 현장 PC에서 쓰는 Electron 패킹 프로그램은 초기 설계에 참여하고 후반 수정 작업을 맡았으며, 운영 배포까지 함께 다뤘습니다.",
            designPoints: [
                {
                    title: "현장 예외를 시스템 안에서 추적",
                    description:
                        "보류·취소 요청·회수 처리와 사무실 문의 사유를 예외 센터에 모아, 현장 예외가 구두나 메신저에 흩어지지 않도록 했습니다.",
                },
                {
                    title: "마감 통제와 감사 로그",
                    description:
                        "취소 확인 대기 건이 있으면 업무 마감을 차단하고 마감 재개 이력을 남겼습니다. 송장 재발급, 작업자 연결 변경 같은 주요 변경도 감사 로그로 조회할 수 있습니다.",
                },
                {
                    title: "장애에 강한 패킹 흐름",
                    description:
                        "작업 시작 응답이 유실되거나 종료가 확정되지 않으면 연결 상태를 먼저 확인해 복구하고, 확정 전에는 스캔을 막아 중복·누락을 방지했습니다.",
                },
            ],
            implementations: [
                "패킹 스캔·프리패킹·작업 배치·창고 보관·출고 대기 단계별 흐름 구현",
                "Refresh Token 회전과 재사용 탐지 기반 인증, 권한 회귀 테스트",
                "목록·마감 조회를 서버 페이지 조회, 요약 테이블, 인덱스, DB 집계로 개선",
                "NAS 패킹 영상 색인과 SFTP 재생 중계",
                "Electron 패킹 프로그램 초기 설계 참여 및 후반 수정 작업",
                "EC2 배포 스크립트, 패킹 PC 장비 등록 관리",
                "전체 송장 기준 부하와 구간별 처리 속도 측정 테스트 작성",
            ],
            troubleshooting: [],
            members: ["이한솔: 백엔드·프런트엔드 주 담당"],
            achievements: [
                "예외·마감·감사 이력을 하나의 흐름으로 추적 가능하게 구성",
                "성수기 일 2,000~4,000건 규모를 가정한 부하·구간별 처리 속도 측정 체계 마련",
            ],
            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["Java", "Spring Boot", "JPA", "React", "TypeScript", "Electron"],
                },
                {
                    title: "Infrastructure & Data",
                    accent: "secondary",
                    items: ["PostgreSQL", "Flyway", "Docker Compose", "AWS EC2"],
                },
                {
                    title: "Quality",
                    accent: "tertiary",
                    items: ["Testcontainers", "Audit Log", "Load Test"],
                },
            ],
        },
    },
    {
        id: "ad-agency-erp",
        title: "해외(일본) 광고 대행 업무 통합 ERP",
        description:
            "선불·후불 청구서, 인보이스, 정산, 영업·매체 집계를 다루는 광고 대행 업무 통합 ERP의 청구·정산 중심 풀스택 개발입니다.",
        period: "2026년 7월 → 2026년 11월",
        tags: ["Java", "Spring Boot", "JPA", "QueryDSL", "MySQL", "React", "TypeScript"],
        span: "md:col-span-4",
        architectureImages: [
            {
                src: erpArchitecture,
                alt: "광고 대행 업무 통합 ERP 아키텍처",
            },
        ],
        githubUrl: "#",
        detail: {
            summary:
                "광고주·매체 집계·청구서·인보이스·입금 정산으로 이어지는 업무를 구현한 ERP입니다. 백엔드(Spring Boot, QueryDSL, Flyway)와 프런트엔드(React, TanStack, 한/일 다국어)를 함께 담당했고, 일본 법정 기준의 연차·결재 기능도 구현했습니다.",
            designPoints: [
                {
                    title: "대량 목록을 서버·DB 조회로 전환",
                    description:
                        "클라이언트에서 처리하던 필터·페이지 조회를 서버·DB 조회로 옮겨 대량 데이터에서도 화면 응답이 유지되도록 했습니다.",
                },
                {
                    title: "연차 원장과 결재 상태 전이",
                    description:
                        "부여·소멸·조정을 이력으로 기록하고 승인 예정·결재 대기분까지 반영해 신청 가능 일수를 계산했습니다. 완료된 휴가의 취소는 수신담당자 확인과 요청 버전 검증으로 처리했습니다.",
                },
                {
                    title: "마이그레이션까지 검증하는 테스트",
                    description:
                        "Flyway로 스키마를 버전 관리하고 Testcontainers 기반 통합테스트로 마이그레이션과 도메인 로직을 함께 검증했습니다.",
                },
            ],
            implementations: [
                "선불·후불 청구서, 인보이스 발행·재발행, 수동 청구서 발송, 인쇄용 PDF 양식",
                "여러 세트 통합 메일 발송과 발송 이력(첨부 청구서·파일명) 기록",
                "영업(복수 연락처 API·검색, 계약 상태 정책), 매체 집계(원본 파일 반영 전 변경 내역 확인), 전자문서 보관",
                "부서 단위 권한, 접근 IP 제어(전달 헤더 위조 차단)",
                "일본 법정 연차 부여 기준, 휴가 종류별 차감 설정, 휴가 취소 요청",
                "한/일 다국어 UI, Vitest·Playwright 테스트, 외부 연동 규격 문서화",
            ],
            troubleshooting: [],
            members: ["이한솔: 풀스택(청구·정산 중심)"],
            achievements: [
                "프런트·백엔드 합산 PR 약 160건으로 기능 단위 병합",
                "청구·정산·연차 도메인에 회귀 테스트 확보",
            ],
            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["Java", "Spring Boot", "JPA", "QueryDSL", "React", "TypeScript", "TanStack"],
                },
                {
                    title: "Infrastructure & Data",
                    accent: "secondary",
                    items: ["MySQL", "Flyway", "Docker Compose", "GitHub Actions"],
                },
                {
                    title: "Quality",
                    accent: "tertiary",
                    items: ["Testcontainers", "Vitest", "Playwright", "Zod"],
                },
            ],
        },
    },
    {
        id: "gpu-sharing-platform",
        title: "GPU 연산 자원 공유 플랫폼",
        description:
            "유휴 GPU 노드에 승인된 컨테이너 작업을 배정·실행하고 결과와 정산을 관리하는 플랫폼의 서버, 웹, 노드 에이전트 개발입니다.",
        period: "2026년 10월 → 진행 중",
        tags: ["TypeScript", "Node.js", "PostgreSQL", "Python", "Docker", "React"],
        span: "md:col-span-4",
        architectureImages: [
            {
                src: gpuPlatformArchitecture,
                alt: "GPU 연산 자원 공유 플랫폼 아키텍처",
            },
        ],
        githubUrl: "#",
        detail: {
            summary:
                "웹 API, 에이전트 게이트웨이, 스케줄러가 DB를 통해 협업하는 백엔드와, 공급 노드에 설치되어 작업을 실행하는 Python 에이전트, 운영 웹 콘솔을 구현했습니다. 에이전트는 서버로 나가는 연결만 사용해 공급자 방화벽에 인바운드 포트를 열 필요가 없습니다.",
            designPoints: [
                {
                    title: "배정 규칙과 재승인 흐름",
                    description:
                        "노드 제공 시간대, GPU 여유, 최소 에이전트 버전을 배정 조건에 반영하고, 장비 구성이 승인 때와 달라지면 배정을 멈추고 운영자 재승인을 받도록 했습니다.",
                },
                {
                    title: "컨테이너 격리와 민감정보 보호",
                    description:
                        "컨테이너 시작 직후 네트워크 차단·비루트·권한 제거·메모리/프로세스 한도를 검증해 어긋나면 즉시 중단하고, 서버로 보내는 로그의 비밀값을 마스킹했습니다.",
                },
                {
                    title: "결정 기록 문서",
                    description:
                        "스케줄러 배정 조건과 1차 범위에서 뺄 기능 등 주요 판단을 결정 기록으로 남겨 조건이 바뀔 때 근거를 다시 확인할 수 있게 했습니다.",
                },
            ],
            implementations: [
                "GPU 모델·VRAM 기준 요율과 정산 원장",
                "세션 강화, 소속별 권한, 고정 토큰 제거, 운영자 행동 감사 기록",
                "DB 일일 백업·복원 스크립트와 인수인계 문서",
                "작업 신청·상세(GPU 지표 그래프), 노드·공지·정산 운영 화면",
                "노드 에이전트: 등록, 사전 점검(doctor), deb/RPM 패키징, GPU별 동시 실행, 이미지 자동 정리",
                "다중 GPU·네트워크 단절·재부팅 시나리오의 실물 검수 시험",
            ],
            troubleshooting: [],
            members: ["이한솔: 서버·웹·노드 에이전트 개발"],
            achievements: [
                "서버·웹·에이전트를 아우르는 엔드투엔드 흐름을 E2E 테스트와 실물 시험으로 검증",
                "운영 인수인계를 고려한 백업·복원 스크립트와 문서 정리",
            ],
            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["TypeScript", "Node.js", "Python", "React"],
                },
                {
                    title: "Infrastructure & Data",
                    accent: "secondary",
                    items: ["PostgreSQL", "Docker", "Docker Compose", "S3 호환 스토리지"],
                },
                {
                    title: "Ops & Quality",
                    accent: "tertiary",
                    items: ["systemd", "deb/RPM", "pytest", "E2E"],
                },
            ],
        },
    },
    {
        id: "gas-alert-system",
        title: "가스 감지 알림 시스템 (개인)",
        description:
            "가스 측정값을 REST API로 저장하고 위험 이벤트를 Outbox 패턴으로 분리해 SNS, Lambda, Slack 알림으로 전달한 개인 프로젝트입니다.",
        period: "2026년 3월 9일 → 2026년 3월 23일",
        contribution: "100%",
        tags: ["Node.js", "TypeScript", "Fastify", "TypeORM", "AWS SNS", "Lambda", "Terraform"],
        span: "md:col-span-4",
        architectureImages: [
            {
                src: gasAlertArchitecture,
                alt: "가스 감지 알림 시스템 아키텍처",
            },
        ],
        githubUrl: "https://github.com/Lee-Han-Sol/ToyProject_01",
        detail: {
            summary:
                "가스 측정값을 REST API로 저장하고, 위험 이벤트를 Outbox 패턴으로 분리해 SNS → Lambda → Slack 알림으로 전파하는 백엔드 시스템입니다. Terraform으로 인프라를 코드화하고, EC2 + Docker + GitHub Actions 기반 자동 배포 흐름까지 구성했습니다.",

            designPoints: [
                {
                    title: "동기 저장과 비동기 알림 분리",
                    description:
                        "가스 측정값 저장은 REST API 요청 흐름에서 처리하고, 알림 전송은 Outbox 이벤트로 분리해 저장 로직과 알림 로직의 결합도를 낮췄습니다.",
                },
                {
                    title: "Outbox 기반 이벤트 정합성",
                    description:
                        "위험 이벤트 발생 시 GasAlert와 OutboxEvent(PENDING)를 함께 저장하고, Publisher가 이벤트 발행 후 SENT/FAILED 상태로 전이하도록 구성했습니다.",
                },
                {
                    title: "SNS 기반 확장 가능한 알림 구조",
                    description:
                        "AWS SNS를 이벤트 허브로 사용하고 Lambda가 이를 구독해 Slack으로 알림을 전송하도록 구성했습니다. 향후 다른 알림 채널을 추가하기 쉬운 구조입니다.",
                },
                {
                    title: "운영 보안을 고려한 IAM Role",
                    description:
                        "EC2에 AccessKey를 직접 저장하지 않고, IAM Instance Profile을 통해 SNS publish 권한을 위임하는 방식으로 운영 환경을 구성했습니다.",
                },
            ],

            implementations: [
                "가스 측정기기에서 측정값 수신 → REST API 호출 → DB 저장",
                "측정값 기준으로 NORMAL / WARNING / DANGER 위험도 판정",
                "위험 이벤트 발생 시 GasAlert와 OutboxEvent(PENDING)를 트랜잭션 내 함께 저장",
                "OutboxPublisher가 PENDING 이벤트를 AWS SNS로 발행하고 SENT / FAILED 상태로 전이",
                "AWS Lambda가 SNS 이벤트를 구독하여 Slack Incoming Webhook으로 알림 전송",
                "Terraform으로 SNS Topic, Lambda, Subscription, IAM Role, Instance Profile 구성",
                "EC2 + Docker Compose로 API와 MySQL을 운영 환경에 배포",
                "GitHub Actions를 통해 main 브랜치 반영 시 EC2 자동 배포 구성",
            ],

            troubleshooting: [
                "Fastify 환경에서는 NestJS의 DTO decorator 기반 Swagger 방식을 그대로 쓰기 어려워 Route Schema(JSON Schema) 방식으로 문서 구조를 분리했습니다.",
                "TypeORM 컬럼 타입이 Object로 추론되어 MySQL 초기화가 실패한 문제를 decorator metadata 설정과 명시적 컬럼 타입 지정으로 해결했습니다.",
                "Docker 컨테이너 내부 통신에서는 MySQL 접속 호스트와 포트가 로컬 실행 방식과 달라지는 문제를 정리하고 환경변수를 분리했습니다.",
                "EC2 Role 기반 SNS publish를 위해 운영 환경에서는 AWS Access Key를 제거하고 IAM Role 기반 권한 위임 방식으로 정리했습니다.",
            ],

            members: ["이한솔"],

            achievements: [
                "저장 동기 로직과 알림 비동기 로직 분리",
                "Outbox로 정합성과 재시도 기반 마련",
                "SNS로 fan-out 확장 가능한 이벤트 허브 구성",
                "EC2 IAM Role 기반으로 AWS 키 없이 SNS publish",
                "Terraform + GitHub Actions로 재현 가능한 운영 자동화 구성",
            ],

            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["Node.js", "TypeScript", "Fastify", "TypeORM"],
                },
                {
                    title: "Infrastructure & Data",
                    accent: "secondary",
                    items: ["MySQL (Docker)", "AWS SNS", "AWS Lambda", "EC2", "Docker Compose"],
                },
                {
                    title: "DevOps & Quality",
                    accent: "tertiary",
                    items: ["Terraform", "GitHub Actions", "Swagger(OpenAPI)", "Vitest", "Slack Incoming Webhook"],
                },
            ],
        },
    },
    {
    id: "ble-locker-system",
    title: "BLE 락커 시스템",
    description:
      "NestJS 기반 App, Tablet, Web API를 분리하고 BLE 락커 제어와 Redis/FCM 알림 흐름을 구성한 시스템입니다.",
    period: "2024년 8월 5일 → 2025년 6월 15일",
    contribution: "50%",
    tags: ["NestJS", "TypeScript", "MySQL", "Redis", "FCM", "Nginx"],
    span: "md:col-span-4",
    architectureImages: [
      {
        src: bleLockerArchitecture,
        alt: "BLE 락커 시스템 아키텍처",
      },
    ],
    githubUrl: "#",
    detail: {
      summary:
        "BLE 락커 제어를 위한 백엔드 시스템을 NestJS 기반 모노레포로 구축하고, App / Tablet / Web 클라이언트 성격에 맞춰 API 서버를 분리했습니다. 백엔드는 태블릿을 BLE 통신 중개 주체로 활용하면서, 스마트폰 근거리 직접 제어와 원거리 간접 제어를 함께 지원하도록 설계했습니다.",
      implementations: [
        "NestJS 기반 모노레포 구조로 App API / Tablet API / Web API를 분리해 독립 프로세스로 실행",
        "공통 도메인 엔티티, DTO, 유틸리티, 설정/인프라 모듈을 분리해 재사용 가능하도록 구성",
        "Nginx를 통해 도메인 또는 경로 기준으로 내부 API 서버 포트에 프록시하도록 구성",
        "백엔드가 제어 요청을 수신한 뒤 연결 가능한 태블릿을 식별하고 태블릿 측으로 제어 신호 전달",
        "태블릿 BLE 중개 제어와 스마트폰 근거리 직접 BLE 제어를 모두 지원하는 하이브리드 제어 흐름 구현",
        "Redis 기반 메시지 처리와 FCM 푸시 알림으로 락커 배정 및 상태 변경 이벤트 안내",
      ],
      members: [
        "이한솔: App, Tablet용 Backend API 설계 및 구현, 공통 모듈화, AWS EC2/S3/Nginx 인프라 구축, Redis 기반 FCM 푸시 알림 구현",
        "Backend 개발자 1명: Web용 Backend API 설계 및 구현",
        "React 개발자 1명: Web 관리자 페이지 API 연동 및 UI/UX 구현",
        "Flutter App 개발자 1명: 사용자용 스마트폰 App 개발 및 API 연동",
        "Android 외주 개발자 1명: Tablet App 개발 및 Tablet-Locker 간 BLE 통신 제어",
      ],
      achievements: [
        "App / Tablet / Web을 하나의 백엔드 코드베이스에서 관리하면서도 API 서버를 역할별로 분리",
        "공통 모듈 재사용 구조로 도메인 로직, DTO, 유틸, 설정 관리의 중복 감소",
        "태블릿을 BLE 중개기로 활용해 원격 락커 제어 흐름 구현",
        "스마트폰 근거리 직접 제어와 태블릿 중개 제어를 함께 지원",
        "Nginx 기반 라우팅으로 동일 서버에서 복수 API 애플리케이션 운영 구조 마련",
        "Redis와 FCM 기반 실시간 사용자 알림 체계 구성",
      ],
      techGroups: [
        {
          title: "Languages & Frameworks",
          accent: "primary",
          items: ["TypeScript", "NestJS", "Flutter", "Android"],
        },
        {
          title: "Infrastructure & Data",
          accent: "secondary",
          items: ["MySQL", "Redis", "AWS Linux", "AWS EC2", "AWS S3", "Nginx"],
        },
        {
          title: "Messaging & Notification",
          accent: "tertiary",
          items: ["Redis Message Processing", "FCM Push Notification", "BLE Control Flow"],
        },
      ],
    },
  },
  {
    id: "msa-refactoring",
    title: "백엔드 마이크로서비스 전환 & 시스템 리팩토링",
    description:
      "Spring Boot, gRPC, Nginx 기반으로 레거시 백엔드 구조를 서비스 분리와 단일 진입점 구조로 개선한 프로젝트입니다.",
    period: "2024년 9월 25일 → 2025년 6월 15일",
    contribution: "70%",
    tags: ["Spring Boot", "Java", "gRPC", "React", "Nginx", "MySQL"],
    span: "md:col-span-4",
    architectureImages: [
      {
        src: msaReverseProxyArchitecture,
        alt: "리버스 프록시 기반 단일 포트 노출 아키텍처",
      },
      {
        src: msaGrpcArchitecture,
        alt: "MSA와 gRPC 하드웨어 제어 백엔드 아키텍처",
      },
    ],
    githubUrl: "#",
    detail: {
      summary:
        "사내 PC 1대를 Nginx 리버스 프록시로 구성해 외부에는 단일 포트만 노출하고, 도메인/경로 기반으로 내부 웹 서버에 라우팅되도록 설계했습니다. 또한 기존 REST 기반 웹 서버와 하드웨어 제어 기능을 분리하고, 제조사 제공 gRPC SDK를 활용해 장치 연동 책임을 별도 서비스로 분리했습니다.",
      implementations: [
        "Nginx 리버스 프록시 기반 단일 포트 노출 구조 설계",
        "도메인 및 경로 기반 내부 웹 서버 라우팅 구조 구성",
        "RESTful API 설계: 인증/인가, 예외/로깅, Validation, 요청 스키마 합의",
        "도메인별 서비스 분리와 공통 유틸, 에러 핸들러, 응답 규약 모듈화",
        "확장성을 고려한 커스터마이징 DB 설계",
        "N+1, 불필요 I/O 정리, 캐시/DB 인덱싱 협업, 페이징/정렬 규칙 표준화",
        "로그 포맷 표준화, 상태체크 엔드포인트, 기본 지표 트래킹 구성",
      ],
      members: [
        "이한솔: Backend API 설계 및 구현, DB 설계, 서비스 분리, 공통 모듈화, 성능 개선, 모니터링 고도화, 인프라 구축",
        "React 개발자 2명: API 연동, 기존 자사 솔루션 UI/UX 리뉴얼, React/Vite 기반 프론트엔드 개발",
      ],
      achievements: [
        "서비스 확장 및 배포 단위가 명확해져 유지보수성과 확장성 향상",
        "로그, 상태체크, 알림 흐름을 일원화해 장애 분석 및 대응 흐름 단축",
      ],
      techGroups: [
        {
          title: "Languages & Frameworks",
          accent: "primary",
          items: ["Java", "Spring Boot", "gRPC", "React", "Vite"],
        },
        {
          title: "Infrastructure & Data",
          accent: "secondary",
          items: ["MySQL", "Windows Server", "Nginx", "Reverse Proxy"],
        },
        {
          title: "Architecture & Ops",
          accent: "tertiary",
          items: ["MSA", "Service Decoupling", "Health Check", "Logging", "Monitoring"],
        },
      ],
    },
  },
  {
    id: "construction-attendance-sync",
    title: "건설사 출입통제 & 인사정보 동기화 / 출퇴근 자동화",
    description:
      "C# 데몬과 ASP.NET 기반으로 외부 출입인증 장치 데이터를 자사 SQL Server로 동기화하고 출퇴근/노임대장 흐름을 자동화했습니다.",
    period: "2023년 3월 2일 → 2025년 6월 15일",
    contribution: "70%",
    tags: ["C#", "ASP.NET", "Windows Service", "SQL Server", "Windows Server"],
    span: "md:col-span-4",
    architectureImages: [
      {
        src: constructionAttendanceArchitecture,
        alt: "건설사 출입통제 및 인사정보 동기화 아키텍처",
      },
    ],
    githubUrl: "#",
    detail: {
      summary:
        "외부 출입인증 장치와 벤더 연동 프로그램에 구성된 데이터를 자사 서비스에서 활용하기 위해 C# 기반 동기화 데몬을 개발하고, 자사 DB인 SQL Server로 데이터 이관 구조를 구축했습니다. 이를 기반으로 ASP.NET 웹 서비스를 설계·개발하고 운영/관리 기능과 유지보수 기능을 제공했습니다.",
      implementations: [
        "인사 DB와 출입통제 장치 간 데이터 동기화 파이프라인 구축",
        "정합성 검증, 리트라이, 재처리 흐름 구성",
        "출퇴근 자동화 로직 설계: 지연, 중복 처리, 예외 케이스 보정",
        "노임대장 산출 기능 구현",
        "동기화 현황, 오류 대시보드, 수동 재처리 기능을 제공하는 웹 관리 화면 구현",
      ],
      members: [
        "개발 팀원 전원: 고객사별 웹 커스터마이징 서비스 제공 및 유지보수 진행",
      ],
      achievements: [
        "야간 배치 자동화로 수작업과 휴먼 에러 감소 및 처리 안정성 향상",
        "실시간/주기 동기화로 데이터 최신성 확보 및 운영 대응 시간 단축",
        "고객사 요구사항에 맞춘 웹서비스 커스터마이징 제공",
      ],
      techGroups: [
        {
          title: "Languages & Frameworks",
          accent: "primary",
          items: ["C#", ".NET Framework 4.5~4.7.2", "ASP.NET Web"],
        },
        {
          title: "Batch & Automation",
          accent: "secondary",
          items: ["Windows Service", "Task Scheduler", "Daemon Program"],
        },
        {
          title: "Infrastructure & Data",
          accent: "tertiary",
          items: ["SQL Server", "Windows Server", "External Access Control DB"],
        },
      ],
    },
  },
  {
    id: "frontend-infra-attendance",
    title: "프론트엔드 구현 및 인프라 구축",
    description:
      "React/Vite 기반 본사 관리자 페이지와 국가·개소별 근태 통계 대시보드를 구현하고 EC2/Nginx 배포 구조를 구성했습니다.",
    period: "2025년 3월 31일 → 2025년 5월 2일",
    contribution: "50%",
    tags: ["React", "Vite", "Spring Boot", "Flutter", "MySQL", "Nginx"],
    span: "md:col-span-4",
    architectureImages: [],
    githubUrl: "#",
    detail: {
      summary:
        "태블릿에 표시된 QR 또는 근무자가 QR을 촬영하는 방식으로 출퇴근을 기록하는 근태 관리 프로젝트입니다. 약 5개국에 걸친 운영 지점의 근태 현황을 본사에서 통합 관리할 수 있도록 관리자 웹 페이지와 통계 대시보드를 구현했습니다.",
      implementations: [
        "본사 관리자용 웹 페이지 구현",
        "국가 및 개소 등록/관리 기능 제공",
        "근무자 출퇴근 기록 조회 화면 구현",
        "국가별 / 개소별 통계 대시보드 화면 구현",
        "도넛 차트 그래프를 활용한 출퇴근 현황 시각화",
        "AWS EC2 Ubuntu 서버 환경 구성",
        "Nginx로 하나의 DNS 요청을 프론트엔드와 백엔드 서비스로 분기",
      ],
      members: [
        "Backend 개발자 1명: API 설계, DB 설계, 출퇴근 기록/개소 관리/통계 조회 서버 기능 제공",
        "Flutter 개발자 1명: 회원가입, 근무자 개인 출퇴근 관리, 관리자용 개소 단위 통계 확인 기능 구현",
        "이한솔: React/Vite 관리자 페이지 구현, 본사용 국가/개소 등록 관리, 근무자 기록 조회, 대시보드 및 통계 화면 구현",
        "이한솔: AWS EC2 Ubuntu 환경 구성, Nginx 기반 프론트엔드/백엔드 분리 운영, DNS 기반 접근 구조 구성",
      ],
      achievements: [
        "여러 국가와 개소에 분산된 출퇴근 데이터를 본사에서 통합 조회할 수 있는 관리자 페이지 구축",
        "국가별, 개소별 출퇴근 통계를 시각화한 대시보드 제공",
        "웹과 모바일 역할을 분리해 사용자용/관리자용 기능을 명확하게 구성",
        "단일 서버 환경에서 Nginx + AWS EC2 Ubuntu 기반으로 프론트엔드와 백엔드 분리 운영 구조 구성",
        "실제 운영 환경에서 본사가 여러 해외 지점의 근태 현황을 한 번에 파악할 수 있도록 지원",
      ],
      techGroups: [
        {
          title: "Languages & Frameworks",
          accent: "primary",
          items: ["React", "Vite", "Flutter", "Java", "Spring Boot"],
        },
        {
          title: "Infrastructure & Data",
          accent: "secondary",
          items: ["MySQL", "AWS EC2 Ubuntu", "Linux", "Nginx", "DNS Routing"],
        },
        {
          title: "UI & Dashboard",
          accent: "tertiary",
          items: ["Admin Page", "Attendance Dashboard", "Donut Chart", "Filtering UI"],
        },
      ],
    },
  },
  {
    id: "closed-network-visitor-kiosk",
    title: "폐쇄망 방문증 자동 발급 키오스크",
    description:
      "외부 인터넷이 차단된 대형 제조 사업장 3개 지점에서 수기로 하던 방문증 발급을 키오스크 셀프 처리로 자동화한 폐쇄망 프로젝트입니다.",
    period: "2023년 12월 → 2024년 4월",
    tags: ["C#", "ASP.NET", "MS SQL Server", "폐쇄망", "OCR", "장치 연동"],
    span: "md:col-span-4",
    architectureImages: [
            {
                src: kioskArchitecture,
                alt: "폐쇄망 방문증 자동 발급 키오스크 아키텍처",
            },
        ],
    githubUrl: "#",
    detail: {
      summary:
        "예약 확인, 안전교육, 신분증 확인, 방문증 지급으로 이어지던 접수처 수기 업무를 키오스크 셀프 처리로 바꾼 프로젝트입니다. 3개 지점 키오스크마다 로컬 웹 서버를 두고 내부망의 동기화 서버와 연결했으며, 지점당 하루 평균 150~180명(전체 약 450~540명)의 방문객 접수를 처리합니다.",
      designPoints: [
        {
          title: "인터넷 없이 외부 명단을 동기화",
          description:
            "예약자 명단은 협력사 시스템이 관리하므로 뷰 테이블을 주기적으로 폴링해 별도로 구축한 동기화 서버(MS SQL Server)로 옮기고, 각 키오스크는 내부망으로 동기화 서버에 접근해 예약 정보를 조회하고 방문 이력과 얼굴 인증 정보를 수정·등록하게 했습니다.",
        },
        {
          title: "키오스크별 로컬 웹 서버",
          description:
            "키오스크 PC마다 ASP.NET 웹 서버를 띄워 화면과 장치 제어를 지점 안에서 처리했고, 안내 데스크(프론트)에서는 같은 내부망으로 각 키오스크 웹 서버에 접속해 대시보드와 관리자 페이지를 사용하도록 구성했습니다.",
        },
        {
          title: "대리 신청 대응",
          description:
            "신청자와 실제 방문자가 다를 수 있다는 점을 고려해 첫 방문 시 얼굴 인증 정보를 등록하는 흐름을 설계했습니다.",
        },
        {
          title: "장치 흐름을 하나로 연결",
          description:
            "신분증 스캐너 OCR 판독값을 예약 정보와 대조하고, 일치하면 신분증 보관함의 빈 슬롯에 보관한 뒤 방문증을 자동 발급하는 장치 연동을 구현했습니다.",
        },
      ],
      implementations: [
        "예약 확인 → 안전교육 → 신분증 확인 → 방문증 지급 키오스크 화면 흐름",
        "뷰 테이블 폴링 기반 예약자 명단 동기화",
        "신분증 스캐너(OCR)·신분증 보관함·방문증 발급 모듈 연동",
        "동기화 서버 구성과 키오스크-동기화 서버 내부망 통신",
        "키오스크별 로컬 웹 서버와 안내 데스크용 대시보드·관리자 페이지",
      ],
      troubleshooting: [],
      members: ["이한솔: 풀스택 개발 (풀스택 2명·퍼블리셔 1명으로 시작, 중도 퇴사로 남은 범위를 단독 완료)"],
      achievements: [
        "접수처 수기 업무를 키오스크 셀프 처리로 자동화",
        "폐쇄망 환경에서 외부 명단 동기화와 장치 연동을 끝까지 완료",
      ],
      techGroups: [
        {
          title: "Languages & Frameworks",
          accent: "primary",
          items: ["C#", "ASP.NET"],
        },
        {
          title: "Infrastructure & Data",
          accent: "secondary",
          items: ["MS SQL Server", "내부망(폐쇄망)", "동기화 서버", "키오스크별 로컬 웹 서버"],
        },
        {
          title: "Device Integration",
          accent: "tertiary",
          items: ["키오스크", "신분증 스캐너 OCR", "신분증 보관함", "방문증 발급 모듈"],
        },
      ],
    },
  },
  {
    id: "closed-network-secure-id-card",
    title: "폐쇄망 보안 사원증 발급 시스템 (철도 운영사)",
    description:
      "철도 운영사의 복제 가능한 RFID 사원증을 복제 방지 DESFire 카드로 전환하고, 고객사 내부망에서 카드 프린터를 직접 제어하는 발급 체계를 구축했습니다.",
    period: "2023년 9월 → 2023년 11월",
    tags: ["C#", "ASP.NET", "MS SQL Server", "폐쇄망", "MIFARE DESFire"],
    span: "md:col-span-4",
    architectureImages: [
            {
                src: idCardArchitecture,
                alt: "폐쇄망 보안 사원증 발급 시스템 아키텍처",
            },
        ],
    githubUrl: "#",
    detail: {
      summary:
        "철도 운영사에서 보안 기능이 없는 일반 RFID 사원증이 복제되어 부정 출퇴근에 쓰이는 문제를 막기 위한 프로젝트입니다. 새 장비를 들이는 대신 기존 출입 단말기의 DESFire 카드 등록 기능을 활용해 복제 방지가 가능한 카드 발급 체계로 전환했습니다.",
      designPoints: [
        {
          title: "요구사항 우선순위에서 출발한 기술 선택",
          description:
            "최우선 목표가 복제 카드 차단이었기 때문에 단말기는 그대로 두고 사원증만 DESFire 카드로 바꾸는 방식을 택했습니다.",
        },
        {
          title: "장치 기능은 데몬으로 분리",
          description:
            "카드 프린터의 라미네이트 코팅처럼 장치 고유 기능이 필요한 부분은 웹의 발급 요청을 받아 프린터를 직접 제어하는 백그라운드 데몬으로 분리했습니다.",
        },
      ],
      implementations: [
        "고객사 내부망에 DB 서버를 구축하고 기존 인사정보를 이관해 발급에 활용",
        "웹 발급 요청을 받아 카드 프린터를 제어하는 백그라운드 데몬 개발",
        "DESFire 카드 등록과 발급 흐름 구현",
      ],
      troubleshooting: [],
      members: ["이한솔: 2인 개발 중 웹·데몬·DB 구성"],
      achievements: [
        "복제 가능한 사원증을 복제 방지 카드 체계로 전환",
        "인터넷이 닿지 않는 고객사 내부망에 서버와 발급 장치를 직접 구성",
      ],
      techGroups: [
        {
          title: "Languages & Frameworks",
          accent: "primary",
          items: ["C#", "ASP.NET", "Background Daemon"],
        },
        {
          title: "Infrastructure & Data",
          accent: "secondary",
          items: ["MS SQL Server", "고객사 내부망 DB 서버"],
        },
        {
          title: "Security & Device",
          accent: "tertiary",
          items: ["MIFARE DESFire", "카드 프린터 연동"],
        },
      ],
    },
  },
];
