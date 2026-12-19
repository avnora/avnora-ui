-- AvnoraUI shared token/migration placeholder
CREATE TABLE IF NOT EXISTS UI_SETTINGS (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key_name VARCHAR(255) NOT NULL UNIQUE,
    key_value TEXT NOT NULL
);
