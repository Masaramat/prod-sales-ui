/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserResponse } from './UserResponse';
export type PromotionResponse = {
    id?: number;
    stockId?: number;
    discountType?: PromotionResponse.discountType;
    discountValue?: number;
    minimumQuantity?: number;
    createdAt?: string;
    updatedAt?: string;
    startDate?: string;
    endDate?: string;
    createdBy?: UserResponse;
};
export namespace PromotionResponse {
    export enum discountType {
        AMOUNT = 'AMOUNT',
        PERCENTAGE = 'PERCENTAGE',
    }
}

