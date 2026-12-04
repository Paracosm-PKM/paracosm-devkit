// Generated from Paracosm public models. Do not edit by hand.
/** Supported license plans and the names displayed during activation. */
export declare const activationPlans: readonly [{
    /** Product ID used to activate a Personal Noncommercial license. */
    readonly productId: 1492963;
    /** Plan name displayed to the user. */
    readonly label: "Personal Noncommercial";
}, {
    /** Product ID used to activate a Personal Commercial license. */
    readonly productId: 1493082;
    /** Plan name displayed to the user. */
    readonly label: "Personal Commercial";
}, {
    /** Product ID used to activate a Team Commercial license. */
    readonly productId: 1471992;
    /** Plan name displayed to the user. */
    readonly label: "Team Commercial";
}];
/** Product ID of a supported Paracosm license plan. */
export type ActivationProductId = typeof activationPlans[number]['productId'];
/** Identifies the terms for a license plan or the trial. */
export type AgreementId = ActivationProductId | 'trial';
/** Current terms version for each license plan and the trial. */
export declare const agreementVersions: {
    /** Terms version for Personal Noncommercial. */
    1492963: string;
    /** Terms version for Personal Commercial. */
    1493082: string;
    /** Terms version for Team Commercial. */
    1471992: string;
    /** Terms version for starting a trial. */
    trial: string;
};
/** Identifies the version of the terms accepted by the user. */
export interface AgreementAcceptance {
    /** License plan or trial whose terms were accepted. */
    agreementId: AgreementId;
    /** Version of the terms displayed to the user. */
    version: string;
}
/** A recorded acceptance of the terms. */
export interface AcceptedAgreement extends AgreementAcceptance {
    /** Time of acceptance in Unix milliseconds. */
    acceptedAt: number;
}
export declare const currentAgreement: (agreementId: AgreementId) => AgreementAcceptance;
/** Request to start a trial. */
export interface TrialRequest {
    /** Acceptance of the trial terms. */
    agreement: AgreementAcceptance;
}
export declare const trialDurationMs: number;
/** The trial period and the server clock used to evaluate it. */
export interface TrialStatus {
    /** Trial start in Unix milliseconds. */
    startedAt: number;
    /** Trial expiry in Unix milliseconds. */
    expiresAt: number;
    /** Current server time in Unix milliseconds. */
    serverTime: number;
}
/** Current installation license or trial status. */
export interface ActivationStatus {
    /** Whether the installation has an active license. */
    activated: boolean;
    /** Product ID of the activated plan, when available. */
    productId?: ActivationProductId;
    /** Status message to display to the user. */
    message?: string;
    /** Recorded trial period, when available. */
    trial?: TrialStatus;
}
export declare const trialDaysRemaining: (trial: TrialStatus, now?: number) => number;
export declare const hasActivationAccess: (status: ActivationStatus) => boolean;
/** Request to activate or re-activate a license on this installation. */
export interface ActivationRequest {
    /** License key supplied by the user. */
    licenseKey: string;
    /** Product ID of the plan being activated. */
    productId: ActivationProductId;
    /** Existing license instance ID to reuse during activation. */
    instanceId?: string;
    /** Acceptance of the selected plan's terms. */
    agreement: AgreementAcceptance;
}
/** Payload verified from the signed activation token. */
export interface ActivationClaims {
    /** Expected issuer of the activation token. */
    iss: 'paracosm-license-api';
    /** Expected recipient application for the token. */
    aud: 'paracosm-pkm';
    /** Identifier of the license grant. */
    sub: string;
    /** Time the token was issued in Unix seconds. */
    iat: number;
    /** Type of license granted to this installation. */
    license_type: 'perpetual';
    /** Number of installations allowed by the license. */
    installation_limit: 1;
    /** Unique identifier of the signed token. */
    jti: string;
    /** SHA-256 digest of the license key bound to the token. */
    license_key_sha256: string;
    /** License service's ID for the activated installation. */
    instance_id: string;
    /** Name recorded for the activated installation. */
    instance_name: string;
    /** Store that issued the license. */
    store_id: number;
    /** Product ID used to select the license plan. */
    product_id: ActivationProductId;
    /** Store variant ID for the licensed product. */
    variant_id: number;
}
