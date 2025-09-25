/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PurchasePaymentResponse } from './PurchasePaymentResponse';
export type PurchaseOrderPaymentResponse = {
    id?: number;
    purchaseOrderId?: number;
    totalAmountPayable?: number;
    totalAmountPaid?: number;
    balance?: number;
    createdAt?: string;
    updatedAt?: string;
    purchasePayments?: Array<PurchasePaymentResponse>;
};

