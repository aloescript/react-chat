start:
	cd frontend && npx start-server -s ./dist/client

front:
	cd frontend && npm run dev

build:
	cd frontend && npm run build

backend:
	cd frontend && npx start-server
