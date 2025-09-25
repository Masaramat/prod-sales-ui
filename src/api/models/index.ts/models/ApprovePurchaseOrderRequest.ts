/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type ApprovePurchaseOrderRequest = {
    purchaseOrderId: number;
    quotationId?: number;
    discountType?: ApprovePurchaseOrderRequest.discountType;
    discountValue?: number;
    taxRate?: number;
};
export namespace ApprovePurchaseOrderRequest {
    export enum discountType {
        AMOUNT = 'AMOUNT',
        PERCENTAGE = 'PERCENTAGE',
    }
}

