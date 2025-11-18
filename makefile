dev:
	cd front && npm run dev

wp-up:
	cd wp && docker compose up -d

all-up:
	cd wp && docker compose up -d
	cd front && npm run dev
