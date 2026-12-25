SET XACT_ABORT ON;
BEGIN TRANSACTION;
IF OBJECT_ID('dbo.panelkit_migrations','U') IS NULL
BEGIN
CREATE TABLE panelkit_migrations (version_no INT PRIMARY KEY, applied_at DATETIME2 NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE orders (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  title NVARCHAR(160) NOT NULL,
  status VARCHAR(12) NOT NULL CHECK (status IN ('Draft','Paid'))
);
INSERT INTO panelkit_migrations (version_no) VALUES (1);
END;
COMMIT;
