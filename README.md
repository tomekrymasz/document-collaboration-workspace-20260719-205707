# Real-Time Collaborative Document Platform

A production-like multi-tenant Workspace and Collaborative Document system built with Next.js 14, TypeScript, Tailwind CSS, PostgreSQL, and Prisma ORM.

## Features & Route Integrations
This workspace features a highly robust routing setup mapped to standard collaborative tools:
- **Authentication**: Custom security session storage.
- **Documents & Workspaces**: Full-featured workspaces, folders, editing tools, and audit versions.
- **Security-First Best Practices**: Integrates standard helpers for SSRF filtering, Safe PDF Command Generation, Path Traversal Escapes, and parameterized SQL builders.

## Getting Started

### Local Postgres and Redis Stack
Start the databases locally using docker-compose:
