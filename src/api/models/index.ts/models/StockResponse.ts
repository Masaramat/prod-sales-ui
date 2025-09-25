/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BatchResponse } from './BatchResponse';
import type { ItemResponse } from './ItemResponse';
import type { PricingResponse } from './PricingResponse';
import type { PromotionResponse } from './PromotionResponse';
import type { StoreResponse } from './StoreResponse';
export type StockResponse = {
    id?: number;
    totalQuantity?: number;
    createdAt?: string;
    updatedAt?: string;
    item?: ItemResponse;
    batches?: Array<BatchResponse>;
    store?: StoreResponse;
    price?: PricingResponse;
    promotions?: Array<PromotionResponse>;
};

