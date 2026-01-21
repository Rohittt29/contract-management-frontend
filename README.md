# 📄 Eurusys Contracts – Frontend Assignment

## 🚀 Live Application
🔗 **Deployed on Vercel:**  
👉 https://contract-management-frontend-eight.vercel.app

> _Note: This project is deployed and ready to use. No local setup required._

---

## Overview

This is a frontend-only contract management application built as part of the Eurusys assignment.  
The system allows users to define reusable **Blueprints** and create **Contracts** that follow a strictly controlled lifecycle.

The focus of this project is **correctness, clarity, and frontend architecture**, rather than visual complexity.

---

## Core Concepts

### Blueprints
Blueprints define the structure of a contract by specifying dynamic fields.

Supported field types:
- Text
- Date
- Checkbox
- Signature

Blueprints can be reused to generate multiple contracts.

---

### Contracts
Contracts are instances created from blueprints.  
Each contract stores field values and maintains its own lifecycle state.

---

## Contract Lifecycle

Each contract follows a **strict, unidirectional lifecycle**:

**CREATED → APPROVED → SENT → SIGNED → LOCKED**

Allowed revocation paths:
- CREATED → REVOKED
- SENT → REVOKED

### Rules
- Lifecycle steps cannot be skipped
- Invalid transitions are blocked
- `LOCKED` and `REVOKED` contracts are **read-only**
- Editing is disabled once a contract is finalized or revoked

Lifecycle enforcement is centralized to ensure consistency.

---

## Features

- Create and manage reusable contract blueprints
- Generate contracts dynamically from blueprints
- Enforced lifecycle transitions with valid actions only
- Dashboard with contract status filters
- Persistent data using browser localStorage
- Clean, responsive UI

---

## Tech Stack & Design Decisions

- **React + TypeScript** for type safety and maintainability
- **Vite** for fast development and optimized builds
- **Centralized lifecycle logic** to prevent invalid state transitions
- **Reusable components** for fields, tables, and status indicators
- **LocalStorage** used for persistence (no backend required)

---

## Assumptions & Limitations

**Assumptions**
- Single-user environment
- No authentication required
- Frontend-only scope as per assignment

**Limitations**
- No backend or database
- No role-based access control
- Signatures implemented as text placeholders

---

## Getting Started (Optional)

If running locally:

```bash
npm install
npm run dev
