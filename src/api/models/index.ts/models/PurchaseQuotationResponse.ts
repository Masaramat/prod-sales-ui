/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SupplierResponse } from './SupplierResponse';
import type { UserResponse } from './UserResponse';
export type PurchaseQuotationResponse = {
    id?: number;
    quotationNumber?: string;
    amount?: number;
    invoiceUrl?: string;
    status?: PurchaseQuotationResponse.status;
    createdAt?: string;
    updatedAt?: string;
    createdBy?: UserResponse;
    supplier?: SupplierResponse;
};
export namespace PurchaseQuotationResponse {
    export enum status {
        PENDING = 'PENDING',
        APPROVED = 'APPROVED',
        REJECTED = 'REJECTED',
        EXPIRED = 'EXPIRED',
        ORDERED = 'ORDERED',
    }
}

