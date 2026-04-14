# Scrybit Waiver Prototype – Vercel Deploy Package

This is a deployable Next.js prototype for the **Admin-Controlled, Auditable Subscription Fee Waiver Module**.

## What is included
- Admin overview dashboard
- Create waiver request flow
- Approval queue and approval-path preview
- Audit and ledger visibility
- Reporting and risk controls
- End-user impact preview
- Failure handling and fail-closed scenarios

## Local run
```bash
npm install
npm run dev
```

## Deploy to Vercel
### Option 1: Drag-and-drop via GitHub
1. Upload this folder to a GitHub repository.
2. Log in to Vercel.
3. Click **Add New Project**.
4. Import the GitHub repo.
5. Keep the default Next.js settings.
6. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm install -g vercel
vercel
```

## Build command
```bash
npm run build
```

## Output
Vercel will provide a public shareable URL after deployment.
