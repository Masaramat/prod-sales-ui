/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PurchaseItemResponse } from './PurchaseItemResponse';
import type { PurchaseOrderPaymentResponse } from './PurchaseOrderPaymentResponse';
import type { PurchaseQuotationResponse } from './PurchaseQuotationResponse';
import type { UnitResponse } from './UnitResponse';
import type { UserResponse } from './UserResponse';
export type PurchaseOrderResponse = {
    id?: number;
    status?: PurchaseOrderResponse.status;
    orderDate?: string;
    updatedAt?: string;
    quotations?: Array<PurchaseQuotationResponse>;
    items?: Array<PurchaseItemResponse>;
    subTotal?: number;
    discountType?: PurchaseOrderResponse.discountType;
    discountAmount?: number;
    totalAmount?: number;
    tax?: number;
    taxRate?: number;
    discountValue?: number;
    createdBy?: UserResponse;
    vettedBy?: UserResponse;
    approvedBy?: UserResponse;
    clearedBy?: UserResponse;
    paidBy?: UserResponse;
    unit?: UnitResponse;
    orderPayment?: PurchaseOrderPaymentResponse;
};
export namespace PurchaseOrderResponse {
    export enum status {
        PENDING = 'PENDING',
        VETTED = 'VETTED',
        APPROVED = 'APPROVED',
        CLEARED = 'CLEARED',
        REJECTED = 'REJECTED',
        CANCELLED = 'CANCELLED',
        COMPLETED = 'COMPLETED',
    }
    export enum discountType {
        AMOUNT = 'AMOUNT',
        PERCENTAGE = 'PERCENTAGE',
    }
}

