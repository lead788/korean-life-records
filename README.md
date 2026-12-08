# korean-life-records — 병적·여권·출입국 등 생활 행정 증명 (Korean civil records and certificates)

[![npm](https://img.shields.io/npm/v/korean-life-records.svg)](https://www.npmjs.com/package/korean-life-records) [![license](https://img.shields.io/npm/l/korean-life-records.svg)](LICENSE)

**병적증명, 여권 발급 이력·상태, 출입국 사실증명, 지방세·전기요금 납부 내역을 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean military service, passport, immigration, local tax and utility payment records.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records) · [개발가이드](https://apick.app/dev_guide/data_military_service_cert?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-life-records
```

```js
const { requestMilitaryServiceCert } = require('korean-life-records');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestMilitaryServiceCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', sido: 'sample-sido', sigungu: 'sample-sigungu', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestMilitaryServiceCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', sido: 'sample-sido', sigungu: 'sample-sigungu', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**병적증명서 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_military_service_cert/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","sido":"sample-sido","sigungu":"sample-sigungu","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_military_service_cert \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","sido":"sample-sido","sigungu":"sample-sigungu","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [병적증명서 조회 요청 개발가이드](https://apick.app/dev_guide/data_military_service_cert?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-life-records` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-life-records').requestMilitaryServiceCert({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','sido':'sample-sido','sigungu':'sample-sigungu','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestMilitaryServiceCert } = require('korean-life-records');

const result = await requestMilitaryServiceCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', sido: 'sample-sido', sigungu: 'sample-sigungu', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestMilitaryServiceCert()` | 병적증명서 조회 요청 | 20P |
| `getMilitaryServiceCert()` | 병적증명서 결과 조회 | 개발가이드 참고 |
| `requestPassportHistory()` | 여권 발급 이력 조회 요청 | 20P |
| `getPassportHistory()` | 여권 발급 이력 결과 조회 | 개발가이드 참고 |
| `requestPassportStatus()` | 여권 발급 상태 조회 요청 | 20P |
| `getPassportStatus()` | 여권 발급 상태 결과 조회 | 개발가이드 참고 |
| `requestImmigrationFactCert()` | 출입국에 관한 사실증명 조회 요청 | 20P |
| `getImmigrationFactCert()` | 출입국에 관한 사실증명 결과 조회 | 개발가이드 참고 |
| `requestLocalTaxPayment()` | 지방세 납부·환급 조회 요청 | 20P |
| `getLocalTaxPayment()` | 지방세 납부·환급 결과 조회 | 개발가이드 참고 |
| `requestPowerBill()` | 전기요금 납부내역 조회 요청 | 20P |
| `getPowerBill()` | 전기요금 납부내역 결과 조회 | 개발가이드 참고 |
| `requestParkingFineTarget()` | 주정차 과태료 납부 대상 확인 조회 요청 | 20P |
| `getParkingFineTarget()` | 주정차 과태료 납부 대상 확인 결과 조회 | 개발가이드 참고 |
| `requestTechCertVerify()` | 국가기술자격증 진위확인 조회 요청 | 20P |
| `getTechCertVerify()` | 국가기술자격증 진위확인 결과 조회 | 개발가이드 참고 |
| `waitForMilitaryServiceCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPassportHistory(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPassportStatus(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForImmigrationFactCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForLocalTaxPayment(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPowerBill(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForParkingFineTarget(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForTechCertVerify(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestMilitaryServiceCert(input, options?)` — 병적증명서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `sido` | string | 필수 | 본거지(주민등록상 주소)의 시도. 예: 서울특별시 |
| `sigungu` | string | 필수 | 본거지(주민등록상 주소)의 시군구. 시도까지 함께 보내야 법정동 코드를 찾습니다. 예: 구로구 |
| `address` | string | 선택 | 본거지의 도로명주소. 시도·시군구를 뺀 도로명과 건물번호를 넣습니다. 예: 경인로 123. 넣으면 신청서의 번지·상세주소를 주소검색 결과로 채웁니다. |
| `bungi` | string | 선택 | 본거지의 지번(본번-부번). addre 를 넣지 않을 때 대신 씁니다. 예: 123-4 |
| `serviceStatus` | string | 선택 | 복무 상태. '복무 마침' 또는 '복무 안마침'(최근 1개월 이내 전역자 포함) 중 하나입니다. 생략하면 복무 마침으로 발급합니다. |

### `getMilitaryServiceCert(input, options?)` — 병적증명서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPassportHistory(input, options?)` — 여권 발급 이력 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |

### `getPassportHistory(input, options?)` — 여권 발급 이력 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPassportStatus(input, options?)` — 여권 발급 상태 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `unityRcptNo` | string | 필수 | 통합접수번호 |

### `getPassportStatus(input, options?)` — 여권 발급 상태 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestImmigrationFactCert(input, options?)` — 출입국에 관한 사실증명 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `period_start` | string | 필수 | 기록 대조 시작일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2020-10-10 |
| `period_end` | string | 필수 | 기록 대조 종료일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2023-01-01 |
| `english_name` | string | 선택 | 영문명 병기 여부 Y/N. 기본 N |
| `show_rrno_back` | string | 선택 | 주민등록번호 뒷자리 표시 여부 Y/N. 기본 Y |
| `sailor_record` | string | 선택 | 선원기록 포함 여부 Y/N. 기본 N |
| `north_korea_visit` | string | 선택 | 남북왕래 기록 포함 여부 Y/N. 기본 N |
| `immigration_record` | string | 선택 | 출입국 기록 포함 여부 Y/N. 기본 Y |

### `getImmigrationFactCert(input, options?)` — 출입국에 관한 사실증명 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestLocalTaxPayment(input, options?)` — 지방세 납부·환급 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |

### `getLocalTaxPayment(input, options?)` — 지방세 납부·환급 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPowerBill(input, options?)` — 전기요금 납부내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `customerNo` | string | 필수 | 전기요금 고객번호 10자리 |
| `billYm` | string | 선택 | 청구년월 YYYYMM. 기본 이번 달 |

### `getPowerBill(input, options?)` — 전기요금 납부내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestParkingFineTarget(input, options?)` — 주정차 과태료 납부 대상 확인 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |

### `getParkingFineTarget(input, options?)` — 주정차 과태료 납부 대상 확인 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestTechCertVerify(input, options?)` — 국가기술자격증 진위확인 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `certNo` | string | 필수 | 자격증번호 |
| `instCd` | string | 선택 | 요청기관코드. 생략 가능 |

### `getTechCertVerify(input, options?)` — 국가기술자격증 진위확인 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForMilitaryServiceCert`

```js
const { requestMilitaryServiceCert, waitForMilitaryServiceCert } = require('korean-life-records');
const accepted = await requestMilitaryServiceCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', sido: 'sample-sido', sigungu: 'sample-sigungu', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForMilitaryServiceCert(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPassportHistory`

```js
const { requestPassportHistory, waitForPassportHistory } = require('korean-life-records');
const accepted = await requestPassportHistory({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPassportHistory(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPassportStatus`

```js
const { requestPassportStatus, waitForPassportStatus } = require('korean-life-records');
const accepted = await requestPassportStatus({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', unityRcptNo: 'sample-unityRcptNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPassportStatus(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForImmigrationFactCert`

```js
const { requestImmigrationFactCert, waitForImmigrationFactCert } = require('korean-life-records');
const accepted = await requestImmigrationFactCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', period_start: 'sample-period_start', period_end: 'sample-period_end', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForImmigrationFactCert(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForLocalTaxPayment`

```js
const { requestLocalTaxPayment, waitForLocalTaxPayment } = require('korean-life-records');
const accepted = await requestLocalTaxPayment({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForLocalTaxPayment(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPowerBill`

```js
const { requestPowerBill, waitForPowerBill } = require('korean-life-records');
const accepted = await requestPowerBill({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', customerNo: 'sample-customerNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPowerBill(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForParkingFineTarget`

```js
const { requestParkingFineTarget, waitForParkingFineTarget } = require('korean-life-records');
const accepted = await requestParkingFineTarget({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForParkingFineTarget(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForTechCertVerify`

```js
const { requestTechCertVerify, waitForTechCertVerify } = require('korean-life-records');
const accepted = await requestTechCertVerify({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', certNo: 'sample-certNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForTechCertVerify(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-resident-registration | [npm](https://www.npmjs.com/package/korean-resident-registration) | [GitHub](https://github.com/lead788/korean-resident-registration) |
| korean-family-cert | [npm](https://www.npmjs.com/package/korean-family-cert) | [GitHub](https://github.com/lead788/korean-family-cert) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_military_service_cert?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-life-records)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
