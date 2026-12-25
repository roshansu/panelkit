-- PostgreSQL. Use LONGTEXT on MySQL or NVARCHAR(MAX) on SQL Server.
CREATE TABLE _panelkit_inbox (
    owner_id VARCHAR(64) PRIMARY KEY,
    revision BIGINT NOT NULL,
    payload TEXT NOT NULL
);
