-- Loaded once by the disposable development cluster.
CREATE ROLE portal_web LOGIN PASSWORD 'web_local' NOSUPERUSER NOCREATEDB NOCREATEROLE;
CREATE ROLE portal_matcher LOGIN PASSWORD 'matcher_local' NOSUPERUSER NOCREATEDB NOCREATEROLE;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT USAGE ON SCHEMA public TO portal_web, portal_matcher;
