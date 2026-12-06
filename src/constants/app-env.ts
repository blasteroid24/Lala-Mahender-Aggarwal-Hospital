/** Database hosts that count as "local" — APP_ENV=development is refused against any other host (D-044). */
export const LOCAL_DATABASE_HOSTS: readonly string[] = ['localhost', '127.0.0.1', '[::1]']
