/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PromotionRequest = {
    stockId: number;
    discountType: PromotionRequest.discountType;
    discountValue: number;
    minimumQuantity: number;
    startDate?: string;
    endDate?: string;
};
export namespace PromotionRequest {
    export enum discountType {
        AMOUNT = 'AMOUNT',
        PERCENTAGE = 'PERCENTAGE',
    }
}

