# MONETRA Architecture Overview

## Application boundaries

The React + TypeScript application remains a standalone Vite frontend. The FastAPI service lives under `backend/` and exposes versioned HTTP endpoints under `/api/v1`. The frontend should call that API through an explicit client layer in a future milestone; it does not access PostgreSQL directly. CORS origins are configured through environment settings and default to the two local Vite development origins.

The health endpoint is a liveness check. It reports that the API process is running and deliberately does not require PostgreSQL to be available. Database readiness can be added as a separate operational check when connection lifecycle and deployment requirements are defined.

## Backend layers

- `api/v1` contains HTTP routing and transport concerns.
- `schemas` contains Pydantic request and response contracts.
- `services` will coordinate application use cases.
- `providers` will isolate external market data vendors behind adapters.
- `normalizers` will map source payloads to MONETRA's canonical financial vocabulary.
- `repositories` will own SQLAlchemy persistence queries.
- `models` and `core/database.py` define SQLAlchemy's declarative base and database setup.

Routes should validate input and call a service. Services should depend on provider/repository interfaces rather than vendor-specific HTTP or SQL details. No financial calculations or provider calls are included in this milestone.

## Provider adapter architecture

Each future provider adapter should implement a narrow internal interface for the data it supports (for example, company identifiers, filings, or market observations). Provider-specific authentication, pagination, rate limits, retries, and raw response formats remain inside the adapter. Providers should be replaceable and should not leak proprietary response schemas into the API or database model.

Adapters are not selected or connected yet. Credentials belong in local environment configuration or a future secret manager and must never be committed.

## Financial data normalisation

Provider data should first be retained as an auditable source payload, then mapped into versioned canonical records. Normalization should explicitly handle fiscal periods, currencies, units/scales, accounting standards, restatements, null/unknown values, and source-specific concepts. Raw values and normalized values must remain distinguishable. Currency conversion and derived financial metrics are separate, future decisions; this milestone performs neither.

## Database design

PostgreSQL is the persistence target, accessed with SQLAlchemy 2.x and the psycopg 3 driver. Alembic owns schema migrations. The SQLAlchemy declarative base uses deterministic constraint naming to keep migrations reviewable. Future entities should distinguish canonical companies from market listings and external identifiers, since one company may have multiple listings and identifiers across exchanges.

Financial statements and market observations should use explicit period/as-of dates, currency and unit metadata, source references, and uniqueness constraints appropriate to their natural keys. Do not treat ticker symbols as globally unique company identifiers. No domain tables have been created yet.

## Data provenance

Every imported fact should be traceable to its provider, source record/document, retrieval timestamp, provider publication/as-of timestamp, and normalization version. Preserve source lineage and correction/restatement history so users can understand where a reported figure came from and why it may have changed. Provenance is a design requirement for future ingestion; this milestone stores no company data.

## Indian and global market support

The domain should separate companies, legal entities where needed, and exchange listings. Model exchange and country identifiers explicitly (prefer stable codes such as ISO country/currency codes and MIC exchange identifiers where applicable). Store currencies and units with observations rather than assuming INR or USD. Support local fiscal calendars, time zones, filing regimes, accounting standards, and market-specific identifiers without making one market's conventions global defaults. Indian instruments may require exchange-specific symbols and identifiers; those should be listing attributes, not company primary keys.

Specific exchange coverage, identifier standards, and market calendars remain to be selected during domain modeling. No market-specific data is fabricated here.

## Future ingestion pipeline

A future ingestion workflow can be organized as: scheduled/requested ingestion job → provider adapter → immutable raw payload capture → normalization and validation → provenance-enriched canonical records → repository/database persistence → API query. Jobs should be idempotent, observable, retryable, rate-limit aware, and preserve failures for review. Data quality checks and reconciliation must precede exposing records to valuation and analysis features.

This milestone creates only the application/configuration foundation and migration framework; it does not implement workers, external integrations, or financial models.
