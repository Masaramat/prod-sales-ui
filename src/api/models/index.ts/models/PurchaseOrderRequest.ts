/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PurchaseItemRequest } from './PurchaseItemRequest';
import type { PurchaseQuotationRequest } from './PurchaseQuotationRequest';
export type PurchaseOrderRequest = {
    quotations?: Array<PurchaseQuotationRequest>;
    items?: Array<PurchaseItemRequest>;
};

