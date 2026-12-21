import { FaAws, FaGithub, FaJava } from "react-icons/fa6";
import {
    SiDocker,
    SiNestjs,
    SiNodedotjs,
    SiPostgresql,
    SiMysql,
    SiReact,
    SiRedis,
    SiTerraform,
} from "react-icons/si";
import { DiDotnet, DiMsqlServer } from "react-icons/di";

// symbol: Material Symbols 아이콘 이름 (react-icons 아이콘이 없는 개념 항목용)
// note: 실무가 아닌 개인 프로젝트 경험 등 구분 표시
export const skillGroups = [
    {
        title: "Backend",
        items: [
            {
                name: "Java · Spring Boot",
                description:
                    "OMS·ERP 백엔드. JPA·QueryDSL 조회 구조 개선, Spring Security 인증, Flyway 마이그레이션",
                icon: FaJava,
            },
            {
                name: "Node.js · TypeScript",
                description:
                    "NestJS 모노레포 API 분리(BLE 락커), GPU 플랫폼 웹 API·에이전트 게이트웨이·스케줄러, Fastify(개인)",
                icon: SiNodedotjs,
            },
            {
                name: "NestJS · Fastify",
                description: "NestJS로 App·Tablet·Web API 프로세스 분리, Fastify Route Schema 기반 API 문서화(개인)",
                icon: SiNestjs,
            },
            {
                name: "C# · ASP.NET",
                description: "폐쇄망 키오스크·사원증 발급 웹 서버, 장치 제어 데몬, 출입 로그 동기화 Windows Service",
                icon: DiDotnet,
            },
        ],
    },
    {
        title: "Database & Performance",
        items: [
            {
                name: "PostgreSQL",
                description:
                    "실행계획(EXPLAIN ANALYZE)으로 JIT 병목 확인, 쓰기 시 요약 테이블·트리거, Advisory Lock·부분 유니크 인덱스",
                icon: SiPostgresql,
            },
            {
                name: "MySQL",
                description: "청구·정산 데이터 모델링, DB 페이지 조회 전환과 결과 동일성 검증, Nonce 저장소",
                icon: SiMysql,
            },
            {
                name: "MS SQL Server",
                description: "출입 장치 로그 동기화, 폐쇄망 내부 DB 서버 구성과 인사정보 이관",
                icon: DiMsqlServer,
            },
            {
                name: "Redis",
                description: "BullMQ 지연 작업 큐 기반 예약 푸시와 재시도(BLE 락커)",
                icon: SiRedis,
            },
        ],
    },
    {
        title: "Architecture & Integrity",
        items: [
            {
                name: "비동기 처리 · 외부 연동",
                description: "동기 JSON 연동을 파일 접수 + 워커 비동기 반영으로 전환, 상태 조회·체크포인트 재처리(ERP)",
                symbol: "sync_alt",
            },
            {
                name: "동시성 · 멱등성",
                description: "청구서 묶음 발행 잠금 순서, Nonce 재전송 방지와 배치 ID·파일 바이트 기반 중복 접수 판단, DB 제약조건",
                symbol: "lock",
            },
            {
                name: "장치 연동 · gRPC",
                description: "G-SDK로 장치 이벤트를 실시간 구독하고 연결 복구 시 미수집 로그 재수집(마이즈)",
                symbol: "hub",
            },
            {
                name: "이벤트 기반 구조",
                description: "Transactional Outbox, SNS·Lambda Fan-out 알림",
                note: "개인 프로젝트",
                symbol: "bolt",
            },
        ],
    },
    {
        title: "Infra & 운영",
        items: [
            {
                name: "AWS",
                description: "EC2·S3 기반 서비스 배포, SNS·Lambda·IAM Instance Profile(개인 프로젝트)",
                icon: FaAws,
            },
            {
                name: "Docker · Nginx",
                description: "Docker Compose 배포, Nginx 리버스 프록시로 단일 진입점과 도메인·경로 라우팅",
                icon: SiDocker,
            },
            {
                name: "GitHub Actions",
                description: "CI 테스트 실행과 main 반영 시 EC2 자동 배포",
                icon: FaGithub,
            },
            {
                name: "Terraform",
                description: "SNS·Lambda·IAM 리소스를 코드로 구성",
                note: "개인 프로젝트",
                icon: SiTerraform,
            },
        ],
    },
    {
        title: "Quality & 협업",
        items: [
            {
                name: "부하 · 성능 테스트",
                description: "대량 수신 부하 테스트, 접수 시간과 실제 반영 시간을 구분해 측정·기록",
                symbol: "speed",
            },
            {
                name: "자동화 테스트",
                description: "Testcontainers 통합·회귀 테스트, Vitest·Playwright, 권한 정책 회귀 테스트",
                symbol: "fact_check",
            },
            {
                name: "Claude Code · Codex",
                description: "상위 모델이 작업을 분해해 경량 모델에 위임하고 결과를 검토하도록 구성. 변경 사항은 직접 리뷰하고 단위·통합·회귀 테스트로 검증",
                symbol: "fact_check",
            },
            {
                name: "개발 규칙 관리 · 자동화",
                description: "CLAUDE.md와 AGENTS.md에 프로젝트별 개발 규칙을 기록하고 MCP·Skills·Hooks로 반복 작업 자동화",
                symbol: "description",
            },
            {
                name: "설계 결정 기록",
                description: "배정 조건·범위·목록 처리 원칙 같은 결정과 근거를 문서로 관리",
                symbol: "description",
            },
            {
                name: "마이그레이션 · 롤백 검증",
                description: "Flyway 순차 적용 검증, 요약 테이블 이관 시 쓰기 누락 방지와 되돌리기 경로 확보",
                symbol: "history",
            },
        ],
    },
    {
        title: "Frontend",
        items: [
            {
                name: "React · TypeScript",
                description: "청구·정산, 출고 현장, GPU 운영 콘솔 등 업무용 관리 화면과 대시보드",
                icon: SiReact,
            },
            {
                name: "TanStack",
                description: "TanStack Router·Query·Table 기반 서버 페이지 조회 목록",
                symbol: "table_rows",
            },
        ],
    },
];
