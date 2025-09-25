/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ItemResponse } from './ItemResponse';
import type { StoreResponse } from './StoreResponse';
import type { UserResponse } from './UserResponse';
export type StockTransferResponse = {
    id?: number;
    quantity?: number;
    reason?: string;
    initiatedBy?: UserResponse;
    approvedBy?: UserResponse;
    receivedBy?: UserResponse;
    createdAt?: string;
    updatedAt?: string;
    approvedAt?: string;
    receivedAt?: string;
    sourceStore?: StoreResponse;
    destinationStore?: StoreResponse;
    item?: ItemResponse;
};

