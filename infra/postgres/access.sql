-- Re-applied by db:migrate. Keep worker reads limited to public item data.
BEGIN;
CREATE OR REPLACE VIEW public.matching_input AS
SELECT r.id, r.revision, r.kind, r.title, r.description,
       r.author_id AS author_key, c.slug AS category, l.slug AS location, r.event_date
FROM public.reports r
JOIN public.members m ON m.id = r.author_id
JOIN public.categories c ON c.id = r.category_id
JOIN public.locations l ON l.id = r.location_id
WHERE r.status = 'OPEN' AND r.hidden_at IS NULL
  AND r.expires_at > now() AND m.status = 'ACTIVE';
REVOKE ALL ON public.matching_input FROM PUBLIC;
GRANT SELECT ON public.matching_input TO portal_matcher;
GRANT SELECT ON public.locations, public.categories, public.matches TO portal_web;
GRANT SELECT, INSERT, UPDATE ON public.members, public.reports, public.images,
  public.claims, public.notifications, public.flags TO portal_web;
GRANT SELECT, INSERT ON public.audit_events TO portal_web;
COMMIT;
