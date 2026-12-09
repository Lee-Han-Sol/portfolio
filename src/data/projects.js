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
            "주문·송장을 기준으로 작업 배치부터 패킹·창고 이관·출고·배송 상태까지 추적하는 현장 운영 시스템입니다. 평시 일 약 200건, 명절 성수기 일 2,000~4,000건의 송장을 처리합니다.",
        period: "2026년 8월 → 현재 (납품 완료, 유지보수 중)",
        tags: ["Java", "Spring Boot", "JPA", "PostgreSQL", "React", "TypeScript"],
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
                "주문·송장을 기준으로 작업 배치, 프리패킹, 패킹, 창고 이관, 출고, 배송 상태까지 출고 현장의 단계별 흐름을 추적하는 운영 시스템입니다. 백엔드와 프런트엔드(웹)를 주 담당으로 구현했고, 운영 배포까지 함께 다뤘습니다. 현장 PC에서 쓰는 Electron 작업대 프로그램은 설계 기준 수립에 참여했고, 후반에는 응답 유실 복구와 녹화 영상 경로 보고 등 수정 작업을 맡았습니다.",
            designPoints: [
                {
                    title: "대량 목록 조회를 DB 집계·페이지 조회로",
                    description:
                        "전체 엔티티를 불러와 애플리케이션에서 집계하던 감사로그·업무마감·통계·창고·회수·배송조회를 DB 그룹 집계와 서버 페이지 조회, 운영 조회용 복합 인덱스, 요약 테이블로 바꿨습니다. 송장이 늘어난 성수기 규모에서도 목록이 한 번에 읽는 데이터 양이 페이지 단위로 제한됩니다.",
                },
                {
                    title: "예외·마감·감사 이력을 한 흐름으로",
                    description:
                        "보류·취소 요청·회수와 사무실 문의 사유를 예외센터에 모으고, 취소 확인 대기 건이 있으면 업무 마감을 차단하며 마감 재개 이력을 남겼습니다. 송장 재발급·작업자 연결 변경 같은 주요 변경은 감사 로그로 기록해 검색과 변경 전후 비교로 추적할 수 있게 했습니다.",
                },
                {
                    title: "세션 경합과 응답 유실 복구",
                    description:
                        "동시 토큰 교체로 세션이 끊기거나 작업 시작·종료 응답이 유실되면 작업대 연결이 서버에 남는 문제를, 토큰 교체 경합 세션 보호와 실행별 연결 상태 조회 API, 만료 세션 자동 오프라인 처리로 해결했습니다. 응답이 유실되거나 배포 중이어도 복구 경로가 있습니다.",
                },
                {
                    title: "배송조회 워커 부하 제어",
                    description:
                        "외부 택배사 대량 조회를 영속 갱신 작업 큐로 처리하고 워커를 전역 동시 2건, 선택 송장 수동 갱신을 100건 단위로 제한했습니다. 오류 유형을 구분해 불필요한 재시도를 줄였고, 전체 송장 부하와 구간별 처리 속도를 측정하는 진단 테스트를 작성했습니다.",
                },
            ],
            implementations: [
                "패킹 스캔·프리패킹·작업 배치·창고 보관·출고 대기 등 출고 현장 단계별 흐름 구현",
                "Access Token 발급과 Refresh Token 회전, 재사용 탐지 시 세션 폐기, 사용자 상태·자격 증명 버전 검증",
                "서버 페이지 조회, 목록 요약 테이블, 인덱스 추가, 단계별 DB 집계로 배송조회·창고·업무마감 조회 개선",
                "감사 로그 기록·조회, 스캔 단위 묶음 보기, 변경 전후 비교와 변경 요약 타임라인",
                "삭제된 배송 데이터 7일 복구, 녹화 영상 누락 시 재생 요청에서 NAS를 다시 확인해 복구",
                "Electron 작업대 프로그램 설계 기준 수립 참여 및 후반 수정 작업(응답 유실 복구, 녹화 영상 경로 보고, NAS 패킹 영상 색인, SFTP 재생 중계)",
                "EC2 원클릭 배포 스크립트, 헬스체크 실패 시 백엔드 복구, 배포 버전에서 최신 스키마까지 순차 적용 검증",
                "패킹 PC 장비 등록 관리, 전체 송장 부하 및 구간별 처리 속도 측정 테스트",
            ],
            troubleshooting: [],
            members: [
                "이한솔: 백엔드·프런트엔드(웹) 주 담당",
            ],
            achievements: [
                "평시 일 약 200건, 명절 성수기 일 2,000~4,000건의 송장을 처리하는 현장 운영 시스템 납품, 유지보수 중",
                "예외·마감·감사 이력을 하나의 흐름으로 추적할 수 있게 구성",
                "응답 유실이나 배포 중에도 세션과 작업대 연결이 서버에 남지 않도록 복구 경로 확보",
                "동시 요청 수와 재시도를 코드로 제한하고, 부하와 구간별 처리 속도를 직접 측정할 수 있는 진단 테스트 마련",
            ],
            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["Java", "Spring Boot", "JPA", "Spring Security", "Spring Batch", "React", "TypeScript", "TanStack Query"],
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
        period: "2026년 7월 → 2026년 11월 (납품 완료, 유지보수 중)",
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
                "광고주·매체 집계·청구서·인보이스·입금 정산으로 이어지는 업무를 구현한 ERP입니다. 청구·정산 모듈을 중심으로 백엔드(Spring Boot, QueryDSL, Flyway)와 프런트엔드(React, TanStack, 한/일 다국어)를 함께 담당했고, 일본 법정 기준의 연차·결재 기능도 구현했습니다.",
            designPoints: [
                {
                    title: "청구서 발행·재발행의 동시·중복 처리 방지",
                    description:
                        "묶음 발행·재발행·이전달 복사에 동시·중복 요청이 겹치면 금액이 원본을 넘거나 같은 청구서가 중복 발송될 수 있었습니다. 묶음 발행의 잠금 순서를 통일하고, 재발행 중복 등록과 확정 청구서 중복 발송, 월별 매출 원천의 중복 합산을 서버 규칙으로 차단했습니다.",
                },
                {
                    title: "연차 이력과 동시 변경 방지",
                    description:
                        "수기로 관리하던 연차를 시스템으로 옮기며 부여·소멸·조정을 모두 이력으로 남기고, 결재 대기분까지 합산해 초과 신청을 막았습니다. 완료 건의 취소는 확인 시점의 요청 버전을 검증해 동시에 상태가 바뀌어도 잘못 처리되지 않게 했습니다.",
                },
                {
                    title: "대량 조회를 DB 페이지 조회로",
                    description:
                        "애플리케이션 메모리에서 처리하던 매체집계의 필터·페이지 분할과 반복 계산을 DB 조회로 옮기고, 미수 계산 결과를 저장해 DB 페이지 조회로 바꿨습니다. 원본 SQL과 결과가 같은지와 실행계획을 테스트로 검증하고 기록했습니다.",
                },
                {
                    title: "광고비 일별 대량 수신",
                    description:
                        "외부 시스템이 보내는 일별 광고비 파일을 원본 보관 후 비동기로 수신하고, MySQL 기반 배치 중복 방지(nonce)와 파일 손상 검증, 재시도 처리를 구현했습니다. 같은 내용의 재수집은 하위 반영을 생략했습니다.",
                },
            ],
            implementations: [
                "선불·후불 청구서, 인보이스 발행·재발행, 수동 청구서 발송, 인쇄용 PDF 양식",
                "여러 세트 통합 메일 발송과 발송 이력(첨부 청구서·파일명) 기록",
                "영업(복수 연락처 API·검색, 계약 상태 정책), 매체 집계(원본 파일 반영 전 변경 내역 확인), 전자문서 보관",
                "부서 단위 권한, 선불·후불 권한 분리와 조직 범위·현재 담당자 기준 권한, 권한 정책 회귀 테스트",
                "접근 IP 제어(전달 헤더 위조 차단, 관리자 자기 잠금 방지), 로그 민감정보 마스킹, DB 오류 원문 노출 차단, 리프레시 토큰 저장소 MySQL 전환",
                "일본 법정 연차 부여 기준, 휴가 종류별 차감 설정, 휴가 취소 요청",
                "청구서·인보이스 PDF 보관 실패 시 롤백 검증, 신규 DB의 Flyway 자동 실행과 설치 중단 후 재시도 검증",
                "한/일 다국어 UI, Vitest·Playwright 테스트, 외부 연동 규격 문서화",
            ],
            troubleshooting: [],
            members: ["이한솔: 풀스택(청구·정산 중심)"],
            achievements: [
                "프런트·백엔드 합산 PR 약 160건으로 기능 단위 병합",
                "같은 요청이 겹쳐 들어와도 금액 초과와 중복 발송을 서버 규칙으로 차단",
                "광고비 2,500묶음 수신 부하와 gzip JSONL 대량 처리를 테스트로 실측하고 기록",
                "Mock 서버 의존을 걷어내 화면 테스트와 API 호출 테스트를 분리(전체 182개 테스트 파일)하고, 간헐 실패하던 테스트 대기 시간을 1초에서 5초로 조정해 CI 무작위 중단 감소",
            ],
            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["Java", "Spring Boot", "JPA", "QueryDSL", "React", "TypeScript", "TanStack", "Zustand"],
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
            "GPU 공급 노드에 작업을 배정·실행하고 이용 내역을 정산하는 작업형 GPU 공유 서비스의 0→1 MVP로, 서버·웹·노드 에이전트를 개발하고 있습니다.",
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
                    title: "배정 규칙과 자원 보호",
                    description:
                        "노드 제공 시간대, GPU 여유, 최소 에이전트 버전을 배정 조건에 반영하고, 장비 구성이 승인 때와 달라지면 배정을 멈추고 운영자 재승인을 받도록 했습니다. 컨테이너 시작 전 노드 실패가 3회 연속이면 자동 점검 상태로 전환하고, 사용자별 동시 실행 작업 수와 작업 최대 실행시간(48시간)에 상한을 두었습니다.",
                },
                {
                    title: "컨테이너 격리와 민감정보 보호",
                    description:
                        "컨테이너 시작 직후 네트워크 차단·비루트·권한 제거·메모리/프로세스 한도를 검증해 어긋나면 즉시 중단하고, 서버로 보내는 로그의 비밀값을 마스킹했습니다. 패키지는 Trivy 스캔을 거친 것만 승인하고, 폐기 토큰 사용·격리 점검 위반 같은 이상 징후를 감지해 운영자에게 메일로 알립니다.",
                },
                {
                    title: "결정 기록 문서",
                    description:
                        "스케줄러 배정 조건, 1차 범위에서 뺄 기능, 목록의 검색·필터·페이지·합계를 서버가 처리한다는 원칙 같은 주요 판단을 결정 기록으로 남겨, 조건이 바뀔 때 근거를 다시 확인할 수 있게 했습니다.",
                },
            ],
            implementations: [
                "GPU 모델·VRAM 기준 요율과 정산 원장, 정산 합계 서버 계산과 이용료 계산 단위 테스트",
                "세션 강화, 소속별 권한, 고정 토큰 제거, 운영자 행동 감사 기록",
                "목록 검색·필터·페이지 분할·합계 집계를 서버 처리로 일괄 전환, 작업 선택을 서버 검색 콤보박스로 변경",
                "DB 일일 백업·복원 스크립트와 인수인계 문서, 배포 시 백업 크론 등록",
                "저장소 정리 안전장치(쓰는 작업이 남아 있으면 삭제하지 않음, 정리 비율 상한, DB·저장소 짝 확인)",
                "작업 신청·상세(GPU 지표 그래프), 노드·공지·정산 운영 화면",
                "노드 에이전트: 등록, 사전 점검(doctor), deb/RPM 패키징, GPU별 동시 실행, 이미지 자동 정리",
                "노드 에이전트: 입력 URL 만료 시 새 URL로 이어받기, 입력 크기·디스크 여유 확인, 재부팅·컨테이너 유실로 끊긴 실행 보고, 단일 실행 잠금",
                "인수 시험 스크립트와 점검 단계별 자동 시험, 노드 에이전트 E2E 테스트, 다중 GPU·네트워크 단절·재부팅 시나리오의 실물 검수 시험",
            ],
            troubleshooting: [],
            members: ["이한솔: 서버·웹·노드 에이전트 개발"],
            achievements: [
                "노드 장애와 장시간 실행을 자동으로 감지·제한하고, 사용자별 자원 사용을 상한 안에서 관리",
                "보안 검토와 이상 징후 감지·알림, 운영자 행동 추적을 서비스 시작 단계부터 반영",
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
    title: "BLE 무인 락커 시스템 (사내 PoC)",
    description:
      "사내 PoC로 시작해 시연까지 진행한 무인 락커 시스템입니다. NestJS 기반 App·Tablet·Web API를 분리하고, BLE 원격·근거리 제어와 BullMQ 예약 푸시 알림을 구성했습니다.",
    period: "2024년 8월 5일 → 2025년 6월 15일",
    contribution: "50%",
    tags: ["NestJS", "TypeScript", "MySQL", "Redis", "BullMQ", "FCM", "Nginx"],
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
      designPoints: [
        {
          title: "원격·근거리 하이브리드 제어",
          description:
            "BLE는 근거리 통신이라 헬스장 밖 요청이나 관리 페이지의 오픈 명령이 락커에 직접 닿지 못했습니다. 원격 요청은 태블릿 중개기가 락커를 제어하고, 스마트폰이 가까이 있으면 BLE로 직접 제어하는 흐름으로 구현했습니다.",
        },
        {
          title: "예약 푸시 알림과 재시도",
          description:
            "이용 시간 알림과 이용 기간 만료 알림을 Redis 기반 BullMQ 지연 작업으로 등록해 시각에 맞춰 발송하고, 발송 성공·실패 상태를 저장했습니다. 발송이 실패하면 텀을 두고 최대 3회까지 다시 시도합니다.",
        },
      ],
      implementations: [
        "NestJS 기반 모노레포 구조로 App API / Tablet API / Web API를 분리해 독립 프로세스로 실행",
        "공통 도메인 엔티티, DTO, 유틸리티, 설정/인프라 모듈을 분리해 재사용 가능하도록 구성",
        "Nginx를 통해 도메인 또는 경로 기준으로 내부 API 서버 포트에 프록시하도록 구성",
        "백엔드가 제어 요청을 수신한 뒤 연결 가능한 태블릿을 식별하고 태블릿 측으로 제어 신호 전달",
        "태블릿 BLE 중개 제어와 스마트폰 근거리 직접 BLE 제어를 모두 지원하는 하이브리드 제어 흐름 구현",
        "Redis(BullMQ) 지연 작업 기반 FCM 예약 푸시(이용 시간·만료 알림, 발송 상태 저장, 실패 시 최대 3회 재시도)",
      ],
      members: [
        "이한솔: App, Tablet용 Backend API 설계 및 구현, 공통 모듈화, AWS EC2/S3/Nginx 인프라 구축, Redis(BullMQ) 기반 FCM 예약 푸시 알림 구현",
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
        "BullMQ 기반 예약 푸시 알림과 발송 상태·재시도 체계 구성",
        "원격·근거리 요청을 함께 처리하는 제어 흐름으로 시연 완료",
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
          items: ["BullMQ Delayed Jobs", "FCM Push Notification", "BLE Control Flow"],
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
        "사내 서버 1대를 Nginx 리버스 프록시로 구성해 외부에는 단일 포트만 노출하고, 도메인/경로 기반으로 내부 웹 서버에 라우팅되도록 설계했습니다. 또한 기존 REST 기반 웹 서버와 하드웨어 제어 기능을 분리하고, 제조사 제공 gRPC SDK를 활용해 장치 연동 책임을 별도 서비스로 분리했습니다. DB 프로시저에 있던 프로세스 로직을 Spring Boot 소스로 옮기고, 프런트엔드·백엔드 분리와 GitHub 도입으로 협업 체계를 정리했습니다.",
      designPoints: [
        {
          title: "장치 제어를 독립 서비스로",
          description:
            "제조사 관리 프로그램 DB를 polling하던 구조를, 제조사 gRPC SDK로 장치 제어를 직접 구현한 서비스로 전환하고 웹 서버에서 분리했습니다. 게이트웨이 이벤트를 실시간 구독해 자사 DB에 저장하고, 연결이 복구되면 끊긴 동안 장치에 쌓인 로그를 모두 가져와 이벤트 누락을 막았습니다.",
        },
        {
          title: "프로시저 로직을 백엔드 소스로",
          description:
            "로직을 보려면 DB를 열어 프로시저를 확인해야 했던 구조를 Java·Spring Boot 백엔드 소스로 옮겨, 소스와 변경 이력으로 로직을 확인할 수 있게 했습니다.",
        },
        {
          title: "프런트·백엔드 분리와 협업 체계",
          description:
            "한 코드베이스에 묶여 퍼블리셔 작업 전에는 백엔드를 진행할 수 없던 구조를 React 프런트와 백엔드로 분리하고, GitHub 도입과 API 스키마 문서화·인터페이스 합의·리뷰 프로세스를 정착시켰습니다.",
        },
        {
          title: "단일 진입점 구성",
          description:
            "사내 서버 1대에서 Nginx 리버스 프록시로 외부에는 단일 포트만 노출하고, 도메인·경로 기준으로 내부 서비스에 라우팅했습니다. 게이트웨이·웹 서버·WAS는 Docker로 구성했습니다.",
        },
      ],
      implementations: [
        "Nginx 리버스 프록시 기반 단일 포트 노출 구조 설계",
        "도메인 및 경로 기반 내부 웹 서버 라우팅 구조 구성",
        "RESTful API 설계: 인증/인가, 예외/로깅, Validation, 요청 스키마 합의",
        "도메인별 서비스 분리와 공통 유틸, 에러 핸들러, 응답 규약 모듈화",
        "확장성을 고려한 커스터마이징 DB 설계",
        "DB 인덱싱 협업, 페이징·정렬 규칙 표준화",
        "gRPC 장치 제어 기능 구현: 사용자 등록, 문 제어, 장치 설정, 장치 로그 확인, 출입 그룹·권한 설정",
        "로그 포맷 표준화, 상태체크 엔드포인트, 기본 지표 트래킹 구성",
      ],
      members: [
        "이한솔: Backend API 설계 및 구현, DB 설계, 서비스 분리, 공통 모듈화, 성능 개선, 모니터링 고도화, 인프라 구축",
        "React 개발자 2명: API 연동, 기존 자사 솔루션 UI/UX 리뉴얼, React/Vite 기반 프론트엔드 개발",
      ],
      achievements: [
        "장치 제어를 독립 서비스로 분리해 제조사 관리 프로그램 문제가 자사 웹 서비스로 전파되던 구조 해소",
        "제조사 DB polling을 없애고 장치 데이터를 자사 DB에 직접 저장, 연결 복구 시 로그 누락 방지",
        "퍼블리셔 작업을 기다리지 않고 백엔드 작업을 먼저 진행할 수 있게 되어 협업 병목 개선",
        "프로시저 로직을 백엔드 소스와 변경 이력으로 확인 가능",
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
          items: ["MySQL", "Windows Server", "Docker", "Nginx", "Reverse Proxy"],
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
      designPoints: [
        {
          title: "마지막 동기화 시각 기반 자동 수집",
          description:
            "장치 연결이 끊겼다 복구되면 날짜를 지정해 로그를 수동으로 수집해야 했던 방식을, 제조사 DB의 로그 등록 시각과 자사 DB에 저장한 마지막 동기화 시각을 기준으로 이후 로그만 자동으로 가져오게 바꿨습니다. 끊김 후 복구된 로그는 장치 자체 시간(UTC)을 기준으로 처리했습니다.",
        },
        {
          title: "출퇴근·노임대장 자동화와 재처리",
          description:
            "원본 로그를 바탕으로 지연·중복·예외 케이스를 보정한 출퇴근 데이터를 만들고 노임대장을 야간 배치로 산출했습니다. 동기화 현황·오류 대시보드와 수동 재처리 화면으로 문제를 바로 확인하고 복구할 수 있게 했습니다.",
        },
      ],
      implementations: [
        "출입인증 장치 로그를 자사 SQL Server로 옮기는 동기화 데몬 개발, 마지막 동기화 시각 기반 자동 수집",
        "정합성 검증, 리트라이, 재처리 흐름 구성",
        "출퇴근 자동화 로직 설계: 지연, 중복 처리, 예외 케이스 보정",
        "노임대장 산출 야간 배치 구현",
        "동기화 현황, 오류 대시보드, 수동 재처리 기능을 제공하는 웹 관리 화면 구현",
      ],
      members: [
        "개발 팀원 전원: 고객사별 웹 커스터마이징 서비스 제공 및 유지보수 진행",
      ],
      achievements: [
        "연결 끊김으로 쌓인 로그를 날짜를 지정해 수집하던 작업을 없애고, 복구 시 끊긴 구간 로그를 자동 동기화",
        "출퇴근 자동화와 노임대장 야간 배치로 수작업 처리 흐름 자동화",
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
    title: "해외 지점 근태 관리 – 관리자 웹·대시보드 및 인프라",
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
      designPoints: [
        {
          title: "시차를 날짜 기준 집계로",
          description:
            "한국 본사에서 볼 때 지점마다 시차로 일별 기준이 달라지는 문제를, 시간이 아닌 날짜 기준으로 집계해 해소했습니다. 이미 근무 시간인 지점은 당일 출근 데이터로, 출근 전인 지점은 출근 전 상태로 집계했습니다.",
        },
        {
          title: "휴가·출장을 반영한 출근 현황",
          description:
            "미리 등록된 휴가·출장 데이터를 반영해 지점별 근무자·출근 예정·휴가·출장·미출근 인원을 도넛 차트와 통계표로 함께 보여 주었습니다.",
        },
      ],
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
        "본사에서 어느 시각에 보더라도 지점별 통계의 날짜 기준이 일관되도록 집계",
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
            "신청자와 실제 방문자가 다를 수 있다는 점을 고려해 첫 방문 시 얼굴 인증 정보를 등록하고 재방문 시 매칭하는 흐름을 설계했습니다. 2년간 재방문이 없으면 개인정보보호법에 따라 정보를 파기합니다.",
        },
        {
          title: "서로 다른 장치를 하나의 흐름으로",
          description:
            "웹만으로 제어할 수 없는 신분증 스캐너·보관함·얼굴 인증 장치는 키오스크별 데몬으로 분리했습니다. OCR(Tesseract)로 읽은 이름·생년월일을 예약 정보와 대조하고(부분 일치·초성 매칭, 180도 회전 재시도), 보관함은 제조사 RS-485 명세에 맞춰 라인(30칸)별 COM 포트로 제어했으며, 32비트 디스펜서와 64비트 얼굴 인증 장치의 빌드 호환을 맞췄습니다.",
        },
      ],
      implementations: [
        "예약 확인 → 안전 시험(1년 이수 기간 관리) → 동의 → 얼굴 인증 → 신분증 확인·보관 → 방문증 지급, 반납 시 신분증 회수까지 키오스크 화면 흐름",
        "뷰 테이블 폴링 기반 예약자 명단 동기화",
        "신분증 스캐너(OCR)·신분증 보관함(RS-485)·방문증 디스펜서·얼굴 인증 장치(Q-Face) 연동",
        "동기화 서버 구성과 키오스크-동기화 서버 내부망 통신",
        "키오스크별 로컬 웹 서버와 안내 데스크용 대시보드·관리자 페이지",
      ],
      troubleshooting: [],
      members: ["이한솔: 풀스택 개발 (풀스택 2명·퍼블리셔 1명으로 시작, 중도 퇴사로 남은 범위를 단독 완료)"],
      achievements: [
        "접수처 수기 업무를 키오스크 셀프 처리로 자동화",
        "폐쇄망 환경에서 외부 명단 동기화와 장치 연동을 끝까지 완료",
        "3개 지점에서 지점당 일 150~180명의 방문객 접수를 키오스크로 처리",
        "개발 도중 팀원 이탈 후 남은 범위를 단독으로 마무리해 납품",
      ],
      techGroups: [
        {
          title: "Languages & Frameworks",
          accent: "primary",
          items: ["C#", "ASP.NET (.NET Framework 4.8.x)"],
        },
        {
          title: "Infrastructure & Data",
          accent: "secondary",
          items: ["MS SQL Server", "내부망(폐쇄망)", "동기화 서버", "키오스크별 로컬 웹 서버"],
        },
        {
          title: "Device Integration",
          accent: "tertiary",
          items: ["키오스크", "신분증 스캐너 OCR(Tesseract)", "신분증 보관함(RS-485)", "방문증 디스펜서", "얼굴 인증 장치(Q-Face)"],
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
        "철도 운영사에서 보안 기능이 없는 일반 RFID 사원증이 복제되어 부정 출퇴근에 쓰이는 문제를 막기 위한 프로젝트입니다. 새 장비를 들이는 대신 기존 출입 단말기의 DESFire 카드 등록 기능을 활용해 복제 방지가 가능한 카드 발급 체계로 전환했습니다. 수기로 하던 인사정보 동기화를 자동화하고, 활용하지 못하던 라미네이팅 카드 프린터를 발급에 연동했습니다.",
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
        {
          title: "수기 인사정보 동기화 자동화",
          description:
            "고객사 인사정보 DB의 등록·삭제를 출입통제 프로그램(BioStar)에 반영하는 동기화를 자동화하고, 내부망 DB에 필요한 테이블을 동료와 함께 정의해 인사정보를 이관했습니다.",
        },
        {
          title: "현장 설정 변경 대비",
          description:
            "서버 IP가 바뀌거나 등록·수정을 관리자 PC로 제한해야 할 때를 대비해 설정 파일로 바꿀 수 있게 하고, 인수인계 문서에 변경 방법을 남겼습니다.",
        },
      ],
      implementations: [
        "고객사 내부망에 DB 서버를 구축하고, 필요한 테이블(ERD)을 동료와 함께 설계해 기존 인사정보 이관",
        "인사정보 → 출입통제 프로그램(BioStar) 등록·삭제 동기화 자동화",
        "웹 발급 요청을 받아 카드 프린터(라미네이트 코팅)를 직접 제어하는 백그라운드 데몬 개발",
        "DESFire 카드 등록과 발급 흐름: 사원증 앞뒷면 시안 미리보기, 발급 회차 기록, 스마트카드 쓰기, 분실 시 카드 회수, 발급 현황 조회·엑셀 내려받기",
      ],
      troubleshooting: [],
      members: [
        "이한솔: 카드 프린터 제어 데몬, DESFire 카드 발급 체계, 인사정보 동기화 자동화 개발, 내부망 DB 테이블 설계 (동료와 2인 개발)",
      ],
      achievements: [
        "복제 가능한 사원증을 복제 방지 DESFire 카드 체계로 전환해 카드 오남용 위험 감소",
        "수기로 하던 인사정보 동기화 자동화",
        "활용하지 못하던 라미네이팅 프린터를 사원증 발급에 활용",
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
