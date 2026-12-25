BEGIN;
CREATE TABLE IF NOT EXISTS panelkit_migrations (version_no INT PRIMARY KEY, applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP);
DO $$
BEGIN
IF NOT EXISTS (SELECT 1 FROM panelkit_migrations WHERE version_no=1) THEN
CREATE TABLE orders (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  status VARCHAR(12) NOT NULL CHECK (status IN ('Draft','Paid'))
);
INSERT INTO panelkit_migrations(version_no) VALUES(1);
END IF;
END $$;
COMMIT;
