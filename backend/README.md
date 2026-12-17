# MONETRA Backend

## Requirements

- Python 3.11 or newer
- PostgreSQL for future persistence work (the health endpoint and tests do not require a running database)

## PowerShell setup

From the repository root:

```powershell
py -m venv backend\.venv
.\backend\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt
Copy-Item backend\.env.example backend\.env
```

Edit `backend\.env` with the local PostgreSQL connection details. Do not commit `.env` or real credentials. The committed `.env.example` contains placeholder values only.

## Run tests

```powershell
Set-Location backend
python -m pytest
```

## Run the API

From the `backend` directory (with its virtual environment active):

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Check `http://127.0.0.1:8000/api/v1/health` or open `http://127.0.0.1:8000/docs`. The API health endpoint does not require PostgreSQL. A database server is needed when database-backed features and migrations are introduced.

To return to the project root in PowerShell, use `Set-Location ..`. The frontend can be built independently with `npm run build`.
