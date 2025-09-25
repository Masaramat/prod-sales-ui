/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PurchasePaymentRequest = {
    purchaseOrderPaymentId: number;
    amount: number;
    paymentMethod?: PurchasePaymentRequest.paymentMethod;
    accountId?: number;
};
export namespace PurchasePaymentRequest {
    export enum paymentMethod {
        CASH = 'CASH',
        TRANSFER = 'TRANSFER',
        POS = 'POS',
    }
}

