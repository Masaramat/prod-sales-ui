/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BankAccountResponse } from './BankAccountResponse';
import type { UserResponse } from './UserResponse';
export type PurchasePaymentResponse = {
    id?: number;
    purchaseOrderPaymentId?: number;
    amount?: number;
    paidBy?: UserResponse;
    paymentDate?: string;
    account?: BankAccountResponse;
};

