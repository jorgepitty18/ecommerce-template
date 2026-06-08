.PHONY: dev db test logs

dev:
	docker compose up -d
	docker compose logs -f

down:
	docker compose down

db:
	cd backend && npx prisma generate && npx prisma db push && npx prisma db seed

reset:
	docker compose down -v
	docker compose up -d

logs:
	docker compose logs -f

test-backend:
	cd backend && npx jest

test-frontend:
	cd frontend && npx jest
