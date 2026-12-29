# 🍌 BananaCare — AI-Powered Banana Plant Disease Detection

Upload a banana leaf photo, review the model’s prediction, and track changes across your farms and plantations. BananaCare recognizes **healthy leaves**, **Cordana**, **Pestalotiopsis**, and **Sigatoka**.

**[Open BananaCare](https://bananacare-ai.vercel.app/login)** · [Gemini assistant](#gemini-ai-assistant) · [Screenshots](#screenshots) · [Key features](#key-features) · [Run locally](#getting-started)

[![BananaCare dashboard with farm totals, health status, the latest leaf scan and quick actions](docs/screenshots/dashboard.jpg)](docs/screenshots/dashboard.jpg)

## Try the demo

1. Open the [login page](https://bananacare-ai.vercel.app/login) and click **Try Demo**. Leave both fields blank.
2. Choose **History** and select a disease filter. Open **View Details** to see a saved photo, symptoms and care suggestions.
3. To run your own scan, save a [healthy leaf](bananacare-backend/ai-service/dataset/processed/validation/healthy/0.jpeg) or a [Sigatoka sample](bananacare-backend/ai-service/dataset/processed/validation/sigatoka/119.jpeg). Open **Diagnose**, select a plantation, upload the photo and click **Diagnose Leaf**.

4. Select **Explain this result** to prepare a question about the prediction. Review it, choose a reply language and send it.

> The demo is shared. Other visitors can see uploads and change farm records. Use sample data only.

BananaCare was developed in collaboration by [Krushna](https://github.com/krishnamx07) and [Chetan Patil](https://github.com/chetan-patil17). This repository contains the deployed version and preserves the project's commit history.

[![Java](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.4-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Python](https://img.shields.io/badge/Python-FastAPI-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-Keras%203-FF6F00?logo=tensorflow&logoColor=white)](https://www.tensorflow.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
![License](https://img.shields.io/badge/license-unlicensed-lightgrey)

## Gemini AI Assistant

Select **Ask BananaCare** on any signed-in page, or tap the chat bubble on mobile. Choose **English**, **Hindi** or **Marathi** for the reply. You can switch languages between questions.

After a scan, select **Explain this result**, review the draft and send it. BananaCare shows the exact confidence score and explains how strongly the model favored that class. A score of 95.39% does **not** mean that 95.39% of the leaf is damaged.

Gemini uses the guidance for the predicted class to explain possible causes, signs to check and practical prevention steps. For a healthy result, it explains what the scanner can miss and what to monitor. You can ask follow-up questions in the same conversation.

<p align="center">
  <a href="docs/screenshots/chat-desktop.jpg"><img src="docs/screenshots/chat-desktop.jpg" width="73%" alt="Desktop chat explaining a 52% Sigatoka confidence score in English"></a>
  <a href="docs/screenshots/chat-mobile.jpg"><img src="docs/screenshots/chat-mobile.jpg" width="22%" alt="Mobile chat answering a watering question in Marathi"></a>
</p>

**What gets shared?** The leaf classifier analyzes the photo. Gemini receives your message, reply language and up to four recent exchanges. **Explain this result** drafts a message with the predicted label and confidence. You decide whether to send it. The app does not attach your photo or farm records to chat.

### Gemini explanations for all four classes

These conversations come from four scans on the [live demo](https://bananacare-ai.vercel.app/login). Each percentage belongs to one photo. The examples do not measure overall model accuracy. Select a screenshot to read it at full size.

| Cordana Leaf Spot · 99.54% | Healthy Banana Leaf · 99.88% |
| --- | --- |
| [![Gemini explains Cordana, oval spots and yellow halos](docs/screenshots/gemini-cordana.png)](docs/screenshots/gemini-cordana.png) | [![Gemini explains the limits of a healthy prediction and what to monitor](docs/screenshots/gemini-healthy.png)](docs/screenshots/gemini-healthy.png) |
| **Pestalotiopsis Leaf Spot · 88.56%** | **Sigatoka Leaf Spot · 95.39%** |
| [![Gemini explains Pestalotiopsis, grey spots and dry patches](docs/screenshots/gemini-pestalotiopsis.png)](docs/screenshots/gemini-pestalotiopsis.png) | [![Gemini explains Sigatoka, narrow streaks and dark spots](docs/screenshots/gemini-sigatoka.png)](docs/screenshots/gemini-sigatoka.png) |

**If Gemini is unavailable**, BananaCare retries temporary errors, timeouts and incomplete replies once. If the retry fails for an unchanged scan question, the assistant identifies the fallback and points you to the scan report. The English fallback also includes care suggestions from the report.

## Screenshots

These screenshots show the deployed app with shared demo data. Select any image to view it at full size.

| Sign in or try the demo | Upload a leaf photo |
| --- | --- |
| [![Login screen with the Try Demo button](docs/screenshots/login.jpg)](docs/screenshots/login.jpg) | [![Leaf scanner with a plantation selector and photo drop zone](docs/screenshots/scanner.jpg)](docs/screenshots/scanner.jpg) |
| **Filter diagnosis history** | **Review a saved prediction** |
| [![History with healthy and diseased counts and filters for each condition](docs/screenshots/history.jpg)](docs/screenshots/history.jpg) | [![Saved Sigatoka prediction showing the leaf photo, confidence, severity and symptoms](docs/screenshots/report.jpg)](docs/screenshots/report.jpg) |

The report shows a **52.75%** confidence score for Sigatoka. This measures the model’s confidence in that prediction. Severity describes the disease category. Neither value measures how much of the leaf is damaged.

### Mobile workspace

<p align="center">
  <a href="docs/screenshots/farms-mobile.jpg"><img src="docs/screenshots/farms-mobile.jpg" width="38%" alt="Mobile farm card with area and soil details, edit controls and bottom navigation"></a>
  &nbsp;&nbsp;
  <a href="docs/screenshots/plantations-mobile.jpg"><img src="docs/screenshots/plantations-mobile.jpg" width="38%" alt="Mobile plantation screen with Cavendish variety, plant count, growth stage and scan action"></a>
</p>

## Table of Contents

- [Try the demo](#try-the-demo)
- [Gemini AI Assistant](#gemini-ai-assistant)
  - [Explanations for all four classes](#gemini-explanations-for-all-four-classes)
- [Screenshots](#screenshots)
- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Request Lifecycle](#request-lifecycle)
- [Repository Structure](#repository-structure)
- [Data Model](#data-model)
- [The AI Model](#the-ai-model)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Configuration Reference](#configuration-reference)
- [Usage Walkthrough](#usage-walkthrough)
- [Implementation Notes](#implementation-notes)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

BananaCare runs as three processes locally. On Vercel, the React frontend and the backend container share one public domain.

| Component | Details |
|---|---|
| **Services** | 3 (React SPA, Spring Boot API, FastAPI ML service) |
| **Disease classes** | 4 (`cordana`, `healthy`, `pestalotiopsis`, `sigatoka`) |
| **Model** | MobileNetV2 transfer learning, 224×224 RGB input |
| **Dataset** | 937 images (70 / 15 / 15 train / validation / test split) |
| **REST endpoints** | Public registration and login, JWT-protected farm and diagnosis operations |
| **Datastore** | PostgreSQL for account data, farms, plantations, diagnoses and leaf images |

A farmer registers, adds one or more **Farms** (location, soil, irrigation profile), adds one or more **Plantations** under each farm (banana variety, planting date, spacing, growth stage), and can then diagnose any plantation by uploading a leaf photo. Every diagnosis is persisted, enriched with a severity rating, symptom list, and care recommendations, and rolled up into a per-plantation health summary.

## Key Features

| Screen | What you can do |
| --- | --- |
| **Login and registration** | Sign in with one click using **Try Demo**, or create a farmer account. Show or hide your password, check the eight-character minimum and get feedback for duplicate emails or incorrect credentials. |
| **Dashboard** | Check farm, plantation and scan totals, review the latest diagnosis and open common tasks. The sync indicator shows when data is loading or a refresh has failed. |
| **Farms** | Add, edit or delete a farm. Record area, location, soil type, pH, irrigation, water source and optional coordinates. |
| **Plantations** | Track variety, planting date, expected harvest, plant count, spacing, growth stage and status. Start a scan directly from the plantation card. |
| **Leaf diagnosis** | Drag and drop a JPEG or PNG, or choose a photo on your device. Preview or remove it before submitting. The scanner shows upload and analysis progress. The file limit is 10 MB. |
| **Scan results** | Review model confidence, color-coded severity, common symptoms and care suggestions. Below 70% confidence, the screen recommends a clearer photo and expert confirmation. |
| **Gemini assistant** | Ask about a prediction, watering or leaf symptoms. Switch reply languages, ask follow-up questions or clear the conversation. |
| **History** | Switch plantations, compare healthy and diseased counts, filter by predicted condition and reopen a saved photo and report. |
| **Navigation and accessibility** | Use desktop tabs or the mobile bottom bar, keyboard controls and visible focus indicators. Screen transitions, dialogs and scan animations respect reduced-motion settings. Signing out redirects protected pages to login, including when using Back. |

The model always selects from four supported classes. Use a clear photo of a banana leaf and confirm uncertain predictions with a local agricultural expert before acting on them.

## Tech Stack

<table>
<tr><td valign="top">

**Frontend**
- React 19.2
- Vite 8 (dev server / bundler)
- React Router DOM 7
- Axios (HTTP client + JWT interceptor)
- lucide-react (icons)
- oxlint (linting)

</td><td valign="top">

**Core API**
- Java 21
- Spring Boot 3.5.4
- Spring Security + JJWT 0.12.6
- Spring Data JPA / Hibernate
- PostgreSQL (`org.postgresql:postgresql`)
- Lombok · Maven
- Google Gemini API for chat via Spring RestClient

</td><td valign="top">

**AI Microservice**
- Python 3
- FastAPI + Uvicorn
- TensorFlow / Keras 3
- MobileNetV2 (ImageNet transfer learning)
- Pillow · NumPy · scikit-learn

</td></tr>
</table>

## System Architecture

Each service owns a distinct responsibility and communicates over plain REST — the frontend never talks to the AI service directly, and the AI service knows nothing about users, farms, or persistence.

```mermaid
flowchart LR
    subgraph Client["Client"]
        FE["React 19 + Vite<br/>localhost:5173"]
    end

    subgraph API["Core API"]
        BE["Spring Boot 3.5<br/>localhost:8080/api"]
        DB[("PostgreSQL<br/>bananacare_db")]
    end

    subgraph AI["AI Microservice"]
        AIS["FastAPI + TensorFlow<br/>localhost:8000"]
        MODEL["MobileNetV2<br/>banana_disease_model.keras"]
    end

    FE -- "REST + JWT Bearer" --> BE
    BE -- "JPA / Hibernate, including leaf images" --> DB
    BE -- "multipart image, POST /predict" --> AIS
    AIS -- "loaded once at startup" --> MODEL
    AIS -- "JSON: class, confidence, probabilities" --> BE
```

### Vercel deployment

[`vercel.json`](vercel.json) routes `/api/*` and `/uploads/*` to the backend and serves the React app for other paths. The [container build](bananacare-backend/Dockerfile.vercel) packages the trained model with Spring Boot and FastAPI. The [startup script](bananacare-backend/vercel-start.sh) runs inference on the container’s loopback interface. Spring Boot serves stored photos at `/uploads/stored/{id}`.

## Request Lifecycle

The diagnosis flow is the heart of the system — here's exactly what happens between a farmer tapping "Diagnose" and seeing a result:

```mermaid
sequenceDiagram
    actor Farmer
    participant UI as React UI
    participant API as Spring Boot API
    participant AI as FastAPI AI Service
    participant DB as PostgreSQL

    Farmer->>UI: Select a plantation and upload a leaf photo
    UI->>API: POST /api/diagnoses/plantation/{id} with image and JWT
    API->>API: Verify the plantation belongs to the logged-in farmer
    API->>AI: POST /predict with the multipart image
    AI->>AI: Resize to 224x224, convert to RGB, run MobileNetV2
    AI-->>API: Return predicted class, confidence and probabilities
    API->>DB: Save image bytes and content type in stored_leaf_images
    API->>DB: Insert a new diagnoses row
    API->>API: Attach severity, symptoms and recommendations
    API-->>UI: Return the full DiagnosisResponse
    UI-->>Farmer: Show disease name, confidence and care guidance
```

Two authorization checks matter here: the Spring Boot layer confirms the requesting user actually owns the plantation (via `Plantation → Farm → User`) *before* the image is ever forwarded to the AI service, and the AI service itself is completely stateless — it never touches the database or knows which farmer sent the request.

## Repository Structure

```
BananaCare/
├── docs/screenshots/                    # Live desktop and mobile views
├── vercel.json                         # Frontend and backend routing
├── bananacare-frontend/                 # React 19 + Vite SPA
│   └── src/
│       ├── api/axios.js                 # Shared Axios instance + JWT request/response interceptors
│       ├── services/                    # authService, farmService, plantationService, diagnosisService, aiService
│       ├── pages/                       # Login, Register, Dashboard, Farms, Plantations, Diagnose, DiagnosisHistory
│       ├── components/                  # Workspace navigation and login visuals
│       ├── field.css                    # Shared workspace theme and motion
│       ├── App.jsx                      # Route table
│       └── main.jsx                     # React entry point
│
├── bananacare-backend/                  # Spring Boot core API
│   ├── src/main/java/com/bananacare/
│   │   ├── config/                      # SecurityConfig (JWT + CORS), WebConfig (static /uploads serving)
│   │   ├── controller/                  # Auth, Farm, Plantation, Diagnosis, DiseaseDetection, AiPrediction, Test
│   │   ├── dto/                         # Request/response payloads
│   │   ├── entity/                      # User, Farm, Plantation, Diagnosis, DiseaseDetection, StoredLeafImage + enums
│   │   ├── repository/                  # Spring Data JPA repositories
│   │   ├── security/                    # JwtService, JwtAuthenticationFilter, CustomUserDetailsService
│   │   └── service/                     # Business logic (ownership checks, orchestration, recommendations)
│   ├── src/main/resources/application.properties
│   ├── Dockerfile.vercel
│   ├── vercel-start.sh
│   ├── pom.xml
│   │
│   └── ai-service/                      # FastAPI ML microservice — nested here, but an independent Python process
│       ├── app.py                       # Inference API: GET /, GET /health, POST /predict
│       ├── requirements.txt
│       ├── model/
│       │   ├── banana_disease_model.keras
│       │   ├── class_names.json
│       │   └── train_model.py           # Model training script
│       ├── utils/
│       │   └── prepare_dataset.py       # Splits dataset/raw → dataset/processed (train/validation/test)
│       └── dataset/
│           ├── raw/{cordana,healthy,pestalotiopsis,sigatoka}/
│           └── processed/{train,validation,test}/{cordana,healthy,pestalotiopsis,sigatoka}/
│
└── README.md
```

> **Note on layout:** `ai-service/` lives physically inside `bananacare-backend/`, but it is **not** a Spring Boot module and has no build-time dependency on it — it's a standalone Python/FastAPI process that just happens to be nested in the folder tree. See [Getting Started](#getting-started) for how to run it on its own.

## Data Model

```mermaid
erDiagram
    USER ||--o{ FARM : owns
    FARM ||--o{ PLANTATION : contains
    PLANTATION ||--o{ DIAGNOSIS : "diagnosed via"
    PLANTATION ||--o{ DISEASE_DETECTION : "uploaded via (legacy)"

    USER {
        Long id PK
        String name
        String email UK
        String password "BCrypt hash"
        String phone
        String preferredLanguage
        Role role "FARMER or ADMIN"
    }

    FARM {
        Long id PK
        Long user_id FK
        String farmName
        String state
        String district
        String village
        Double area
        String areaUnit "default ACRE"
        String soilType
        Double soilPh
        String waterSource
        String irrigationType
        Double latitude
        Double longitude
    }

    PLANTATION {
        Long id PK
        Long farm_id FK
        String plantationName
        String bananaVariety
        LocalDate plantationDate
        Integer numberOfPlants
        Double rowSpacing
        Double plantSpacing
        GrowthStage growthStage
        LocalDate expectedHarvestDate
        PlantationStatus status
    }

    DIAGNOSIS {
        Long id PK
        Long plantation_id FK
        String imageName
        String imagePath
        String predictedDisease
        Double confidence
        Double confidencePercentage
        LocalDateTime diagnosedAt
    }

    DISEASE_DETECTION {
        Long id PK
        Long plantation_id FK
        String imageUrl
        String detectedDisease
        Double confidenceScore
        DetectionStatus detectionStatus
        String recommendation
        LocalDateTime detectedAt
    }
```

**Domain enumerations:**

| Enum | Values |
|---|---|
| `Role` | `FARMER`, `ADMIN` |
| `GrowthStage` | `PLANTED` → `VEGETATIVE` → `FLOWERING` → `FRUIT_DEVELOPMENT` → `HARVEST_READY` → `HARVESTED` |
| `PlantationStatus` | `ACTIVE`, `COMPLETED`, `FAILED`, `CANCELLED` |
| `DetectionStatus` | `PENDING`, `PROCESSING`, `HEALTHY`, `DISEASE_DETECTED`, `FAILED` |

All tables use Hibernate's identity-generation strategy and are created automatically on startup (`spring.jpa.hibernate.ddl-auto=update`) — there is no separate migration step for local development.

## The AI Model

### Dataset

Images are organized one class-per-folder under `ai-service/dataset/raw/`, then deterministically split 70 / 15 / 15 into `train`, `validation`, and `test` by `utils/prepare_dataset.py` (fixed seed `42`, so the split is reproducible run to run):

| Class | Severity | Raw images | Train | Validation | Test |
|---|---|---:|---:|---:|---:|
| `cordana` | Moderate | 162 | 113 | 24 | 25 |
| `healthy` | — | 129 | 90 | 19 | 20 |
| `pestalotiopsis` | Moderate | 173 | 121 | 25 | 27 |
| `sigatoka` | High | 473 | 331 | 70 | 72 |
| **Total** | | **937** | **655** | **138** | **144** |

The classes are meaningfully imbalanced — `sigatoka` alone accounts for roughly half the dataset — which is why training computes **inverse-frequency class weights** rather than relying on naive random sampling.

### Preprocessing & Augmentation

- Every image is resized to **224 × 224** and forced to RGB before it ever reaches the model.
- Training-time augmentation is implemented as Keras preprocessing layers (active only during training, not inference): `RandomFlip("horizontal")` → `RandomRotation(0.1)` → `RandomZoom(0.1)` → `RandomContrast(0.1)`.
- Pixel scaling uses `tf.keras.applications.mobilenet_v2.preprocess_input`, which rescales pixels into MobileNetV2's expected `[-1, 1]` range. Inspecting the exported `.keras` graph directly confirms this preprocessing is **baked into the saved model itself** (as `TrueDivide` → `Subtract` layers) — which is why `app.py` can hand the model raw 0–255 pixel values without re-implementing any normalization logic.

### Architecture

The model is a classic transfer-learning setup: a frozen ImageNet-pretrained backbone as a fixed feature extractor, with a small trainable classification head on top.

```mermaid
flowchart TD
    A["Input image<br/>224 x 224 x 3"] --> B["Data augmentation<br/>Flip · Rotate ±10% · Zoom 10% · Contrast 10%"]
    B --> C["MobileNetV2 preprocess_input<br/>scales pixels to [-1, 1]"]
    C --> D["MobileNetV2 backbone<br/>ImageNet weights, frozen"]
    D --> E["GlobalAveragePooling2D"]
    E --> F["Dropout, rate 0.3"]
    F --> G["Dense(4, softmax)"]
    G --> H["cordana · healthy · pestalotiopsis · sigatoka"]
```

This was verified directly against the shipped `banana_disease_model.keras` artifact (a Keras v3 archive containing `config.json` + `model.weights.h5`), not just inferred from the training script:

| Stage | Layer | Configuration |
|---|---|---|
| 1 | `InputLayer` | shape `(224, 224, 3)` |
| 2 | `data_augmentation` (`Sequential`) | `RandomFlip`, `RandomRotation(0.1)`, `RandomZoom(0.1)`, `RandomContrast(0.1)` — training-only |
| 3 | `preprocess_input` (`TrueDivide` → `Subtract`) | folds MobileNetV2's `[-1, 1]` rescaling into the graph |
| 4 | `MobileNetV2` (nested `Functional` submodel) | ImageNet weights, `include_top=False`, `trainable=False` |
| 5 | `GlobalAveragePooling2D` | collapses backbone feature maps to a single vector |
| 6 | `Dropout` | `rate = 0.3` |
| 7 | `Dense` | `units=4`, `activation="softmax"`, Glorot-uniform init |

### Training Configuration

| Hyperparameter | Value |
|---|---|
| Base architecture | MobileNetV2, frozen, ImageNet-pretrained |
| Input size | 224 × 224 × 3 |
| Batch size | 16 |
| Max epochs | 20 (early stopping usually halts sooner) |
| Optimizer | Adam, `learning_rate = 0.001` |
| Loss | `sparse_categorical_crossentropy` |
| Class balancing | Manually computed inverse-frequency class weights |
| Metric | Accuracy |
| Random seed | 42 |

**Callbacks:**
- `ModelCheckpoint` — saves only the checkpoint with the best `val_accuracy`
- `EarlyStopping` — monitors `val_loss`, patience `5`, restores best weights
- `ReduceLROnPlateau` — monitors `val_loss`, factor `0.2`, patience `2`, `min_lr = 1e-6`

> The script evaluates the restored best checkpoint against the untouched 144-image test set and prints the final loss/accuracy to the console — this run-time result isn't currently persisted to a metrics file in the repo (see [Roadmap](#roadmap)), so re-run training locally if you want a current number rather than trusting a stale figure in documentation.

### Retraining the Model

```bash
cd bananacare-backend/ai-service
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# 1. Re-split dataset/raw into dataset/processed/{train,validation,test}
python utils/prepare_dataset.py

# 2. Train — writes the best checkpoint to model/banana_disease_model.keras
python model/train_model.py
```

Add new labeled images under `dataset/raw/<class_name>/` (or a new class folder entirely) before running `prepare_dataset.py` to fold them into the next training run.

## API Reference

**Core API base URL:** `http://localhost:8080/api` · **Auth:** `Authorization: Bearer <jwt>` unless marked *Public*
**AI microservice base URL:** `http://localhost:8000` (internal — the frontend never calls this directly)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/auth/register` | Public | Create a farmer account (409 if the email is registered) |
| `POST` | `/auth/login` | Public | Authenticate and receive a JWT (401 for invalid credentials) |
| `POST` | `/chat` | Bearer | Send `language` and alternating `messages` ending with a user question. Returns `reply`. |
| `GET` | `/test/protected` | Bearer | Sanity-check that a token is valid |
| `GET` | `/farms` | Bearer | List the logged-in user's farms |
| `POST` | `/farms` | Bearer | Create a farm |
| `GET` | `/farms/{farmId}` | Bearer | Get one farm (must be the owner) |
| `PUT` | `/farms/{farmId}` | Bearer | Update a farm |
| `DELETE` | `/farms/{farmId}` | Bearer | Delete a farm |
| `POST` | `/plantations` | Bearer | Create a plantation under a farm |
| `GET` | `/plantations/farm/{farmId}` | Bearer | List plantations for a farm |
| `GET` | `/plantations/{plantationId}` | Bearer | Get one plantation |
| `PUT` | `/plantations/{plantationId}` | Bearer | Update a plantation |
| `POST` | `/diagnoses/plantation/{plantationId}` | Bearer | Upload a leaf image, run AI diagnosis, persist and return the result |
| `GET` | `/diagnoses/plantation/{plantationId}` | Bearer | Diagnosis history for a plantation, newest first |
| `GET` | `/diagnoses/plantation/{plantationId}/summary` | Bearer | Aggregated health stats for a plantation |
| `POST` | `/disease-detections/upload` | Bearer | *(legacy)* Store a leaf image against a plantation with `PENDING` status |
| `POST` | `/ai/predict` | Bearer | Direct pass-through to the AI service — classification only, not persisted |

### Example — Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Asha Patil",
  "email": "asha@example.com",
  "password": "SecurePass123",
  "phone": "9876543210",
  "preferredLanguage": "ENGLISH"
}
```

### Example — Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "asha@example.com",
  "password": "SecurePass123"
}
```

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "tokenType": "Bearer",
  "userId": 1,
  "name": "Asha Patil",
  "email": "asha@example.com",
  "role": "FARMER"
}
```

### Example — Diagnose a Leaf

```bash
curl -X POST http://localhost:8080/api/diagnoses/plantation/1 \
  -H "Authorization: Bearer <token>" \
  -F "image=@leaf.jpg"
```

```json
{
  "id": 12,
  "plantationId": 1,
  "imageUrl": "/uploads/stored/6c2e19f0-...",
  "predictedDisease": "sigatoka",
  "confidence": 0.9421,
  "confidencePercentage": 94.21,
  "diagnosedAt": "2026-08-04T10:15:30",
  "diseaseInfo": {
    "diseaseName": "sigatoka",
    "displayName": "Sigatoka Leaf Spot",
    "severity": "HIGH",
    "description": "Sigatoka is an important fungal leaf-spot disease of banana...",
    "symptoms": ["Small streaks or spots on banana leaves", "..."],
    "recommendations": ["Regularly inspect the plantation for affected leaves", "..."]
  }
}
```

The `/summary` endpoint additionally computes a `plantationHealthStatus` bucket from the diseased-image percentage across all of a plantation's diagnoses:

| Diseased % | Status |
|---|---|
| No diagnoses yet | `NO_DATA` |
| 0% | `HEALTHY` |
| ≤ 30% | `GOOD` |
| ≤ 60% | `MONITOR` |
| \> 60% | `ATTENTION_REQUIRED` |

## Getting Started

### Prerequisites

- **Java 21** (JDK)
- **Maven 3.9+** (no wrapper is committed — install Maven or run via your IDE)
- **Node.js 22.12+** and npm
- **Python 3.12**
- **PostgreSQL**, running locally or reachable over the network
- **Git**

### 1. Clone the repository

```bash
git clone https://github.com/krishnamx07/BananaCare.git
cd BananaCare
```

### 2. Create the database

```sql
CREATE DATABASE bananacare_db;
```

The schema (tables, columns, constraints) is created automatically on first backend startup — no manual migration scripts to run.

### 3. Start the AI microservice — port `8000`

```bash
cd bananacare-backend/ai-service
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

Verify it's up: `curl http://localhost:8000/health`

### 4. Start the Spring Boot API — port `8080`

From the repository root in a new terminal, set the database connection and signing key. The commands below use Bash and prompt for the database password without recording it in shell history.

```bash
cd bananacare-backend
export SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/bananacare_db
export SPRING_DATASOURCE_USERNAME=postgres
read -rs -p "PostgreSQL password: " SPRING_DATASOURCE_PASSWORD
export SPRING_DATASOURCE_PASSWORD
export JWT_SECRET="$(openssl rand -base64 48)"
mvn spring-boot:run
```

### 5. Start the React frontend — port `5173`

```bash
cd bananacare-frontend
npm install
npm run dev
```

Open [the local app](http://localhost:5173) and register a farmer account. **Try Demo** uses an account on the hosted database and requires that account to exist in the connected database.

## Configuration Reference

| Setting | Purpose |
| --- | --- |
| `SPRING_DATASOURCE_URL` | Local PostgreSQL JDBC URL. The default database is `postgres`. Use `bananacare_db` for the setup above. |
| `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD` | Local database credentials |
| `PGHOST`, `PGDATABASE`, `PGUSER`, `PGPASSWORD` | PostgreSQL settings read by the Vercel Spring profile |
| `JWT_SECRET` | Server-side signing key. Keep the production value private and stable across deployments. |
| `AI_SERVICE_URL` | Inference service, default `http://localhost:8000` |
| `VITE_API_BASE_URL` | React build setting, default `http://localhost:8080/api`. Use `/api` for the same-origin deployment. |
| `ALLOWED_ORIGINS` | Local CORS allowlist, default `http://localhost:5173,http://127.0.0.1:5173` |

## Usage Walkthrough

1. Register and sign in. The API issues a JWT that the browser stores in `localStorage`.
2. Open **Farms** → **Add Farm**, then **View Plantations** → **Add Plantation**.
3. Select **Diagnose Leaf** on a plantation, choose a clear photo and check the preview.
4. Click **Diagnose Leaf** to submit. Review the prediction, confidence, severity and suggested next steps.
5. Open **History** to filter saved scans or **Dashboard** to see totals across plantations. Use **Log out** when finished.

## Implementation Notes

A few things worth knowing if you're extending this codebase:

- **Two parallel detection pipelines exist.** `Diagnosis` (`/api/diagnoses/**`) is wired end-to-end to the AI service and the recommendation engine — it's what the Diagnose page actually uses. `DiseaseDetection` (`/api/disease-detections/upload`) currently only stores the uploaded image and creates a `PENDING` record without calling the model. Worth consolidating, or finishing the wiring on the latter.
- **Two near-identical Axios instances** live in the frontend (`src/api/axios.js` and `src/services/api.js`), both pointing at the same base URL with similar interceptor logic — safe to merge into one shared client.
- **`ddl-auto=update`** is convenient for local development but isn't recommended for production schema management; consider Flyway or Liquibase migrations as the schema stabilizes.
- **No automated test coverage yet** beyond the default Spring Boot context-load test (`BananaCareApplicationTests`).
- **No `LICENSE` file** is currently included — see [License](#license).

## Roadmap

- [ ] Persist model evaluation metrics (accuracy, confusion matrix) per training run
- [ ] Remove development fallback secrets and validate required environment settings at startup
- [ ] Add Docker Compose for local startup of all three processes and PostgreSQL
- [ ] Add automated tests — JUnit for the backend, pytest for the AI service, component tests for the frontend
- [ ] CI pipeline (build, lint, test) via GitHub Actions
- [ ] Expand the disease taxonomy beyond the current four classes, with more region-diverse training images
- [ ] Track model experiments/versions (e.g., MLflow) instead of a single overwritten checkpoint file
- [ ] Localize the UI — the `preferredLanguage` field already exists on `User` but isn't used for i18n yet
- [ ] Add a `LICENSE`

## Contributing

1. Fork the repository and create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes, following the existing package/folder conventions in each service
3. Commit with a clear message and push to your fork
4. Open a pull request describing what changed and why

Since the project doesn't yet have CI, please manually verify the backend builds (`mvn clean verify`), the frontend builds (`npm run build`), and the AI service still loads and serves `/predict` correctly before opening a PR.

## License

This repository does not currently include a `LICENSE` file. Until one is added, please treat the code as all-rights-reserved by the author and reach out before reusing it elsewhere. If you'd like others to freely use, modify, or distribute this project, consider adding the [MIT License](https://choosealicense.com/licenses/mit/) or another OSI-approved license.

### Gemini assistant setup (optional)

Set `GEMINI_API_KEY` in the Spring Boot process environment or Vercel backend environment and restart or redeploy. Never put it in a Vite variable or commit it. Override `GEMINI_MODEL` if needed (default `gemini-3.1-flash-lite`). Without a key, chat returns HTTP 503 and scanning remains independent.

The chat panel retains up to 20 exchanges in memory until you clear it, reload or sign out. Each backend instance allows 10 requests per account and 60 total per minute. Demo users share an account limit.
