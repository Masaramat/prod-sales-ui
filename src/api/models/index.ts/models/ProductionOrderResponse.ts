/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProductionItemResponse } from './ProductionItemResponse';
import type { UnitResponse } from './UnitResponse';
import type { UserResponse } from './UserResponse';
export type ProductionOrderResponse = {
    id?: number;
    status?: ProductionOrderResponse.status;
    inputItems?: Array<ProductionItemResponse>;
    outputItems?: Array<ProductionItemResponse>;
    unit?: UnitResponse;
    createdBy?: UserResponse;
    vettedBy?: UserResponse;
    approvedBy?: UserResponse;
    finishedBy?: UserResponse;
    createdAt?: string;
    updatedAt?: string;
    vettedAt?: string;
    approvedAt?: string;
    finishedAt?: string;
};
export namespace ProductionOrderResponse {
    export enum status {
        PENDING = 'PENDING',
        VETTED = 'VETTED',
        APPROVED = 'APPROVED',
        CLEARED = 'CLEARED',
        REJECTED = 'REJECTED',
        CANCELLED = 'CANCELLED',
        COMPLETED = 'COMPLETED',
    }
}

