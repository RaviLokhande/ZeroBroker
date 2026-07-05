# Security Standards

## OWASP Protection

### SQL Injection

Protection:

* Prisma ORM
* Parameterized Queries

### XSS

Protection:

* Input Sanitization
* Output Escaping

### CSRF

Protection:

* SameSite Cookies
* CSRF Tokens (Future)

### Authentication

* JWT
* Refresh Tokens

### Password Security

* bcrypt hashing

### Rate Limiting

* Login attempts limited

### Authorization

RBAC

Roles:

* TENANT
* OWNER
* BROKER
* ADMIN

### Audit Logs

Track:

* Login
* Logout
* Property Creation
* Property Update
* Property Deletion
