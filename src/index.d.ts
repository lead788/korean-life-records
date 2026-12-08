export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestMilitaryServiceCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 본거지(주민등록상 주소)의 시도. 예: 서울특별시 */
	sido: string;
	/** 본거지(주민등록상 주소)의 시군구. 시도까지 함께 보내야 법정동 코드를 찾습니다. 예: 구로구 */
	sigungu: string;
	/** 본거지의 도로명주소. 시도·시군구를 뺀 도로명과 건물번호를 넣습니다. 예: 경인로 123. 넣으면 신청서의 번지·상세주소를 주소검색 결과로 채웁니다. */
	address?: string;
	/** 본거지의 지번(본번-부번). addre 를 넣지 않을 때 대신 씁니다. 예: 123-4 */
	bungi?: string;
	/** 복무 상태. '복무 마침' 또는 '복무 안마침'(최근 1개월 이내 전역자 포함) 중 하나입니다. 생략하면 복무 마침으로 발급합니다. */
	serviceStatus?: string;
}
/** 병적증명서 조회 요청 */
export function requestMilitaryServiceCert(input: RequestMilitaryServiceCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetMilitaryServiceCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 병적증명서 결과 조회 */
export function getMilitaryServiceCert(input: GetMilitaryServiceCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPassportHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 여권 발급 이력 조회 요청 */
export function requestPassportHistory(input: RequestPassportHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPassportHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 여권 발급 이력 결과 조회 */
export function getPassportHistory(input: GetPassportHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPassportStatusInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 통합접수번호 */
	unityRcptNo: string;
}
/** 여권 발급 상태 조회 요청 */
export function requestPassportStatus(input: RequestPassportStatusInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPassportStatusInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 여권 발급 상태 결과 조회 */
export function getPassportStatus(input: GetPassportStatusInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestImmigrationFactCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 기록 대조 시작일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2020-10-10 */
	period_start: string;
	/** 기록 대조 종료일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2023-01-01 */
	period_end: string;
	/** 영문명 병기 여부 Y/N. 기본 N */
	english_name?: string;
	/** 주민등록번호 뒷자리 표시 여부 Y/N. 기본 Y */
	show_rrno_back?: string;
	/** 선원기록 포함 여부 Y/N. 기본 N */
	sailor_record?: string;
	/** 남북왕래 기록 포함 여부 Y/N. 기본 N */
	north_korea_visit?: string;
	/** 출입국 기록 포함 여부 Y/N. 기본 Y */
	immigration_record?: string;
}
/** 출입국에 관한 사실증명 조회 요청 */
export function requestImmigrationFactCert(input: RequestImmigrationFactCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetImmigrationFactCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 출입국에 관한 사실증명 결과 조회 */
export function getImmigrationFactCert(input: GetImmigrationFactCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestLocalTaxPaymentInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 지방세 납부·환급 조회 요청 */
export function requestLocalTaxPayment(input: RequestLocalTaxPaymentInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetLocalTaxPaymentInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 지방세 납부·환급 결과 조회 */
export function getLocalTaxPayment(input: GetLocalTaxPaymentInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPowerBillInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 전기요금 고객번호 10자리 */
	customerNo: string;
	/** 청구년월 YYYYMM. 기본 이번 달 */
	billYm?: string;
}
/** 전기요금 납부내역 조회 요청 */
export function requestPowerBill(input: RequestPowerBillInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPowerBillInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전기요금 납부내역 결과 조회 */
export function getPowerBill(input: GetPowerBillInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestParkingFineTargetInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 주정차 과태료 납부 대상 확인 조회 요청 */
export function requestParkingFineTarget(input: RequestParkingFineTargetInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetParkingFineTargetInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주정차 과태료 납부 대상 확인 결과 조회 */
export function getParkingFineTarget(input: GetParkingFineTargetInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestTechCertVerifyInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 자격증번호 */
	certNo: string;
	/** 요청기관코드. 생략 가능 */
	instCd?: string;
}
/** 국가기술자격증 진위확인 조회 요청 */
export function requestTechCertVerify(input: RequestTechCertVerifyInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTechCertVerifyInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 국가기술자격증 진위확인 결과 조회 */
export function getTechCertVerify(input: GetTechCertVerifyInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForMilitaryServiceCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPassportHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPassportStatus(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForImmigrationFactCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForLocalTaxPayment(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPowerBill(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForParkingFineTarget(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForTechCertVerify(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestMilitaryServiceCert(input: RequestMilitaryServiceCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getMilitaryServiceCert(input: GetMilitaryServiceCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPassportHistory(input: RequestPassportHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getPassportHistory(input: GetPassportHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPassportStatus(input: RequestPassportStatusInput, options?: ApickOptions): Promise<ApickResponse>;
	getPassportStatus(input: GetPassportStatusInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestImmigrationFactCert(input: RequestImmigrationFactCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getImmigrationFactCert(input: GetImmigrationFactCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestLocalTaxPayment(input: RequestLocalTaxPaymentInput, options?: ApickOptions): Promise<ApickResponse>;
	getLocalTaxPayment(input: GetLocalTaxPaymentInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPowerBill(input: RequestPowerBillInput, options?: ApickOptions): Promise<ApickResponse>;
	getPowerBill(input: GetPowerBillInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestParkingFineTarget(input: RequestParkingFineTargetInput, options?: ApickOptions): Promise<ApickResponse>;
	getParkingFineTarget(input: GetParkingFineTargetInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestTechCertVerify(input: RequestTechCertVerifyInput, options?: ApickOptions): Promise<ApickResponse>;
	getTechCertVerify(input: GetTechCertVerifyInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForMilitaryServiceCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPassportHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPassportStatus(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForImmigrationFactCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForLocalTaxPayment(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPowerBill(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForParkingFineTarget(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForTechCertVerify(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestMilitaryServiceCert;
export default main;
