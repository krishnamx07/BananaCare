import { useEffect, useRef, useState } from "react";
import {
    useNavigate,
    useSearchParams,
} from "react-router-dom";

import {
    ArrowLeft,
    Activity,
    ImagePlus,
    Leaf,
    ScanLine,
    Upload,
    X,
    AlertTriangle,
    History,
} from "lucide-react";

import { getMyFarms } from "../services/farmService";

import {
    getPlantationsByFarm,
} from "../services/plantationService";

import {
    diagnoseBananaLeaf,
} from "../services/aiService";

import "./Diagnose.css";

function Diagnose() {
    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    const fileInputRef = useRef(null);

    const plantationIdFromUrl =
        searchParams.get("plantationId");

    const [plantations, setPlantations] =
        useState([]);

    const [selectedPlantationId, setSelectedPlantationId] =
        useState(
            plantationIdFromUrl || ""
        );

    const [selectedFile, setSelectedFile] =
        useState(null);

    const [previewUrl, setPreviewUrl] =
        useState("");

    const [result, setResult] =
        useState(null);

    const [loadingPlantations, setLoadingPlantations] =
        useState(true);

    const [diagnosing, setDiagnosing] =
        useState(false);

    const [error, setError] =
        useState("");

    // =====================================================
    // LOAD PLANTATIONS
    // =====================================================

    useEffect(() => {
        const loadPlantations = async () => {
            try {
                setLoadingPlantations(true);
                setError("");

                // Get user's farms
                const farmData =
                    await getMyFarms();

                const safeFarms =
                    Array.isArray(farmData)
                        ? farmData
                        : [];

                if (safeFarms.length === 0) {
                    setPlantations([]);
                    return;
                }

                // Get plantations for every farm
                const requests =
                    safeFarms.map((farm) =>
                        getPlantationsByFarm(
                            farm.id
                        )
                    );

                const results =
                    await Promise.all(requests);

                const allPlantations =
                    results
                        .filter(Array.isArray)
                        .flat();

                setPlantations(
                    allPlantations
                );

                // If plantationId came from:
                // /diagnose?plantationId=1
                if (
                    plantationIdFromUrl &&
                    allPlantations.some(
                        (plantation) =>
                            String(
                                plantation.id
                            ) ===
                            String(
                                plantationIdFromUrl
                            )
                    )
                ) {
                    setSelectedPlantationId(
                        String(
                            plantationIdFromUrl
                        )
                    );
                } else if (
                    allPlantations.length > 0
                ) {
                    setSelectedPlantationId(
                        String(
                            allPlantations[0].id
                        )
                    );
                }

            } catch (err) {
                console.error(
                    "Plantation loading error:",
                    err
                );

                setError(
                    err.response?.data?.message ||
                    "Unable to load plantations."
                );
            } finally {
                setLoadingPlantations(
                    false
                );
            }
        };

        loadPlantations();
    }, [plantationIdFromUrl]);

    // =====================================================
    // CLEAN PREVIEW
    // =====================================================

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(
                    previewUrl
                );
            }
        };
    }, [previewUrl]);

    // =====================================================
    // FILE SELECTION
    // =====================================================

    const [dragging, setDragging] = useState(false);
    const report = useRef(null);
    useEffect(() => {
        if (result && window.matchMedia("(max-width: 900px)").matches) {
            report.current?.scrollIntoView({ block: "start" });
        }
    }, [result]);
    const selectImage = (file) => {

        if (!file) {
            return;
        }

        setError("");
        setResult(null);

        const allowedTypes = [
            "image/jpeg",
            "image/jpg",
            "image/png",
        ];

        if (
            !allowedTypes.includes(
                file.type
            )
        ) {
            setError(
                "Please select a JPG, JPEG or PNG image."
            );

            if (fileInputRef.current) fileInputRef.current.value = "";

            return;
        }

        // 10 MB frontend limit
        const maxSize =
            10 * 1024 * 1024;

        if (
            file.size > maxSize
        ) {
            setError(
                "Image size must be less than 10 MB."
            );

            if (fileInputRef.current) fileInputRef.current.value = "";

            return;
        }

        if (previewUrl) {
            URL.revokeObjectURL(
                previewUrl
            );
        }

        setSelectedFile(file);

        setPreviewUrl(
            URL.createObjectURL(
                file
            )
        );
    };

    // =====================================================
    // REMOVE IMAGE
    // =====================================================

    const removeImage = () => {
        if (previewUrl) {
            URL.revokeObjectURL(
                previewUrl
            );
        }

        setSelectedFile(null);
        setPreviewUrl("");
        setResult(null);

        if (
            fileInputRef.current
        ) {
            fileInputRef.current.value =
                "";
        }
    };

    // =====================================================
    // DIAGNOSE
    // =====================================================

    const handleDiagnose =
        async () => {
            setError("");
            setResult(null);

            if (
                !selectedPlantationId
            ) {
                setError(
                    "Please select a plantation."
                );

                return;
            }

            if (!selectedFile) {
                setError(
                    "Please select a banana leaf image."
                );

                return;
            }

            try {
                setDiagnosing(true);

                const diagnosisResult =
                    await diagnoseBananaLeaf(
                        selectedPlantationId,
                        selectedFile
                    );

                setResult(
                    diagnosisResult
                );

            } catch (err) {
                const status = err.response?.status;
                const messages = {
                    400: "Choose a readable JPEG or PNG photo and try again.",
                    401: "Your session expired. Please sign in again.",
                    403: "You cannot scan this plantation. Sign in again or select another plantation.",
                    413: "The upload is too large. Try a smaller photo.",
                    429: "Too many scans. Wait a minute and try again.",
                    503: "The leaf scanner is temporarily unavailable. Please try again shortly.",
                    504: "The scan timed out. Check History before trying again.",
                };
                if (status) {
                    setError(messages[status] || "The server could not complete this scan. Please try again shortly.");
                } else {
                    setError(navigator.onLine === false
                        ? "You appear to be offline. Reconnect and try again."
                        : "We could not reach the scanner. Please try again shortly.");
                }
            } finally {
                setDiagnosing(false);
            }
        };

    // =====================================================
    // DISPLAY HELPERS
    // =====================================================

    const diseaseDisplayName =
        result?.diseaseInfo
            ?.displayName ||
        result?.predictedDisease ||
        "Unknown";

    const severity =
        result?.diseaseInfo
            ?.severity ||
        "N/A";

    const symptoms =
        result?.diseaseInfo
            ?.symptoms ||
        [];

    const recommendations =
        result?.diseaseInfo
            ?.recommendations ||
        [];

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="diagnose-page">

            {/* HEADER */}

            <header className="diagnose-header">

                <div className="diagnose-header-left">

                    <button
                        aria-label="Go back" className="diagnose-back-button"
                        onClick={() =>
                            navigate(
                                "/dashboard"
                            )
                        }
                    >
                        <ArrowLeft
                            size={20}
                        />
                    </button>

                    <div className="diagnose-logo">
                        <Leaf
                            size={26}
                        />
                    </div>

                    <div>
                        <h1>
                            AI Leaf Diagnosis
                        </h1>

                        <p>
                            Analyse banana leaf
                            images using BananaCare
                            AI
                        </p>
                    </div>

                </div>

                <button
                    className="history-button"
                    onClick={() =>
                        navigate(
                            "/history"
                        )
                    }
                >
                    <History
                        size={18}
                    />

                    Diagnosis History
                </button>

            </header>

            {/* ERROR */}

            {error && (
                <div className="diagnose-error" role="alert">
                    <AlertTriangle
                        size={20}
                    />

                    <span>
            {error}
          </span>
                </div>
            )}

            {/* MAIN */}

            <div className="diagnose-layout">

                {/* LEFT SIDE */}

                <section className="diagnose-card">

                    <div className="diagnose-card-title">

                        <div>
                            <ScanLine
                                size={24}
                            />
                        </div>

                        <div>
                            <h2>
                                Diagnose Leaf
                            </h2>

                            <p>
                                Select a plantation
                                and upload a banana
                                leaf image.
                            </p>
                        </div>

                    </div>

                    {/* PLANTATION */}

                    <div className="diagnose-form-group">

                        <label htmlFor="scan-plot">
                            Plantation *
                        </label>

                        <select id="scan-plot"
                            value={
                                selectedPlantationId
                            }
                            onChange={(event) => {
                                setSelectedPlantationId(
                                    event.target.value
                                );

                                setResult(null);
                            }}
                            disabled={loadingPlantations || diagnosing}
                        >

                            {loadingPlantations ? (

                                <option value="">
                                    Loading plantations...
                                </option>

                            ) : plantations.length ===
                            0 ? (

                                <option value="">
                                    No plantations available
                                </option>

                            ) : (

                                plantations.map(
                                    (plantation) => (

                                        <option
                                            key={
                                                plantation.id
                                            }
                                            value={
                                                plantation.id
                                            }
                                        >
                                            {
                                                plantation.plantationName
                                            }
                                            {" - "}
                                            {
                                                plantation.farmName
                                            }
                                        </option>

                                    )
                                )

                            )}

                        </select>
                        {!loadingPlantations && !plantations.length && (
                            <button className="setup-link" onClick={() => navigate("/farms")}>
                                Go to Farms to add a plantation
                            </button>
                        )}

                    </div>

                    {/* UPLOAD */}

                    {!previewUrl ? (

                        <div
                            className="upload-area"
                            data-dragging={dragging}
                            onDragOver={event => { event.preventDefault(); setDragging(true); }}
                            onDragLeave={() => setDragging(false)}
                            onDrop={event => {
                                event.preventDefault();
                                setDragging(false);
                                selectImage(event.dataTransfer.files[0]);
                            }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={event => {
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    fileInputRef.current?.click();
                                }
                            }}
                            onClick={() =>
                                fileInputRef
                                    .current
                                    ?.click()
                            }
                        >

                            <div className="upload-icon">
                                <ImagePlus
                                    size={40}
                                />
                            </div>

                            <h3>
                                Choose a leaf photo
                            </h3>

                            <p>
                                Drop a photo here or browse your device
                            </p>

                            <span>
                JPG, JPEG or PNG • Camera / Gallery • Max 10 MB
              </span>

                        </div>

                    ) : (

                        <div className="image-preview-container" aria-busy={diagnosing}>

                            <img
                                src={previewUrl}
                                alt="Selected banana leaf"
                                className="leaf-preview"
                            />

                            <button
                                type="button"
                                className="remove-image-button" aria-label="Remove image" disabled={diagnosing}
                                onClick={
                                    removeImage
                                }
                            >
                                <X
                                    size={18}
                                />
                            </button>

                            <div className="selected-file-name">
                                {
                                    selectedFile?.name
                                }
                            </div>

                        </div>

                    )}

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png"
                        onChange={event => selectImage(event.target.files?.[0])}
                        className="hidden-file-input"
                    />

                    {/* DIAGNOSE BUTTON */}

                    <button
                        className="run-diagnosis-button"
                        onClick={
                            handleDiagnose
                        }
                        disabled={
                            diagnosing ||
                            !selectedFile ||
                            !selectedPlantationId
                        }
                    >

                        {diagnosing ? (

                            <>
                                <span className="diagnosis-spinner"></span>
                                Analysing Leaf...
                            </>

                        ) : (

                            <>
                                <Upload
                                    size={19}
                                />
                                Diagnose Leaf
                            </>

                        )}

                    </button>

                    <p className="diagnose-help">
                        For better results, use a
                        clear image showing the
                        affected banana leaf.
                    </p>

                </section>

                {/* RIGHT SIDE */}

                <section ref={report} className="diagnose-card result-card" aria-live="polite">

                    <div className="diagnose-card-title">

                        <div>
                            <Leaf
                                size={24}
                            />
                        </div>

                        <div>
                            <h2>
                                Scan results
                            </h2>

                            <p>
                                Disease prediction and
                                plant-care guidance.
                            </p>
                        </div>

                    </div>

                    {!result ? (

                        <div className="no-result" data-scanning={diagnosing}>
                            <div className="specimen" aria-hidden="true">
                                <span /><ScanLine size={52} />
                            </div>
                            <h3>{diagnosing ? "Analysing your leaf…" : selectedFile ? "Ready to analyse" : "Waiting for a leaf photo"}</h3>
                            <p>{diagnosing ? "Checking the leaf for signs of disease." : selectedFile
                                ? "Select Diagnose Leaf to start the scan."
                                : "Your prediction, confidence score and care guidance will appear here."}</p>
                        </div>
                    ) : (
                        <div className="diagnosis-result">
                            <div className="result-success">
                                <Activity size={28} aria-hidden="true" />
                                <div>
                                    <span>AI prediction</span>
                                    <h2>{diseaseDisplayName}</h2>
                                </div>
                            </div>
                            <button type="button" className="result-history-button" onClick={() => window.dispatchEvent(new CustomEvent("banana:explain", {
                                detail: `Explain my banana leaf scan: ${diseaseDisplayName} (${result.confidencePercentage}% confidence). What should I check next?`,
                            }))}>Explain this result</button>
                            <div className="result-stat-grid">
                                <div>
                                    <span>Model confidence</span>
                                    <strong>{result.confidencePercentage}%</strong>
                                    <div className="meter" aria-hidden="true">
                                        <i style={{width: Math.min(100, Math.max(0, result.confidencePercentage)) + "%"}} />
                                    </div>
                                </div>
                                <div data-severity={severity}>
                                    <span>Severity</span>
                                    <strong>{severity}</strong>
                                </div>
                            </div>
                            {Number(result.confidencePercentage) < 70 && (
                                <p className="scan-caution">The prediction is uncertain. Try a clearer photo and confirm the result with a local agricultural expert.</p>
                            )}

                            {/* DESCRIPTION */}

                            {result.diseaseInfo
                                ?.description && (

                                <div className="result-section">

                                    <h3>
                                        About this result
                                    </h3>

                                    <p>
                                        {
                                            result
                                                .diseaseInfo
                                                .description
                                        }
                                    </p>

                                </div>

                            )}

                            {/* SYMPTOMS */}

                            {symptoms.length >
                                0 && (

                                    <div className="result-section">

                                        <h3>
                                            Symptoms
                                        </h3>

                                        <ul>
                                            {symptoms.map(
                                                (
                                                    symptom,
                                                    index
                                                ) => (

                                                    <li
                                                        key={
                                                            index
                                                        }
                                                    >
                                                        {
                                                            symptom
                                                        }
                                                    </li>

                                                )
                                            )}
                                        </ul>

                                    </div>

                                )}

                            {/* RECOMMENDATIONS */}

                            {recommendations.length >
                                0 && (

                                    <div className="result-section recommendation-section">

                                        <h3>
                                            Recommendations
                                        </h3>

                                        <ul>
                                            {recommendations.map(
                                                (
                                                    recommendation,
                                                    index
                                                ) => (

                                                    <li
                                                        key={
                                                            index
                                                        }
                                                    >
                                                        {
                                                            recommendation
                                                        }
                                                    </li>

                                                )
                                            )}
                                        </ul>

                                    </div>

                                )}

                            <button
                                className="result-history-button"
                                onClick={() =>
                                    navigate(
                                        "/history"
                                    )
                                }
                            >
                                <History
                                    size={18}
                                />
                                View Diagnosis History
                            </button>

                        </div>

                    )}

                </section>

            </div>

        </div>
    );
}

export default Diagnose;
