/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserResponse } from './UserResponse';
export type PricingResponse = {
    id?: number;
    price?: number;
    createdBy?: UserResponse;
    approvedBy?: UserResponse;
    cratedAt?: string;
    updatedAt?: string;
    stockId?: number;
    isActive?: boolean;
};

