CREATE TABLE saved_techniques (
  owner_id TEXT NOT NULL,
  technique_id TEXT NOT NULL,
  PRIMARY KEY (owner_id, technique_id)
) WITHOUT ROWID;
