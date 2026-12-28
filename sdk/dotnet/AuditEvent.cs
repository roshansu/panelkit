using System;
using System.Text.Json.Serialization;

namespace PanelKit;

public sealed record AuditEvent(
    [property: JsonPropertyName("version")] int Version,
    [property: JsonPropertyName("occurredAt")] DateTimeOffset OccurredAt,
    [property: JsonPropertyName("actor")] string Actor,
    [property: JsonPropertyName("tenant")] string Tenant,
    [property: JsonPropertyName("resource")] string Resource,
    [property: JsonPropertyName("operation")] string Operation,
    [property: JsonPropertyName("recordId")] string RecordId
);
