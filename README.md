
# Ecommerce website

This is a code bundle for Ecommerce website. The original project is available at https://www.figma.com/design/aZXCE0srVIULBWq0sK56WD/Ecommerce-website.

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Admin access

Admin pages and privileged server endpoints require a Supabase-authenticated user whose server-managed `app_metadata.role` is set to `admin`. Configure this role only through trusted server-side tooling or the Supabase Auth admin interface; never use user-editable metadata. Admin API calls must send `Authorization: Bearer <Supabase access token>`. Missing or invalid sessions receive HTTP 401; authenticated users without the admin role receive HTTP 403.