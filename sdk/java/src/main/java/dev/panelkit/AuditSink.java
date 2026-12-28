package dev.panelkit;

@FunctionalInterface
public interface AuditSink {
    void record(AuditEvent event);
}
