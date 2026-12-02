import { findAuditEventsForScope } from '../repositories/audit.repository';
import type { AuditScope } from '../repositories/audit.repository';

export function findAuditEventsService(
    scope: AuditScope,
    page: number,
    limit: number
) {
    return findAuditEventsForScope(
        scope,
        page,
        limit
    );
}