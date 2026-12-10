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

/*
 * detail 필드
 * - summary: 서비스 목적 한두 문장
 * - overview: [{ label, value }] 요구사항·진행 상태 등 개요 항목
 * - members: 팀 구성과 본인 담당 (개요에 함께 표시)
 * - designPoints: [{ title, status?, description?, context?, alternatives?, decision?, tradeoff? }]
 *   status: 확정 설계·구현·시험·미검증·미확정 등 진행 상태 표시
 * - implementations: 실제 구현한 기능과 담당 범위
 * - troubleshooting: 문자열 또는
 *   { title, badge, problem, cause, steps[], solution, diagram, results[{ label, value, env }], table, limits[] }
 * - achievements: 문자열 또는 { text, env }
 * 문자열 안의 **강조**는 굵게 표시됩니다.
 */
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
                "주문·송장을 기준으로 작업 배치, 프리패킹, 패킹, 창고 이관, 출고, 배송 상태까지 출고 현장의 단계별 흐름을 추적하는 운영 시스템입니다.",
            overview: [
                {
                    label: "업무 요구사항",
                    value: "현장·사무실·예외센터가 같은 송장을 다루므로 단계별 상태와 예외·마감·변경 이력을 송장 단위로 추적해야 했습니다.",
                },
                {
                    label: "운영 규모",
                    value: "평시 일 약 200건, 명절 성수기 일 2,000~4,000건 송장 처리",
                },
                { label: "진행 상태", value: "납품 완료, 유지보수 중" },
            ],
            members: [
                "이한솔: 백엔드·프론트엔드(웹) 주 담당, 운영 배포",
                "현장 PC용 Electron 작업대 프로그램: 설계 기준 수립에 참여, 후반 수정 작업(응답 유실 복구, 녹화 영상 경로 보고, NAS 패킹 영상 색인, SFTP 재생 중계) 담당",
            ],
            designPoints: [
                {
                    title: "목록 조회를 DB 집계·서버 페이지 조회로",
                    context:
                        "업무마감·통계·창고·회수·배송조회 목록이 전체 엔티티를 불러와 애플리케이션에서 집계·필터링하는 구조여서, 송장이 쌓일수록 한 번의 조회가 읽는 데이터가 함께 늘었습니다.",
                    decision:
                        "DB 그룹 집계와 서버 페이지 조회로 바꾸고 운영 조회 조건에 맞춘 복합 인덱스를 보완했습니다. 업무마감은 단계별 DB 집계로 나눴습니다.",
                    tradeoff:
                        "집계 규칙이 SQL로 옮겨 가 쿼리 관리 부담이 생기는 대신, 목록이 한 번에 읽는 양이 페이지 단위로 제한됩니다.",
                },
                {
                    title: "예외·마감·감사 이력을 한 흐름으로",
                    context:
                        "현장 예외가 구두나 메신저에 흩어지고, 취소 확인이 남은 채로 업무가 마감될 수 있었습니다.",
                    decision:
                        "보류·취소 요청·회수와 사무실 문의 사유를 예외센터에 모으고, 취소 확인 대기 건이 있으면 마감을 차단하며 마감 재개 이력을 남겼습니다. 송장 재발급·작업자 연결 변경 같은 주요 변경은 감사 로그로 기록했습니다.",
                },
                {
                    title: "배송조회 워커 부하 제어",
                    context:
                        "대량 송장을 외부 택배사에 조회할 때 외부 조회 오류와 서버 자원 부담을 통제해야 했습니다.",
                    decision:
                        "영속 갱신 작업 큐를 두고 워커를 **전역 동시 2건**으로 제한했습니다. 선택 송장 수동 갱신은 100건 단위로 묶어 중복 접수를 막고, 오류 유형을 구분해 불필요한 재시도를 줄였습니다.",
                    tradeoff:
                        "대량 갱신이 끝나기까지 시간이 더 걸리는 대신 외부 조회량과 서버 부하가 일정 범위 안에 머뭅니다. 전체 송장 부하와 구간별 처리 속도는 진단 테스트로 측정할 수 있게 했습니다.",
                },
            ],
            implementations: [
                "패킹 스캔·프리패킹·작업 배치·창고 보관·출고 대기 등 출고 현장 단계별 흐름",
                "Access Token 발급과 Refresh Token 회전, 재사용 탐지 시 세션 폐기, 사용자 상태·자격 증명 버전 검증",
                "감사 로그 기록·조회: 업무 행위 단위 그룹(대표행·상세), 변경 전후 비교, 변경 요약 타임라인",
                "작업대 작업 시작 요청에 공통 액션 식별자를 담아 요청과 감사 기록을 연결",
                "삭제된 배송 데이터 7일 복구, 녹화 영상 누락 시 재생 요청에서 NAS를 다시 확인해 복구",
                "EC2 원클릭 배포 스크립트, 헬스체크 실패 시 백엔드 복구, 배포 버전에서 최신 스키마까지 순차 적용 검증",
            ],
            troubleshooting: [
                {
                    title: "감사 로그 그룹 조회 성능 최적화",
                    badge: "운영 중 발생 · 조회 성능",
                    problem:
                        "업무 변경 이력은 업무 트랜잭션 안에서 DB 트리거가 행 단위로 남기고, 로그인 실패·스캔 결과는 요청 종료 시 별도로 기록합니다. 하나의 업무 행위에서 여러 테이블이 바뀌어 개별 로그만으로는 행위를 파악하기 어려워 원본은 보존한 채 업무 행위 단위로 묶어 대표행과 상세 내역을 보여 주도록 바꿨는데, 로그가 누적되면서 대표행 계산과 집계 비용이 커져 조회가 느려졌습니다.",
                    cause:
                        "20건짜리 페이지를 보여 주기 위해 **조회할 때마다 전체 그룹의 대표행을 다시 계산**하는 구조(조회 시 집계)였습니다.",
                    steps: [
                        "페이지에 들어갈 대표행을 먼저 고른 뒤 해당 그룹만 상세 집계",
                        "전체 건수 조회에서 대표행을 중복 계산하던 부분 제거",
                        "EXPLAIN ANALYZE로 PostgreSQL **JIT 컴파일** 비용이 실행보다 큰 것을 확인 → 서버 전역 설정이나 커넥션 기본값은 두고, 해당 읽기 전용 조회 트랜잭션에서만 JIT 비활성화 (대안이던 그룹 대표행 일괄 정렬은 더 느려 기각)",
                        "JIT를 꺼도 전체 기간 조회에서는 SQL 4,793ms가 관측되어 근본 해결이 아님을 확인",
                        "쓰기 시 요약 테이블을 갱신하는 방식으로 전환: 감사 로그 원본 행이 추가·수정·삭제되면 그 문장이 실행된 트랜잭션 안에서 트리거가 영향받은 그룹만 재계산",
                        "그룹별 Advisory Lock은 공유 메모리 부담이 있어, 별도 그룹 키 테이블의 행 잠금으로 같은 그룹의 갱신 순서를 제어",
                        "대량 변경 시 그룹별 갱신 대신 SQL 일괄 갱신 적용",
                    ],
                    diagram: {
                        before: {
                            label: "조회 시 집계",
                            steps: [
                                "목록 조회 요청",
                                "원본 전체에서 그룹 계산",
                                "그룹별 대표행 선택",
                                "검색·건수 계산 후 20건 선택",
                            ],
                        },
                        after: {
                            label: "쓰기 시 요약 갱신",
                            steps: [
                                "감사 로그 원본 기록 → 같은 트랜잭션에서 영향받은 그룹만 요약 갱신",
                                "목록 조회 요청",
                                "요약 테이블에서 검색·건수 계산",
                                "현재 페이지 20건만 원본 상세 조회",
                            ],
                        },
                    },
                    results: [
                        {
                            label: "조회 트랜잭션 JIT 비활성화",
                            value: "평균 4,220ms → 1,214ms (약 71.2% 감소)",
                            env: "운영 DB 읽기 전용 EXPLAIN ANALYZE · 한 달 범위 첫 페이지 20건 · JIT on/off 각 2회 평균 · SQL 실행 시간",
                        },
                        {
                            label: "기존 구조의 전체 기간 조회 (JIT 비활성화 후)",
                            value: "SQL 4,793ms",
                            env: "운영 DB · 원본 약 35만 건, 대표행 탐색 그룹 42,163개 · SQL 실행 시간",
                        },
                        {
                            label: "요약 테이블 적용 후 전체 기간 첫 페이지",
                            value: "SQL 약 39~40ms",
                            env: "로컬 합성 데이터 원본 352,500건 · SQL 실행 시간",
                        },
                        {
                            label: "대량 삭제 시 요약 갱신",
                            value: "그룹별 갱신 54.21초 → SQL 일괄 갱신 8.94초 (약 83.5% 감소)",
                            env: "대량 삭제 테스트",
                        },
                    ],
                    limits: [
                        "위 수치는 SQL 실행 시간이며 전체 API 응답 시간이 아닙니다. 4,793ms(운영 DB)와 39~40ms(로컬 합성 데이터)는 측정 환경이 달라 직접 비교하거나 개선율로 계산하지 않습니다.",
                        "조회 비용을 줄인 대신 쓰기마다 요약 갱신 비용이 생기고, 원본과 요약의 정합성을 계속 유지해야 합니다.",
                        "대량 쓰기에서는 잠금·갱신 비용을 관리해야 하므로 일괄 갱신 경로를 따로 두었습니다.",
                        "이관 중에는 원본 쓰기를 잠가 누락을 막고 잠금을 정해진 시간 안에 얻지 못하면 실패·롤백하도록 했으며, 업무가 적은 시간에 배포했습니다. 원본과 기존 조회 구조는 보존해 이전 조회 방식으로 되돌릴 수 있습니다.",
                    ],
                },
                {
                    title: "Refresh Token 동시 갱신 경합",
                    badge: "인증",
                    problem:
                        "여러 요청이 동시에 토큰을 교체하면 정상 사용자의 세션이 끊겼습니다.",
                    solution:
                        "토큰 교체 경합 세션을 보호하고 유예 시간을 늘렸습니다. 웹에서는 일시적 갱신 실패 시 로그인을 유지하고 배포 중 세션 복원을 안정화했습니다.",
                },
                {
                    title: "작업대 시작·종료 응답 유실과 서버 상태 복구",
                    badge: "현장 연동",
                    problem:
                        "작업 시작·종료 응답이 유실되면 작업대 연결이 서버에 남아, 현장 PC와 서버의 상태가 어긋났습니다.",
                    solution:
                        "서버에 실행별 연결 상태 조회 API와 만료 세션 자동 오프라인 처리를 추가했습니다. 작업대 프로그램은 문제 상황을 테스트로 먼저 재현한 뒤, 연결 상태 확인으로 복구하고 작업 종료가 확정되지 않으면 스캔을 막고 안전하게 재시도하도록 수정했습니다. 성공 후 1분 이내 같은 송장의 재스캔은 무시합니다.",
                },
                {
                    title: "감사 로그 노이즈 증가",
                    badge: "감사 로그",
                    problem:
                        "정상 토큰 갱신과 작업대 하트비트성 갱신이 반복 기록되어 감사 로그가 불필요하게 늘었고, 로그인 갱신 성공·실패가 어느 계정의 것인지 식별할 수 없었습니다.",
                    solution:
                        "정상 토큰 갱신과 교체 경합 기록, 하트비트성 갱신 기록을 제외하고 실패와 연결 상태 전환 중심으로 남기도록 바꿨습니다. 로그인 갱신 성공·실패의 계정을 식별하고, 응답이 유실되어도 커밋된 작업대 연결 변경은 기록되도록 했습니다.",
                },
            ],
            achievements: [
                {
                    text: "감사 로그 조회 SQL을 조회 트랜잭션 한정 JIT 비활성화로 평균 4,220ms에서 1,214ms로 줄임 (약 71.2% 감소)",
                    env: "운영 DB",
                },
                {
                    text: "전체 기간 조회는 쓰기 시 요약 구조로 전환해 첫 페이지 SQL 약 39~40ms 확인",
                    env: "로컬 합성 데이터",
                },
                "평시 일 약 200건, 명절 성수기 일 2,000~4,000건의 송장을 처리하는 현장 운영 시스템 납품, 유지보수 중",
                "응답 유실이나 배포 중에도 세션과 작업대 연결이 서버에 남지 않도록 복구 경로 확보",
            ],
            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["Java 21", "Spring Boot", "JPA", "Spring Security", "Spring Batch", "React", "TypeScript", "TanStack Query"],
                },
                {
                    title: "Infrastructure & Data",
                    accent: "secondary",
                    items: ["PostgreSQL", "Flyway", "Docker Compose", "AWS EC2"],
                },
                {
                    title: "Quality",
                    accent: "tertiary",
                    items: ["Testcontainers", "EXPLAIN ANALYZE", "Load Test"],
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
                "광고주·매체 집계·청구서·인보이스·입금 정산으로 이어지는 업무를 구현한 ERP입니다. 청구·정산 모듈과 고객사 본사 배치 시스템의 광고비 연동을 중심으로 백엔드와 웹 화면을 함께 담당했습니다.",
            overview: [
                {
                    label: "업무 요구사항",
                    value: "고객사 본사 배치 시스템이 보내는 광고비·실적 데이터를 받아 청구·정산에 반영하고, 확정·마감된 금액은 보호해야 했습니다.",
                },
                {
                    label: "연동 규모",
                    value: "매일 실행하는 배치가 최근 7일 기준 약 14,000~21,000개 캠페인 데이터를 연동하고, 월초 전월 보정 시 약 60,000~90,000개 캠페인 규모",
                },
                { label: "진행 상태", value: "납품 완료, 유지보수 중" },
            ],
            members: ["이한솔: 풀스택 (청구·정산 중심, 외부 연동 API)"],
            designPoints: [
                {
                    title: "데이터 전송 형식: JSONL.gz",
                    context:
                        "계정·일자 단위로 부분 실패와 재처리가 가능해야 했고, 월초 보정 시 수만 캠페인을 한 번에 받아야 했습니다.",
                    alternatives:
                        "CSV, XLSX, JSON, JSONL.gz의 파일 용량과 Java 파서 처리 속도를 실측해 비교했습니다. CSV는 같은 계정의 행이 흩어질 수 있어 별도 그룹화가 필요했고, 당시 JSON 파서는 임시 파일 재직렬화로 추가 I/O가 있었습니다.",
                    decision:
                        "계정·일자 1건을 **JSONL 한 줄**로 구성해 업무 처리 단위와 실패·교체·재처리 단위를 일치시켰고, 부분 실패와 실패 줄 번호 안내가 명확해졌습니다. 파일별 접수·결과·재전송 대상을 분명히 하려고 요청당 gzip 파일 하나로 제한했습니다.",
                    tradeoff:
                        "줄 단위 처리와 부분 재처리가 중요한 이 연동에 맞춘 선택입니다. 사람이 직접 열어 확인하는 데이터라면 CSV·XLSX가 더 적합할 수 있습니다.",
                },
                {
                    title: "서버 간 인증: 요청별 전자서명",
                    context:
                        "본사 배치 시스템과 ERP 사이의 서버 간 호출로, 요청 위조·변조와 재전송을 막아야 했습니다.",
                    alternatives: "고정 토큰, JWT 기반 토큰 발급 방식을 검토했습니다.",
                    decision:
                        "HTTP 요청마다 개인키로 서명하고 공개키로 검증하는 방식을 택했습니다. 본문 해시로 무결성을 확인하고 Timestamp·Nonce로 재전송을 막으며, 별도 토큰 발급·저장 과정을 없앴습니다. 인프라 제약에 맞춰 Nonce 저장소는 MySQL 기반으로 바꿨습니다.",
                    tradeoff:
                        "요청마다 서명·검증 비용이 들고 시각 동기화와 키 교체 절차를 관리해야 합니다.",
                },
                {
                    title: "인증 재전송 방지와 업무 멱등성 구분",
                    context:
                        "같은 요청이 다시 오는 경우와 같은 데이터가 다시 오는 경우는 막아야 하는 대상과 위치가 다릅니다.",
                    decision:
                        "**요청 인증**: Timestamp·Nonce로 서명된 요청의 재사용을 막습니다. **파일 접수**: sourceBatchId와 압축 파일 바이트로 중복 접수를 판단해, 같은 바이트면 기존 작업을 돌려주고 다르면 충돌로 처리합니다. 같은 JSONL도 다시 압축하면 바이트가 달라지므로 응답 유실 시 생성해 둔 같은 파일로 재시도하도록 연동 규격에 정했습니다. **업무 반영**: 계정·일자 단위 처리 상태와 체크포인트로 재처리하며, 이미 반영된 계정·일자는 다시 반영하지 않습니다. 초기 JSON 수신 구현에서는 client ID·sourceBatchId로 식별하고 요청 해시가 다르면 충돌로 처리했습니다.",
                },
                {
                    title: "청구·정산 데이터 정합성",
                    context:
                        "묶음 발행·재발행·이전달 복사에 동시·중복 요청이 겹치면 금액이 원본을 넘거나 같은 청구서가 중복 발송될 수 있었습니다.",
                    decision:
                        "묶음 발행의 잠금 순서를 통일하고 재발행 중복 등록과 확정 청구서 중복 발송을 서버 규칙으로 막았습니다. 원천 수신과 월별 정산 반영을 분리해 마감 대상은 원천 수신을 계속하되 월별 반영을 보류하고 확정 데이터는 변경하지 않으며, 일별 소수 금액을 보존한 뒤 월 단위로 합산하고 반올림합니다.",
                },
                {
                    title: "연차 이력과 동시 변경 방지 (예방 설계)",
                    decision:
                        "수기로 관리하던 연차를 시스템으로 옮기며 부여·소멸·조정을 모두 이력으로 남기고, 결재 대기분까지 합산해 초과 신청을 막았습니다. 완료 건의 취소는 확인 시점의 요청 버전을 검증합니다. 실제 장애가 아니라 예방적으로 넣은 보완입니다.",
                },
            ],
            implementations: [
                "광고비 파일 접수 API, 내부 워커 비동기 반영, 상태 조회 API와 실패 상세 다운로드",
                "실적보고서 API: POST는 같은 연월·매체·계정 데이터가 있으면 409, PATCH·DELETE는 ERP ID 기준 처리",
                "선불·후불 청구서, 인보이스 발행·재발행, 여러 세트 통합 메일 발송과 발송 이력",
                "매체집계 필터·페이지 분할을 DB 조회로 전환, 미수 계산 결과 저장 후 DB 페이지 조회 (원본 SQL과 결과 동일성·실행계획 테스트)",
                "부서 단위 권한, 선불·후불 권한 분리와 조직 범위·현재 담당자 기준 권한, 권한 정책 회귀 테스트",
                "접근 IP 제어(전달 헤더 위조 차단, 관리자 자기 잠금 방지), 로그 민감정보 마스킹, DB 오류 원문 노출 차단",
                "청구서·인보이스 PDF 보관 실패 시 롤백 검증, 신규 DB의 Flyway 자동 실행과 설치 중단 후 재시도 검증",
                "프론트 테스트에서 Mock 서버 의존을 걷어내 화면 테스트와 API 호출 테스트 분리(전체 182개 테스트 파일), 간헐 실패하던 대기 시간 1초→5초 조정",
            ],
            troubleshooting: [
                {
                    title: "동기 외부 연동 API의 처리 한계",
                    badge: "외부 연동 · 처리 구조",
                    problem:
                        "본사 배치가 JSON 청크를 동기로 보내고 ERP가 반영까지 끝낸 뒤 응답하는 구조였습니다. 21,000개 캠페인 부하 테스트에서 청크 크기를 늘려도 전체 처리량이 일관되게 개선되지 않았고, 청크가 커질수록 요청 하나가 오래 연결을 붙잡았습니다. 청크는 캠페인 수가 아니라 매체·계정·기준일 처리 묶음 단위입니다.",
                    cause:
                        "수신과 DB 반영이 하나의 HTTP 요청 안에 묶여 있어, 요청 하나가 반영 완료까지 연결을 붙잡고 처리 상태를 따로 추적할 수 없었습니다.",
                    steps: [
                        "파일 접수와 실제 데이터 반영 시점을 분리",
                        "원본 파일 저장과 작업 등록이 끝나면 HTTP 202 반환",
                        "내부 워커가 비동기로 반영하고, 상태 조회 API와 실패 상세 다운로드 제공",
                        "체크포인트 기반으로 부분 실패 지점부터 재처리",
                        "이미 반영된 계정·일자 데이터는 다시 반영하지 않도록 중복 방지",
                    ],
                    results: [
                        {
                            label: "동기 JSON · 청크 크기 1,000 (이 테스트 기준 요청당 최대 5,000개 캠페인)",
                            value: "요청 최대 처리 시간 신규 60.18초 / 교체 43.44초",
                            env: "로컬 MySQL tmpfs · 21,000개 캠페인 = 처리 묶음 4,200개(묶음당 5개 캠페인)",
                        },
                    ],
                    diagram: {
                        before: {
                            label: "동기 JSON 청크",
                            steps: [
                                "배치가 JSON 청크 전송",
                                "같은 요청 안에서 검증·DB 반영",
                                "반영이 끝나야 응답 (청크 크기 1,000에서 요청 최대 약 43~60초)",
                            ],
                        },
                        after: {
                            label: "비동기 파일 접수",
                            steps: [
                                "배치가 JSONL.gz 파일 전송",
                                "원본 저장·작업 등록 후 HTTP 202",
                                "내부 워커가 체크포인트 단위로 반영",
                                "배치는 상태 조회 API로 결과·실패 상세 확인",
                            ],
                        },
                    },
                    table: {
                        caption: "비동기 파일 접수 부하 테스트",
                        columns: ["캠페인 규모", "구분", "HTTP 202 접수", "워커 전체 처리"],
                        rows: [
                            ["21,000", "신규", "50.061ms", "140.662초"],
                            ["21,000", "교체", "19.919ms", "147.968초"],
                            ["90,000", "신규", "117.948ms", "928.660초"],
                            ["90,000", "교체", "49.084ms", "784.376초"],
                        ],
                        note: "HTTP 202 접수는 파일 저장과 작업 등록까지의 응답 시간이고, 워커 전체 처리는 데이터 반영이 끝날 때까지 걸린 시간입니다. 접수가 빨라진 것이 반영 시간이 줄었다는 뜻은 아닙니다.",
                    },
                    limits: [
                        "비동기 전환의 목적은 반영 속도 단축이 아니라 장시간 HTTP 연결 제거, 처리 상태 추적, 부분 실패 복구입니다.",
                        "배치 쪽은 접수 이후 상태를 조회해야 하므로 연동 절차가 한 단계 늘었습니다.",
                        "전체 반영 시간은 별도 과제로 남겼습니다. 파싱보다 줄마다 수행하는 계정 조회·체크포인트 트랜잭션·월별 재계산 비용이 크다고 보고 개선 후보로 기록했습니다.",
                    ],
                },
                {
                    title: "S3 호환 저장소와 AWS SDK 업로드 프로토콜 호환성",
                    badge: "파일 저장",
                    problem:
                        "S3 호환 저장소에 올린 PDF 파일에 서명 청크 데이터가 섞여 저장되었습니다.",
                    cause:
                        "AWS SDK의 signed chunked 업로드 방식을 S3 호환 저장소가 정상적으로 해석하지 못하는, SDK와 저장소 사이의 프로토콜 호환성 문제였습니다.",
                    solution:
                        "공통 저장소 클라이언트와 배치 파일 클라이언트 모두에서 chunked encoding을 비활성화해 원본 바이트 그대로 업로드되게 했습니다. 이미 깨진 채 저장된 파일은 다운로드할 때 청크 형식을 감지해 헤더를 벗기고 원본으로 복원하며, 원본 바이트 업로드와 잘못되거나 잘린 청크의 오류 처리를 테스트로 검증했습니다.",
                },
                {
                    title: "원본 파일 저장과 DB 작업 등록 사이의 고아 파일",
                    badge: "저장소·DB 정합성",
                    problem:
                        "오브젝트 스토리지에 원본 파일을 저장한 뒤 DB 작업 등록 전에 실패하면, 어디서도 참조하지 않는 원본 파일이 남을 수 있었습니다.",
                    cause:
                        "오브젝트 스토리지와 DB는 하나의 트랜잭션으로 묶을 수 없어, 두 작업 사이에서 실패하면 한쪽만 반영됩니다.",
                    solution:
                        "등록 의도 행에 잠금을 잡은 상태에서 파일 저장·검증·작업 등록을 수행하고, 정리 작업은 SKIP LOCKED로 진행 중인 등록을 건너뛰게 했습니다. 참조되지 않는 파일은 유예 기간이 지난 뒤 정리합니다.",
                },
            ],
            achievements: [
                {
                    text: "HTTP 접수와 데이터 반영을 분리해 장시간 연결 없이 접수하고 상태 조회·재처리가 가능하게 함. 90,000개 캠페인 기준 접수 49~118ms, 워커 처리 784~929초로 전체 반영 시간은 별도 개선 과제로 기록",
                    env: "부하 테스트",
                },
                "같은 요청이 겹쳐 들어와도 금액 초과와 중복 발송을 서버 규칙으로 차단",
                "권한 정책과 발행 실패 롤백을 테스트로 고정",
            ],
            techGroups: [
                {
                    title: "Languages & Frameworks",
                    accent: "primary",
                    items: ["Java 21", "Spring Boot", "JPA", "QueryDSL", "React", "TypeScript", "TanStack", "Zustand"],
                },
                {
                    title: "Infrastructure & Data",
                    accent: "secondary",
                    items: ["MySQL", "Flyway", "S3 호환 스토리지", "Docker Compose", "GitHub Actions"],
                },
                {
                    title: "Quality",
                    accent: "tertiary",
                    items: ["Testcontainers", "Load Test", "Vitest", "Playwright", "Zod"],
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
                "GPU를 가진 공급자의 PC·서버에 수요자의 작업을 배정해 컨테이너로 실행하고, 실행 시간에 따라 이용료와 공급자 정산을 계산하는 작업형(배치) GPU 공유 서비스의 MVP입니다.",
            overview: [
                {
                    label: "기술적 제약",
                    value: "공급 노드가 기업 방화벽 안이나 유동 IP 환경에 있어 서버가 노드로 직접 접속할 수 없고, 외부 노드에서 남의 코드를 실행해야 합니다.",
                },
                {
                    label: "진행 상태",
                    value: "개발 진행 중인 MVP입니다. 개발 서버에서 실물 검증을 진행했고, 운영 서버 최종 검수는 완료되지 않았습니다.",
                },
            ],
            members: ["이한솔: 서버(웹 API·에이전트 게이트웨이·스케줄러), 웹, Python 노드 에이전트 개발"],
            designPoints: [
                {
                    title: "에이전트 통신: Outbound HTTPS Long Polling",
                    status: "구현",
                    context:
                        "노드가 방화벽 안이나 유동 IP에 있어 서버에서 노드로 연결할 수 없습니다.",
                    alternatives: "WebSocket, SSE와 비교했습니다.",
                    decision:
                        "에이전트가 서버로 나가는 HTTPS 요청만 쓰는 Long Polling을 택하고, 노드는 IP가 아닌 토큰으로 식별합니다. 일반 HTTPS라 기업 프록시 환경과 호환되기 쉽고, 요청이 서로 독립적이라 연결 단절과 에이전트 재시작 상황을 검증하기 쉽습니다. 별도 하트비트 없이 각 요청에서 마지막 접속 시각을 갱신해 오프라인을 판정합니다.",
                    tradeoff:
                        "예상 노드 규모에서는 요청량 자체보다 대기 요청을 깨우는 방식이 병목이 될 수 있다고 보고, 이 부분을 추상화해 PostgreSQL LISTEN/NOTIFY 등으로 바꿀 수 있게 했습니다(노드 1,000대 기준 약 150req/s는 설계 단계 추정치이며 부하 검증 결과가 아닙니다). 노드 규모가 훨씬 커지거나 실시간 로그 스트리밍이 필요해지면 SSE·WebSocket을 다시 검토합니다. 현재 MVP의 요구사항과 네트워크 제약에 맞춘 선택입니다.",
                },
                {
                    title: "프로세스 분리와 공유 스키마",
                    status: "구현",
                    decision:
                        "Web API, Agent Gateway, Scheduler를 별도 프로세스로 나누고, 모노레포 안에서 DB 스키마와 상태 정의를 공유합니다. 배포는 Docker Compose로 하고, Python 노드 에이전트는 별도 저장소로 관리합니다.",
                    tradeoff:
                        "프로세스별로 배포와 장애 영향을 나눈 구조이며, 같은 DB를 공유하므로 완전한 MSA는 아닙니다.",
                },
                {
                    title: "다중 GPU 대응: 중복 배정 제약 재설계",
                    status: "구현 · 마이그레이션 반영",
                    context:
                        "초기에는 노드당 진행 중 시도를 하나로 제한했는데, 다중 GPU 서버에서 GPU별 동시 실행을 지원해야 하는 요구가 생겼습니다. 그래도 같은 GPU나 같은 작업이 두 번 배정되면 안 됩니다.",
                    decision:
                        "Advisory Lock으로 스케줄러를 단일 실행으로 제어하는 것과 별개로, 중복 배정은 DB 제약으로 막았습니다. 마이그레이션으로 노드 단위 부분 유니크 인덱스를 제거하고 노드·GPU 복합 부분 유니크 인덱스로 바꿨으며, 작업 단위 인덱스는 유지했습니다. 두 인덱스 모두 진행 중 상태에만 적용됩니다. 배정 조건에는 GPU 모델·VRAM, 노드 제공 시간, 최대 실행시간(48시간), 사용자별 동시 실행 상한, 최소 지원 에이전트 버전을 반영했습니다.",
                    diagram: {
                        before: {
                            label: "노드 단위 제약",
                            steps: [
                                "one_active_per_node(node_id)",
                                "노드 1대당 진행 중 시도 1개",
                                "GPU가 여러 장이어도 한 번에 1건",
                            ],
                        },
                        after: {
                            label: "노드·GPU 복합 제약",
                            steps: [
                                "one_active_per_node_gpu(node_id, gpu_index)",
                                "GPU 1장당 진행 중 시도 1개 → GPU별 동시 실행",
                                "one_active_per_job(job_id) 유지 → 작업당 진행 중 시도 1개",
                            ],
                        },
                    },
                    tradeoff:
                        "배정할 때 노드뿐 아니라 GPU 인덱스까지 함께 다뤄야 합니다. 개발 서버의 T4 GPU 4장 Linux 서버에서 작업 4건 동시 실행을 검증했습니다.",
                },
                {
                    title: "과금 구간과 정산 원장",
                    status: "구현 · 책임별 기준 미확정",
                    decision:
                        "GPU 모델·VRAM별 요율과 정산 원장을 두고, Docker 컨테이너 시작부터 종료까지의 실행 기록으로 과금 구간을 계산합니다. 에이전트 재시작이나 노드 장애로 실행이 끊기면 정산을 보류하고 운영자가 감액·면제·재실행으로 조정합니다.",
                    tradeoff:
                        "장애 책임에 따라 과금을 어떻게 나눌지는 아직 정책을 확정하지 않았습니다.",
                },
                {
                    title: "실행 환경 보안",
                    status: "구현 · 일부 정책 미확정",
                    decision:
                        "패키지 이미지는 Digest로 고정합니다. 스케줄러가 레지스트리 이미지를 Trivy로 자동 스캔해 결과와 취약점 건수를 저장하고, 운영자가 스캔 결과를 검토해야 패키지를 승인할 수 있습니다. 작업 컨테이너는 비루트로 실행하고 네트워크 차단·권한 제거를 적용하며, 서버로 보내는 로그의 비밀값을 가립니다. 에이전트 자동 업데이트는 서버가 공급자 장비에 코드를 밀어 넣는 통로가 될 수 있어 도입하지 않고, 최소 지원 버전 미만 에이전트를 배정에서 제외합니다.",
                    tradeoff:
                        "취약점 허용 여부는 운영자가 판단하며, 자동 통과 기준과 승인자 분리 정책은 정하지 않았습니다. 작업 컨테이너의 비루트 실행과 권한 제한은 확정 정책이지만 Docker 데몬의 Rootless 운영 여부와 CPU·메모리·프로세스 상한은 검토 중입니다. 개발 서버에서 격리 점검 10개 항목을 통과했지만, 컨테이너 격리가 모든 보안 위협을 막는다는 뜻은 아닙니다.",
                },
            ],
            implementations: [
                "노드 등록(enroll)·사전 점검(doctor)·운영자 승인, 장비 구성이 바뀌면 배정 중지와 재승인",
                "작업 신청·상세(GPU 지표 그래프), 노드·공지·정산 운영 화면, 목록 검색·필터·페이지·합계 서버 처리",
                "에이전트 재시작 시 실행 중인 컨테이너 감시 복원, 보고 순번으로 중복 저장 방지",
                "입력 URL 만료 시 새 URL로 이어받기, 입력 크기·디스크 여유 확인, 단일 실행 잠금",
                "세션 강화, 소속별 권한, 고정 토큰 제거, 운영자 행동 감사 기록",
                "DB 일일 백업·복원 스크립트와 인수인계 문서, 배정 조건·범위 결정을 결정 기록 문서로 관리",
            ],
            troubleshooting: [
                {
                    title: "저장소 정리 작업의 오삭제 방지 설계",
                    badge: "데이터 보호",
                    problem:
                        "DB와 오브젝트 스토리지의 연결이 어긋난 상태에서 정리 작업이 실행되자, 정상 파일이 고아 파일로 판단되어 삭제되는 문제가 있었습니다.",
                    cause:
                        "정리 작업이 연결된 DB에 없는 파일을 모두 고아로 간주했고, 저장소가 그 DB의 것인지 확인하지 않았습니다.",
                    solution:
                        "잘못된 정리 작업이 실행되더라도 영향을 제한하는 데 초점을 두었습니다. DB와 저장소에 같은 바인딩 표식을 두고 일치할 때만 삭제하고, 고아로 판단된 파일 비율이 상한을 넘으면 삭제하지 않고 경고하며, 쓰는 작업이 남아 있는 파일은 정리 대상에서 뺍니다.",
                },
            ],
            achievements: [
                {
                    text: "T4 GPU 4장 Linux 서버에서 작업 4건 동시 실행, 컨테이너 격리 점검 10개 항목, 3분 네트워크 단절 후 복구 검증 통과",
                    env: "개발 서버 실물 검증",
                },
                {
                    text: "강제 종료 후 재시작, 실행 중 취소·시간 초과 검증 통과",
                    env: "개발 서버 실물 검증",
                },
                {
                    text: "RTX 3090 노드의 200 Epoch 장시간 학습 작업(실행 36분 54초) 이용료가 과금 규칙대로 617원으로 산정됨을 확인",
                    env: "개발 서버 실물 검증",
                },
                {
                    text: "전체 검수 항목 12개 중 실물 검증 통과 7개, 일부 확인 2개 (운영 서버 최종 검수 미완료)",
                    env: "개발 서버",
                },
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
                    items: ["systemd", "deb/RPM", "Trivy", "pytest", "E2E"],
                },
            ],
        },
    },
    {
        id: "gas-alert-system",
        title: "가스 감지 알림 시스템 (개인)",
        description:
            "가스 측정값을 REST API로 저장하고 위험 이벤트를 Transactional Outbox로 분리해 SNS, Lambda, Slack 알림으로 전달한 개인 프로젝트입니다.",
        period: "2026년 3월 9일 → 2026년 3월 23일",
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
                "가스 측정값을 REST API로 저장하고, 위험 이벤트를 Transactional Outbox로 분리해 SNS → Lambda → Slack 알림으로 전파하는 백엔드 시스템입니다. 실무에서 쓰지 않았던 Outbox 패턴과 Terraform을 직접 적용해 보기 위한 개인 프로젝트입니다.",
            overview: [
                { label: "진행 형태", value: "개인 프로젝트 (단독)" },
            ],
            members: ["이한솔: 설계·구현·인프라 구성 전부"],
            designPoints: [
                {
                    title: "Transactional Outbox로 저장과 알림 분리",
                    context:
                        "측정값 저장과 알림 발행을 한 요청에서 처리하면, 알림 채널 장애가 저장 실패로 번지거나 DB 커밋과 이벤트 발행 중 하나만 성공할 수 있습니다.",
                    decision:
                        "위험 이벤트가 발생하면 GasAlert와 OutboxEvent(PENDING)를 같은 트랜잭션에 저장하고, Publisher가 SNS로 발행한 뒤 SENT/FAILED로 상태를 바꾸게 했습니다.",
                    tradeoff:
                        "알림이 저장 직후가 아니라 Publisher 주기에 따라 전달되고, 재발행 시 중복 수신 가능성을 소비 측에서 고려해야 합니다.",
                },
                {
                    title: "SNS·Lambda 기반 이벤트 처리",
                    decision:
                        "SNS를 이벤트 허브로 두고 Lambda가 구독해 Slack으로 보내는 Fan-out 구조로, 다른 알림 채널을 구독자로 추가할 수 있게 했습니다.",
                },
                {
                    title: "IAM Instance Profile과 코드형 인프라",
                    decision:
                        "EC2에 Access Key를 두지 않고 IAM Instance Profile로 SNS 발행 권한을 위임했습니다. SNS Topic·Lambda·Subscription·IAM은 Terraform으로 구성하고, main 반영 시 GitHub Actions로 EC2에 자동 배포합니다.",
                },
            ],
            implementations: [
                "측정값 수신 → REST API → DB 저장, NORMAL / WARNING / DANGER 위험도 판정",
                "GasAlert와 OutboxEvent(PENDING)를 한 트랜잭션에 저장, OutboxPublisher가 SNS 발행 후 SENT / FAILED 상태 전이",
                "Lambda가 SNS 이벤트를 구독해 Slack Incoming Webhook으로 알림 전송",
                "Terraform으로 SNS Topic, Lambda, Subscription, IAM Role, Instance Profile 구성",
                "EC2 + Docker Compose 배포, GitHub Actions로 main 반영 시 자동 배포",
            ],
            troubleshooting: [
                "Fastify에서는 NestJS의 DTO decorator 기반 Swagger를 그대로 쓰기 어려워 Route Schema(JSON Schema)로 문서 구조를 분리했습니다.",
                "TypeORM 컬럼 타입이 Object로 추론되어 MySQL 초기화가 실패한 문제를 명시적 컬럼 타입 지정으로 해결했습니다.",
            ],
            achievements: [
                "DB 커밋과 이벤트 발행의 정합성을 Outbox 상태 전이로 관리하고 실패 이벤트 재시도 기반 마련",
                "AWS 키 없이 IAM Instance Profile로 SNS 발행",
                "Terraform + GitHub Actions로 재현 가능한 인프라·배포 구성",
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
                "헬스장 이용자가 앱으로 개인·임시 락커를 쓰도록 하는 무인 락커 서비스의 백엔드를 NestJS 모노레포로 구축했습니다. App / Tablet / Web 클라이언트 성격에 맞춰 API 프로세스를 나누고, 태블릿을 BLE 중개기로 쓰는 원격 제어와 스마트폰 근거리 직접 제어를 함께 지원했습니다.",
            overview: [
                { label: "진행 상태", value: "사내 PoC, 시연 완료 (운영 지표 없음)" },
            ],
            members: [
                "이한솔: App·Tablet용 Backend API 설계·구현, 공통 모듈화, AWS EC2/S3/Nginx 인프라 구축, Redis(BullMQ) 기반 FCM 예약 푸시",
                "Backend 개발자 1명: Web용 Backend API",
                "React 개발자 1명: Web 관리자 페이지",
                "Flutter 개발자 1명: 사용자 앱",
                "Android 외주 개발자 1명: Tablet 앱, Tablet-Locker BLE 통신",
            ],
            designPoints: [
                {
                    title: "원격·근거리 하이브리드 제어",
                    context:
                        "BLE는 근거리 통신이라 헬스장 밖 요청이나 관리 페이지의 오픈 명령이 락커에 직접 닿지 못했습니다.",
                    decision:
                        "원격 요청은 백엔드가 연결 가능한 태블릿을 찾아 제어 신호를 전달하고 태블릿이 락커를 제어하며, 스마트폰이 가까이 있으면 BLE로 직접 제어하도록 했습니다.",
                    tradeoff:
                        "장비의 필수 로그인(인증) 과정 때문에 생기는 체감 지연은 장비 제약이라 한계로 남았습니다.",
                },
                {
                    title: "NestJS 모노레포와 API 프로세스 분리",
                    decision:
                        "App·Tablet·Web API를 독립 프로세스로 실행하고, 공통 Entity·DTO·설정 모듈을 공유해 중복을 줄였습니다. Nginx로 도메인·경로 기준 라우팅을 구성했습니다.",
                },
                {
                    title: "예약 푸시와 재시도",
                    decision:
                        "이용 시간·만료 알림을 Redis 기반 BullMQ 지연 작업으로 등록해 시각에 맞춰 발송하고, 발송 상태를 저장하며 실패 시 텀을 두고 최대 3회 재시도합니다.",
                },
            ],
            implementations: [
                "NestJS 모노레포에서 App API / Tablet API / Web API를 독립 프로세스로 분리",
                "공통 Entity, DTO, 유틸리티, 설정·인프라 모듈 분리와 재사용",
                "백엔드가 연결 가능한 태블릿을 식별해 제어 신호를 전달하는 원격 제어 흐름",
                "Redis(BullMQ) 지연 작업 기반 FCM 예약 푸시, 발송 상태 저장, 실패 시 최대 3회 재시도",
                "AWS EC2·S3, Nginx 기반 인프라 구성",
            ],
            achievements: [
                "원격·근거리 요청을 함께 처리하는 제어 흐름으로 PoC 시연 완료",
                "하나의 코드베이스에서 역할별 API 프로세스를 분리 운영하는 구조 마련",
                "예약 푸시 알림의 발송 상태·재시도 체계 구성",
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
                    items: ["MySQL", "Redis", "AWS EC2", "AWS S3", "Nginx"],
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
        title: "백엔드 서비스 분리 & 레거시 리팩터링",
        description:
            "Spring Boot, gRPC, Nginx 기반으로 레거시 백엔드 구조를 서비스 분리와 단일 진입점 구조로 개선한 프로젝트입니다.",
        period: "2024년 9월 25일 → 2025년 6월 15일",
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
                "출입통제 솔루션의 레거시 백엔드에서 장치 제어를 별도 서비스로 분리하고, DB 프로시저에 있던 업무 로직을 Spring Boot 코드로 옮긴 프로젝트입니다. 프론트엔드·백엔드 분리와 GitHub 도입으로 협업 체계도 정리했습니다.",
            overview: [
                {
                    label: "업무 요구사항",
                    value: "제조사 관리 프로그램에 의존하지 않는 자체 장치 관리 솔루션을 만들고, 로직을 소스와 변경 이력으로 관리해야 했습니다.",
                },
            ],
            members: [
                "이한솔: Backend API·DB 설계 및 구현, 서비스 분리, 공통 모듈화, 성능 개선, 모니터링 고도화, 인프라 구축",
                "React 개발자 2명: API 연동, 기존 솔루션 UI/UX 리뉴얼",
            ],
            designPoints: [
                {
                    title: "장치 제어를 gRPC 서비스로 분리",
                    context:
                        "제조사 관리 프로그램의 DB를 polling해 장치 데이터를 가져오는 구조라, 제조사 프로그램의 문제가 자사 웹 서비스로 그대로 전파됐습니다.",
                    decision:
                        "제조사 gRPC SDK로 장치 제어를 직접 구현한 서비스를 웹 서버에서 분리했습니다. 게이트웨이 이벤트를 실시간 구독해 자사 DB에 저장하고, 연결이 복구되면 끊긴 동안 장치에 쌓인 로그를 다시 가져와 누락을 막았습니다.",
                },
                {
                    title: "프로시저 로직을 Spring Boot 코드로",
                    context: "로직을 보려면 DB를 열어 프로시저를 확인해야 했습니다.",
                    decision:
                        "업무 로직을 Java·Spring Boot 소스로 옮겨 소스와 변경 이력으로 확인하고 리뷰할 수 있게 했습니다.",
                },
                {
                    title: "프론트·백엔드 분리와 API 인터페이스 합의",
                    context:
                        "한 코드베이스에 묶여 퍼블리셔 작업 전에는 백엔드를 진행할 수 없었습니다.",
                    decision:
                        "React 프론트와 백엔드를 분리하고 GitHub 도입, API 스키마 문서화·인터페이스 합의·리뷰 프로세스를 정착시켰습니다.",
                },
                {
                    title: "Docker·Nginx 기반 단일 진입점",
                    decision:
                        "사내 서버 1대에서 Nginx 리버스 프록시로 외부에는 단일 포트만 노출하고, 도메인·경로 기준으로 내부 서비스에 라우팅했습니다. 게이트웨이·웹 서버·WAS는 Docker로 구성했습니다.",
                },
            ],
            implementations: [
                "gRPC 장치 제어 기능: 사용자 등록, 문 제어, 장치 설정, 장치 로그 확인, 출입 그룹·권한 설정",
                "실시간 이벤트 구독과 연결 복구 시 미수집 로그 재수집",
                "RESTful API 설계: 인증/인가, 예외/로깅, Validation, 요청 스키마 합의",
                "공통 유틸, 에러 핸들러, 응답 규약 모듈화, 페이징·정렬 규칙 표준화",
                "로그 포맷 표준화, 상태체크 엔드포인트, 기본 지표 트래킹",
            ],
            achievements: [
                "장치 제어를 독립 서비스로 분리해 제조사 관리 프로그램 문제가 자사 웹 서비스로 전파되던 구조 해소",
                "제조사 DB polling을 없애고 장치 데이터를 자사 DB에 직접 저장, 연결 복구 시 로그 누락 방지",
                "퍼블리셔 작업을 기다리지 않고 백엔드를 먼저 진행할 수 있게 되어 협업 병목 개선",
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
                    items: ["MySQL", "Windows Server", "Docker", "Nginx"],
                },
                {
                    title: "Architecture & Ops",
                    accent: "tertiary",
                    items: ["Service Decoupling", "Reverse Proxy", "Health Check", "Logging"],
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
                "외부 출입인증 장치와 벤더 연동 프로그램의 데이터를 자사 SQL Server로 동기화하는 C# 데몬과, 이를 바탕으로 출퇴근·노임대장을 관리하는 ASP.NET 웹 서비스를 개발·유지보수했습니다.",
            overview: [
                { label: "진행 형태", value: "기존 솔루션의 고객사별 커스터마이징과 유지보수" },
            ],
            members: ["개발 팀원 전원: 고객사별 웹 커스터마이징 서비스 제공 및 유지보수"],
            designPoints: [
                {
                    title: "마지막 동기화 시각 기반 자동 수집",
                    context:
                        "장치 연결이 끊겼다 복구되면 날짜를 지정해 로그를 수동으로 수집해야 했습니다.",
                    decision:
                        "제조사 DB의 로그 등록 시각과 자사 DB에 저장한 마지막 동기화 시각을 기준으로 이후 로그만 자동으로 가져오게 했습니다. 끊김 후 복구된 로그는 실제 인증 시각과 DB 등록 시각이 다를 수 있어 장치 자체 시간(UTC)을 기준으로 처리했습니다.",
                },
                {
                    title: "정합성 검증과 재처리",
                    decision:
                        "동기화 결과의 정합성을 검증하고 실패 건은 재시도·재처리하며, 동기화 현황·오류 대시보드와 수동 재처리 화면으로 바로 확인하고 복구할 수 있게 했습니다.",
                },
            ],
            implementations: [
                "출입인증 장치 로그를 자사 SQL Server로 옮기는 동기화 데몬, 마지막 동기화 시각 기반 자동 수집",
                "출퇴근 데이터 보정: 지연, 중복, 예외 케이스",
                "노임대장 산출 야간 배치",
                "동기화 현황, 오류 대시보드, 수동 재처리 웹 관리 화면",
            ],
            achievements: [
                "연결 끊김으로 쌓인 로그를 날짜를 지정해 수집하던 작업을 없애고, 복구 시 끊긴 구간 로그를 자동 동기화",
                "출퇴근 보정과 노임대장 야간 배치로 수작업 처리 흐름 자동화",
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
        tags: ["React", "Vite", "Spring Boot", "Flutter", "MySQL", "Nginx"],
        span: "md:col-span-4",
        architectureImages: [],
        githubUrl: "#",
        detail: {
            summary:
                "태블릿에 표시된 QR 또는 근무자가 QR을 촬영하는 방식으로 출퇴근을 기록하는 근태 관리 프로젝트입니다. 약 5개국에 걸친 운영 지점의 근태 현황을 본사에서 통합 관리할 수 있도록 관리자 웹과 통계 대시보드, 배포 인프라를 맡았습니다.",
            members: [
                "이한솔: React/Vite 관리자 페이지, 국가·개소 관리, 근무자 기록 조회, 대시보드·통계 화면, AWS EC2·Nginx 인프라",
                "Backend 개발자 1명: API·DB 설계, 출퇴근 기록·개소 관리·통계 조회 서버 기능",
                "Flutter 개발자 1명: 근무자 앱과 개소 단위 통계",
            ],
            designPoints: [
                {
                    title: "지점별 현지 근무일 기준 집계",
                    context:
                        "한국 본사에서 볼 때 지점마다 시차로 일별 기준이 달라졌습니다.",
                    decision:
                        "시간이 아닌 지점의 현지 근무일 기준으로 집계해, 이미 근무 시간인 지점은 당일 출근 데이터로, 출근 전인 지점은 출근 전 상태로 보여 주었습니다.",
                },
                {
                    title: "휴가·출장을 반영한 출근 현황",
                    decision:
                        "미리 등록된 휴가·출장 데이터를 반영해 지점별 근무자·출근 예정·휴가·출장·미출근 인원을 도넛 차트와 통계표로 함께 보여 주었습니다.",
                },
            ],
            implementations: [
                "본사 관리자 웹: 국가·개소 등록/관리, 근무자 출퇴근 기록 조회",
                "국가별 / 개소별 통계 대시보드, 도넛 차트 출퇴근 현황",
                "AWS EC2 Ubuntu 서버 구성, Nginx로 하나의 도메인을 프론트엔드와 백엔드로 분기",
            ],
            achievements: [
                "여러 국가와 개소의 출퇴근 데이터를 본사에서 통합 조회하는 관리자 페이지 구축",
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
                    items: ["MySQL", "AWS EC2 Ubuntu", "Nginx", "DNS Routing"],
                },
                {
                    title: "UI & Dashboard",
                    accent: "tertiary",
                    items: ["Admin Page", "Attendance Dashboard", "Donut Chart"],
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
                "예약 확인, 안전교육, 신분증 확인, 방문증 지급으로 이어지던 접수처 수기 업무를 키오스크 셀프 처리로 바꾼 프로젝트입니다. 3개 지점 키오스크마다 로컬 웹 서버를 두고 내부망의 동기화 서버와 연결했습니다.",
            overview: [
                { label: "운영 규모", value: "3개 지점, 지점당 일 약 150~180명 방문객 접수" },
                { label: "진행 상태", value: "납품 완료" },
            ],
            members: ["이한솔: 풀스택 개발 (풀스택 2명·퍼블리셔 1명으로 시작, 팀원 이탈 후 남은 범위를 단독으로 완료해 납품)"],
            designPoints: [
                {
                    title: "인터넷 없이 외부 명단 동기화",
                    context: "예약자 명단은 협력사 시스템이 관리하고, 사업장은 외부 인터넷이 차단돼 있습니다.",
                    decision:
                        "협력사 뷰 테이블을 주기적으로 폴링해 별도 동기화 서버(MS SQL Server)로 옮기고, 각 키오스크는 내부망으로 동기화 서버에 접근해 예약 조회와 방문 이력·얼굴 인증 정보 등록을 하게 했습니다.",
                },
                {
                    title: "제조사가 다른 장치를 하나의 흐름으로",
                    context:
                        "신분증 스캐너·보관함·얼굴 인증 장치·디스펜서의 제조사와 SDK가 모두 달랐고, 웹만으로는 제어할 수 없었습니다.",
                    decision:
                        "방문증 디스펜서는 웹에서 직접 제어하고, 얼굴 인증 장치는 별도 64비트 데몬으로 분리했습니다. 신분증 스캐너 데몬은 웹이 로컬 TCP로 보낸 명령을 받아 Tesseract OCR로 읽은 이름·생년월일을 예약 정보와 대조하고(부분 일치·초성 매칭, 180도 회전 재시도), 보관함은 제조사 RS-485 명세에 맞춰 라인(30칸)별 COM 포트로 제어했습니다.",
                },
                {
                    title: "대리 신청 대응",
                    decision:
                        "신청자와 실제 방문자가 다를 수 있어 첫 방문 시 얼굴 인증 정보를 등록하고 재방문 시 매칭했습니다. 2년간 재방문이 없으면 개인정보보호법에 따라 파기합니다.",
                },
            ],
            implementations: [
                "예약 확인 → 안전 시험(1년 이수 기간 관리) → 동의 → 얼굴 인증 → 신분증 확인·보관 → 방문증 지급, 반납 시 신분증 회수까지 키오스크 화면 흐름",
                "신분증 스캐너(OCR)·신분증 보관함(RS-485)·방문증 디스펜서·얼굴 인증 장치 연동 데몬",
                "동기화 서버 구성과 키오스크-동기화 서버 내부망 통신",
                "키오스크별 로컬 웹 서버와 안내 데스크용 대시보드·관리자 페이지",
            ],
            troubleshooting: [
                {
                    title: "32비트·64비트 SDK 호환성",
                    badge: "장치 연동",
                    problem:
                        "방문증 디스펜서는 32비트, 얼굴 인증 장치 SDK는 64비트로 동작해 한 프로그램에서 함께 호환·빌드하기 어려웠습니다.",
                    solution:
                        "디스펜서는 웹에서 직접 제어하고 얼굴 인증 장치는 별도 데몬으로 분리해 64비트로 빌드했으며, SDK 요구에 맞춰 Visual Studio 빌드 설정을 조정했습니다.",
                },
                {
                    title: "한 라인에 이어진 보관함 슬롯 제어",
                    badge: "장치 연동",
                    problem:
                        "신분증 보관함은 슬롯 30개를 시리얼 통신 한 라인으로 이어 붙인 구조라, 라인의 모든 슬롯에 신호를 한 번에 보낼 수 없었습니다.",
                    solution:
                        "제조사 RS-485 프로토콜 명세에 맞춰 슬롯 주소를 지정하고, 라인마다 COM 포트를 잡아 같은 라인의 명령은 인터벌을 두고 나눠 보냈습니다.",
                },
            ],
            achievements: [
                {
                    text: "3개 지점에서 지점당 일 약 150~180명의 방문객 접수를 키오스크로 처리",
                    env: "운영",
                },
                "팀원 이탈 후 남은 범위를 단독으로 마무리해 납품",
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
                    items: ["Tesseract OCR", "RS-485", "방문증 디스펜서", "얼굴 인증 장치"],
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
                "보안 기능이 없는 일반 RFID 사원증이 복제되어 부정 출퇴근에 쓰이는 문제를 막기 위해, 복제 방지가 가능한 DESFire 카드 발급 체계로 전환한 프로젝트입니다.",
            overview: [],
            members: ["이한솔: 카드 프린터 제어 데몬, DESFire 카드 발급 체계, 인사정보 동기화 자동화, 내부망 DB 테이블 설계 (동료와 2인 개발)"],
            designPoints: [
                {
                    title: "기존 장비를 활용한 복제 방지",
                    context: "최우선 목표는 복제 카드 차단이었고, 기존 출입 단말기가 이미 DESFire 카드를 인식할 수 있었습니다.",
                    alternatives: "출입 장비 교체도 선택지였습니다.",
                    decision: "단말기는 그대로 두고 사원증만 DESFire 카드로 바꿔 발급 체계를 구성했습니다.",
                    tradeoff: "장비 교체 비용 없이 카드 복제·오남용 위험을 줄이는 대신, 단말기 자체 기능의 한계는 그대로 남습니다.",
                },
                {
                    title: "장치 기능은 데몬으로 분리",
                    decision:
                        "카드 프린터의 라미네이트 코팅처럼 장치 고유 기능은 웹의 발급 요청을 받아 프린터를 직접 제어하는 백그라운드 데몬으로 분리했습니다.",
                },
                {
                    title: "인사정보 동기화 자동화",
                    decision:
                        "고객사 인사정보 DB의 등록·삭제를 출입통제 프로그램에 반영하는 동기화를 자동화하고, 내부망 DB에 필요한 테이블을 동료와 함께 정의해 인사정보를 이관했습니다.",
                },
            ],
            implementations: [
                "고객사 내부망 DB 서버 구축과 필요한 테이블(ERD) 공동 설계, 기존 인사정보 이관",
                "인사정보 → 출입통제 프로그램 등록·삭제 동기화 자동화",
                "웹 발급 요청을 받아 카드 프린터(라미네이트 코팅)를 직접 제어하는 데몬",
                "DESFire 카드 발급 흐름: 사원증 시안 미리보기, 발급 회차 기록, 스마트카드 쓰기, 분실 시 카드 회수, 발급 현황 조회·엑셀",
                "서버 IP 변경·관리자 PC 제한을 설정 파일로 바꿀 수 있게 하고 인수인계 문서에 기록",
            ],
            achievements: [
                "복제 가능한 사원증을 DESFire 카드 체계로 전환해 카드 오남용 위험 감소",
                "수기로 하던 인사정보 동기화 자동화",
                "활용하지 못하던 라미네이팅 프린터를 사원증 발급에 활용",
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
