package dev.panelkit;

import java.time.Instant;

/** Normalized record emitted after a successful resource mutation. */
public record AuditEvent(
    int version,
    Instant occurredAt,
    String actor,
    String tenant,
    String resource,
    String operation,
    String recordId
) {}
