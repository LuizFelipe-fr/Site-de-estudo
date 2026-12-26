CREATE TABLE acessos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  evento TEXT NOT NULL,
  pagina TEXT NOT NULL,
  acertos INTEGER,
  total INTEGER,
  criado_em INTEGER NOT NULL
);
CREATE INDEX acessos_criado_em ON acessos (criado_em);
