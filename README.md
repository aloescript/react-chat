# React Chat

## Project Structure

```
react-chat/
├── Makefile
├── frontend/
│   ├── app/              # React components and routes
│   ├── public/           # Static public assets
│   ├── .react-router/    # React Router generated types
│   ├── package.json      # Frontend dependencies
│   ├── react-router.config.ts  # Router config (SPA mode)
│   ├── vite.config.ts    # Vite configuration
│   ├── tsconfig.json     # TypeScript configuration
│   └── dist/             # Production build output
│       └── client/
│           ├── index.html
│           └── assets/
└── node_modules/         # Dependencies (inside frontend/)
```

## Makefile Commands

| Command | Description |
|---------|-------------|
| `make front` | Start frontend dev server (Vite, port 5173) |
| `make backend` | Start backend API server (port 5001) |
| `make build` | Build frontend for production → `frontend/dist` |
| `make start` | Serve production build (port 5001) |

## Getting Started

### Installation

Install the dependencies from the `frontend` directory:

```bash
cd frontend && npm install
```

### Development

Start the frontend dev server:

```bash
make front
```

Start the backend API server (in a separate terminal):

```bash
make backend
```

Your application will be available at `http://localhost:5173`.

### Building for Production

Create a production build:

```bash
make build
```

### Deployment

#### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.

---

Built with ❤️ using React Router.
