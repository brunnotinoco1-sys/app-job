# Backend README

API endpoints (default port 4000)

- GET /api/jobs
  - lista vagas
  - query: ?job_type=xxx

- POST /api/jobs
  - cria vaga (protegido): header x-demo-pin: 1234
  - body: { employer, title, job_type, description, salary_min, salary_max, start_date, location }

- GET /api/me
  - retorna usuário demo (protegido)
