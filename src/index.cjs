'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestMilitaryServiceCert: { path: "/rest/req_military_service_cert", method: "POST" },
	getMilitaryServiceCert: { path: "/rest/get_military_service_cert", method: "POST" },
	requestPassportHistory: { path: "/rest/req_passport_history", method: "POST" },
	getPassportHistory: { path: "/rest/get_passport_history", method: "POST" },
	requestPassportStatus: { path: "/rest/req_passport_status", method: "POST" },
	getPassportStatus: { path: "/rest/get_passport_status", method: "POST" },
	requestImmigrationFactCert: { path: "/rest/req_immigration_fact_cert", method: "POST" },
	getImmigrationFactCert: { path: "/rest/get_immigration_fact_cert", method: "POST" },
	requestLocalTaxPayment: { path: "/rest/req_local_tax_payment", method: "POST" },
	getLocalTaxPayment: { path: "/rest/get_local_tax_payment", method: "POST" },
	requestPowerBill: { path: "/rest/req_power_bill", method: "POST" },
	getPowerBill: { path: "/rest/get_power_bill", method: "POST" },
	requestParkingFineTarget: { path: "/rest/req_parking_fine_target", method: "POST" },
	getParkingFineTarget: { path: "/rest/get_parking_fine_target", method: "POST" },
	requestTechCertVerify: { path: "/rest/req_tech_cert_verify", method: "POST" },
	getTechCertVerify: { path: "/rest/get_tech_cert_verify", method: "POST" },
};

/** 병적증명서 조회 요청 */
function requestMilitaryServiceCert(input, options) {
	return request(OPS.requestMilitaryServiceCert, input, options);
}

/** 병적증명서 결과 조회 */
function getMilitaryServiceCert(input, options) {
	return request(OPS.getMilitaryServiceCert, input, options);
}

/** 여권 발급 이력 조회 요청 */
function requestPassportHistory(input, options) {
	return request(OPS.requestPassportHistory, input, options);
}

/** 여권 발급 이력 결과 조회 */
function getPassportHistory(input, options) {
	return request(OPS.getPassportHistory, input, options);
}

/** 여권 발급 상태 조회 요청 */
function requestPassportStatus(input, options) {
	return request(OPS.requestPassportStatus, input, options);
}

/** 여권 발급 상태 결과 조회 */
function getPassportStatus(input, options) {
	return request(OPS.getPassportStatus, input, options);
}

/** 출입국에 관한 사실증명 조회 요청 */
function requestImmigrationFactCert(input, options) {
	return request(OPS.requestImmigrationFactCert, input, options);
}

/** 출입국에 관한 사실증명 결과 조회 */
function getImmigrationFactCert(input, options) {
	return request(OPS.getImmigrationFactCert, input, options);
}

/** 지방세 납부·환급 조회 요청 */
function requestLocalTaxPayment(input, options) {
	return request(OPS.requestLocalTaxPayment, input, options);
}

/** 지방세 납부·환급 결과 조회 */
function getLocalTaxPayment(input, options) {
	return request(OPS.getLocalTaxPayment, input, options);
}

/** 전기요금 납부내역 조회 요청 */
function requestPowerBill(input, options) {
	return request(OPS.requestPowerBill, input, options);
}

/** 전기요금 납부내역 결과 조회 */
function getPowerBill(input, options) {
	return request(OPS.getPowerBill, input, options);
}

/** 주정차 과태료 납부 대상 확인 조회 요청 */
function requestParkingFineTarget(input, options) {
	return request(OPS.requestParkingFineTarget, input, options);
}

/** 주정차 과태료 납부 대상 확인 결과 조회 */
function getParkingFineTarget(input, options) {
	return request(OPS.getParkingFineTarget, input, options);
}

/** 국가기술자격증 진위확인 조회 요청 */
function requestTechCertVerify(input, options) {
	return request(OPS.requestTechCertVerify, input, options);
}

/** 국가기술자격증 진위확인 결과 조회 */
function getTechCertVerify(input, options) {
	return request(OPS.getTechCertVerify, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForMilitaryServiceCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getMilitaryServiceCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPassportHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPassportHistory({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPassportStatus(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPassportStatus({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForImmigrationFactCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getImmigrationFactCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForLocalTaxPayment(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getLocalTaxPayment({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPowerBill(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPowerBill({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForParkingFineTarget(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getParkingFineTarget({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTechCertVerify(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTechCertVerify({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestMilitaryServiceCert: bind(requestMilitaryServiceCert),
		getMilitaryServiceCert: bind(getMilitaryServiceCert),
		requestPassportHistory: bind(requestPassportHistory),
		getPassportHistory: bind(getPassportHistory),
		requestPassportStatus: bind(requestPassportStatus),
		getPassportStatus: bind(getPassportStatus),
		requestImmigrationFactCert: bind(requestImmigrationFactCert),
		getImmigrationFactCert: bind(getImmigrationFactCert),
		requestLocalTaxPayment: bind(requestLocalTaxPayment),
		getLocalTaxPayment: bind(getLocalTaxPayment),
		requestPowerBill: bind(requestPowerBill),
		getPowerBill: bind(getPowerBill),
		requestParkingFineTarget: bind(requestParkingFineTarget),
		getParkingFineTarget: bind(getParkingFineTarget),
		requestTechCertVerify: bind(requestTechCertVerify),
		getTechCertVerify: bind(getTechCertVerify),
		waitForMilitaryServiceCert: function (id, options) { return waitForMilitaryServiceCert(id, Object.assign({}, base, options)); },
		waitForPassportHistory: function (id, options) { return waitForPassportHistory(id, Object.assign({}, base, options)); },
		waitForPassportStatus: function (id, options) { return waitForPassportStatus(id, Object.assign({}, base, options)); },
		waitForImmigrationFactCert: function (id, options) { return waitForImmigrationFactCert(id, Object.assign({}, base, options)); },
		waitForLocalTaxPayment: function (id, options) { return waitForLocalTaxPayment(id, Object.assign({}, base, options)); },
		waitForPowerBill: function (id, options) { return waitForPowerBill(id, Object.assign({}, base, options)); },
		waitForParkingFineTarget: function (id, options) { return waitForParkingFineTarget(id, Object.assign({}, base, options)); },
		waitForTechCertVerify: function (id, options) { return waitForTechCertVerify(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestMilitaryServiceCert;
module.exports.default = requestMilitaryServiceCert;
Object.assign(module.exports, { requestMilitaryServiceCert, getMilitaryServiceCert, requestPassportHistory, getPassportHistory, requestPassportStatus, getPassportStatus, requestImmigrationFactCert, getImmigrationFactCert, requestLocalTaxPayment, getLocalTaxPayment, requestPowerBill, getPowerBill, requestParkingFineTarget, getParkingFineTarget, requestTechCertVerify, getTechCertVerify, waitForMilitaryServiceCert, waitForPassportHistory, waitForPassportStatus, waitForImmigrationFactCert, waitForLocalTaxPayment, waitForPowerBill, waitForParkingFineTarget, waitForTechCertVerify, createClient, ApickError });
