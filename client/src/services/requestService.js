import { bloodService } from './bloodService';
import { bedService } from './bedService';

// Thin convenience wrapper matching the spec's services/requestService.js -
// most call sites use bloodService.requests / bedService.requests directly.
export const requestService = {
  blood: bloodService.requests,
  bed: bedService.requests,
};
