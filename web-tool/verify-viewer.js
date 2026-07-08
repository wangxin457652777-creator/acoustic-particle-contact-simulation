const fs = require("fs");
const path = require("path");
const vm = require("vm");

const htmlPath = path.join(__dirname, "viewer.html");
const html = fs.readFileSync(htmlPath, "utf8");

const required = [
  "id=\"previewDensityA\"",
  "id=\"previewDensityB\"",
  "id=\"densitySweepMode\"",
  "id=\"fixedDensityA\"",
  "id=\"fixedDensityB\"",
  "id=\"sweepMin\"",
  "id=\"sweepMax\"",
  "id=\"sweepStep\"",
  "id=\"magneticAzimuth\"",
  "id=\"magneticElevation\"",
  "id=\"contactChart\"",
  "id=\"updateModel\"",
  "id=\"runSweep\"",
  "function readConfigFromUI",
  "function computeNodes",
  "function chamberVolumeMl",
  "function samplePopulation",
  "function applyAcousticLayering",
  "function magneticDirection",
  "function computeContactMetrics",
  "function runDensitySweep",
  "function drawContactChart",
  "function drawScene",
  "N_A = round(density_A * 1e7 * chamber_volume_ml)",
  "center-distance approximation",
  "中英文",
  "空间 / Chamber",
  "接触率曲线 / Contact-rate curve",
  "密度 (x10^7 particles/mL) / Density",
  "A positive by B",
  "id=\"exportPrismCsv\"",
  "id=\"exportResultsJson\"",
  "id=\"exportChartPng\"",
  "id=\"exportScenePng\"",
  "id=\"exportSceneVideo\"",
  "id=\"exportParaviewVtp\"",
  "id=\"exportPreview\"",
  "function buildPrismCsv",
  "function buildResultsJson",
  "function buildParaviewVtp",
  "async function exportSceneVideo",
  "function downloadTextFile",
  "function downloadCanvasPng",
  "function updateExportPreview",
  "<VTKFile type=\"PolyData\"",
  "Prism",
  "CSV",
  "id=\"lengthUnit\"",
  "LENGTH_UNIT_TO_UM",
  "function lengthInputUm",
  "function convertLengthInputs",
  "function computeDirectionalContactMetrics",
  "id=\"contactMetric\"",
  "id=\"contactGeometryModel\"",
  "id=\"distanceMetricModel\"",
  "id=\"distanceSummaryModel\"",
  "id=\"distanceSummaryNote\"",
  "id=\"distanceResultsPanel\"",
  "id=\"distanceTable\"",
  "Nearest-neighbor mean / 最近邻均值",
  "All-pair mean / 所有两两均值",
  "value=\"nearest\" selected",
  "推荐使用最近邻均值",
  "所有两两均值会被远距离粒子对",
  "Fig. 2e: cells with neighbors",
  "Center distance / 原始中心距",
  "Shape-aware body / 形状感知",
  "function buildSpatialGrid",
  "function computeFig2eNeighborMetrics",
  "function computeAllContactMetrics",
  "function particleBoundingRadius",
  "function pointToParticleSurfaceDistanceSquared",
  "function pointToSegmentDistanceSquared",
  "function particlePairSurfaceGapDistance",
  "function computeDistanceMetrics",
  "function computeNearestDistanceMetrics",
  "shape-aware surface distance",
  "function exclusionSizeFor",
  "exclusionSize",
  "async function runDensitySweep",
  "await nextFrame",
  "Sweep progress",
  "cells_with_neighbors_percent",
  "Random_cells_with_neighbors_percent",
  "Acoustic_cells_with_neighbors_percent",
  "total_density",
  "Base contact rate",
  "A is contact-positive",
  "A_positive_by_B_percent",
  "N_A_positive_by_B / N_A_total",
  "id=\"contactConceptDiagram\""
  ,
  "id=\"themeHero\"",
  "id=\"redSeaplane\"",
  "id=\"aviatorMascot\"",
  "adriatic-poster",
  "id=\"selectedRandom\"",
  "id=\"selectedAcoustic\"",
  "id=\"selectedDelta\"",
  "for (let y = 0; y <= 100; y += 10)",
  "Random_AA_mean_center_distance_um",
  "Acoustic_AA_mean_center_distance_um",
  "Random_AB_mean_center_distance_um",
  "Acoustic_AB_mean_center_distance_um",
  "Random_BB_mean_center_distance_um",
  "Acoustic_BB_mean_center_distance_um",
  "Random_AA_mean_surface_gap_um",
  "Acoustic_AA_mean_surface_gap_um",
  "Random_AB_mean_surface_gap_um",
  "Acoustic_AB_mean_surface_gap_um",
  "Random_BB_mean_surface_gap_um",
  "Acoustic_BB_mean_surface_gap_um",
  "Random_AA_nearest_center_distance_um",
  "Acoustic_AA_nearest_center_distance_um",
  "Random_AB_nearest_center_distance_um",
  "Acoustic_AB_nearest_center_distance_um",
  "Random_BB_nearest_center_distance_um",
  "Acoustic_BB_nearest_center_distance_um",
  "Random_AA_nearest_surface_gap_um",
  "Acoustic_AA_nearest_surface_gap_um",
  "Random_AB_nearest_surface_gap_um",
  "Acoustic_AB_nearest_surface_gap_um",
  "Random_BB_nearest_surface_gap_um",
  "Acoustic_BB_nearest_surface_gap_um",
  "id=\"openComparisonDrawer\"",
  "History compare / 历史对比",
  "id=\"comparisonDrawer\"",
  "id=\"comparisonDrawerBackdrop\"",
  "id=\"closeComparisonDrawer\"",
  "id=\"comparisonCards\"",
  "id=\"historyExportType\"",
  "Export type / 导出类型",
  "id=\"exportSelectedHistory\"",
  "Export selected / 导出选中",
  "id=\"saveCurrentRun\"",
  "Save current run / 保存当前测试",
  "id=\"clearSavedComparisons\"",
  "Clear saved / 清空保存",
  "value=\"history_prism_csv\"",
  "value=\"history_summary_csv\"",
  "value=\"history_full_json\"",
  "value=\"history_pdf_report\"",
  "value=\"history_chart_png\"",
  "value=\"history_3d_png\"",
  "value=\"history_vtp\"",
  "value=\"history_3d_video\"",
  "state.currentRunRecord",
  "state.savedComparisons",
  "state.comparisonSelection",
  "state.comparisonDrawerOpen",
  "state.historyExportType",
  "state.cardSelectedIndexById",
  "history-card-grid",
  "grid-template-rows: 100vh",
  "COMPARISON_STORAGE_KEY",
  "localStorage",
  "function buildCurrentRunRecord",
  "function saveCurrentRun",
  "function openComparisonDrawer",
  "function closeComparisonDrawer",
  "function renderComparisonDrawer",
  "function renderComparisonCards",
  "function drawComparisonCardChart",
  "function handleComparisonCardChartClick",
  "function loadSavedComparisons",
  "function persistSavedComparisons",
  "function selectedHistoryRecords",
  "function exportSelectedHistoryRecords",
  "function buildHistoryPrismCsv",
  "function buildHistorySummaryCsv",
  "function buildHistoryChartPng",
  "function buildHistoryVtp",
  "function exportHistoryScenePng",
  "function exportHistorySceneVideo",
  "function pointsForHistoryRecord",
  "function drawHistorySceneToCanvas",
  "function buildComparisonReportHtml",
  "function printComparisonPdfReport",
  "window.print()",
  "id=\"publicationFigurePanel\"",
  "Publication figures / 论文图输出",
  "id=\"publicationFigureSet\"",
  "All results / 全部结果",
  "id=\"publicationExportFormat\"",
  "SVG + PNG + TIFF",
  "3D model snapshot",
  "model_3d_snapshot.svg",
  "id=\"publicationErrorBar\"",
  "id=\"exportPublicationPackage\"",
  "Export publication package / 导出论文图包",
  "contact_metrics_long.csv",
  "distance_metrics_long.csv",
  "selected_density_summary.csv",
  "prism_contact_curves.csv",
  "prism_distance_curves.csv",
  "origin_all_results.csv",
  "value=\"history_publication_package\"",
  "function publicationContactMetricDefs",
  "function publicationDistanceMetricDefs",
  "function buildPublicationContactLongCsv",
  "function buildPublicationDistanceLongCsv",
  "function buildSelectedDensitySummaryCsv",
  "function buildOriginAllResultsCsv",
  "function buildModelSnapshotSvg",
  "function buildPublicationSvgFigure",
  "function buildPublicationPackage",
  "function exportPublicationPackage",
  "function exportHistoryPublicationPackage",
  "function downloadSvgAsPng",
  "function downloadSvgAsTiff",
  "function encodeImageDataAsTiff",
  "id=\"exportDestinationPanel\"",
  "Choose export folder / 选择导出文件夹",
  "id=\"exportDestinationStatus\"",
  "state.exportDirectoryHandle",
  "state.exportDestinationLabel",
  "async function chooseExportDirectory",
  "async function saveBlobFile",
  "async function saveTextFile",
  "async function saveCanvasImage",
  "showDirectoryPicker",
  "File System Access API",
  "id=\"figureEditorPanel\"",
  "Figure preview & editor / 图表预览与编辑",
  "id=\"figureEditorToggle\"",
  "id=\"figurePreviewList\"",
  "id=\"figurePreviewStage\"",
  "id=\"figureStylePreset\"",
  "Journal clean",
  "GraphPad-like",
  "Nature minimal",
  "High contrast",
  "Dark 3D",
  "id=\"figureFontSize\"",
  "id=\"figureLineWidth\"",
  "id=\"figurePointSize\"",
  "id=\"figurePreviewZoom\"",
  "id=\"figureYMinOverride\"",
  "id=\"figureYMaxOverride\"",
  "id=\"figureRandomColor\"",
  "id=\"figureAcousticColor\"",
  "id=\"figureTitleOverride\"",
  "id=\"figureXAxisOverride\"",
  "id=\"figureYAxisOverride\"",
  "id=\"figureLegendPosition\"",
  "id=\"figureShowPValue\"",
  "id=\"figureShowStars\"",
  "id=\"figureShowGrid\"",
  "id=\"snapshotStyle\"",
  "3D snapshot style / 3D快照风格",
  "Paper white",
  "Dark inspection",
  "Transparent",
  "id=\"snapshotViewMode\"",
  "Use current view",
  "Top view",
  "Side view",
  "state.figureEditorOpen",
  "state.figureStylePreset",
  "state.figureStyleConfig",
  "state.figurePreviewSpec",
  "state.snapshotStyle",
  "state.snapshotViewMode",
  "function renderFigureEditor",
  "function updateFigurePreview",
  "function readFigureStyleConfigFromUI",
  "function buildStyledPublicationSvgFigure",
  "function buildPublicationModelSnapshot",
  "function drawPublicationModelSnapshotCanvas",
  "scale bar",
  "magnetic field",
  "A positive by B (%)",
  "Nearest-neighbor mean",
  "Surface gap"
];

const missing = required.filter((needle) => !html.includes(needle));

if (missing.length) {
  console.error("Missing required viewer features:");
  for (const needle of missing) console.error(`- ${needle}`);
  process.exit(1);
}

const forbidden = [
  "MAX_STATS_POINTS",
  "function scaledCountsForStats",
  "(candidate.contactSize + other.contactSize) / 2",
  "(point.contactSize + other.contactSize) / 2",
  "id=\"comparisonWorkspace\"",
  "id=\"comparisonTableBody\"",
  "class=\"comparison-table\"",
  "grid-template-rows: minmax(0, 100vh) auto"
];
const presentForbidden = forbidden.filter((needle) => html.includes(needle));
if (presentForbidden.length) {
  console.error("Forbidden density-flattening implementation is still present:");
  for (const needle of presentForbidden) console.error(`- ${needle}`);
  process.exit(1);
}

const metricBlockMatch = html.match(/function squaredDistance[\s\S]*?function averageMetrics/);
if (!metricBlockMatch) {
  console.error("Could not find contact metric implementation block.");
  process.exit(1);
}

const metricCode = metricBlockMatch[0].replace(/\n\s*function averageMetrics$/, "");
const context = {};
vm.runInNewContext(`${metricCode}
  const noCross = computeDirectionalContactMetrics([
    { type: "A", x: 0, y: 0, z: 0, contactSize: 10 },
    { type: "A", x: 12, y: 0, z: 0, contactSize: 10 },
    { type: "B", x: 1000, y: 0, z: 0, contactSize: 10 }
  ], 1.5);
  if (noCross.A_by_B !== 0) throw new Error("A-A neighbors must not make A positive by B.");

  const oneCross = computeDirectionalContactMetrics([
    { type: "A", x: 0, y: 0, z: 0, contactSize: 10 },
    { type: "A", x: 100, y: 0, z: 0, contactSize: 10 },
    { type: "B", x: 10, y: 0, z: 0, contactSize: 2 }
  ], 1.5);
  if (Math.abs(oneCross.A_by_B - 50) > 1e-9) throw new Error("Expected exactly one of two A particles to be positive by B.");

  const twoCells = computeFig2eNeighborMetrics([
    { type: "A", x: 0, y: 0, z: 0, contactSize: 10 },
    { type: "B", x: 14, y: 0, z: 0, contactSize: 10 }
  ], 1.5);
  if (Math.abs(twoCells.cells_with_neighbors_percent - 100) > 1e-9) throw new Error("Two neighboring cells should both be neighbor-positive.");

  const threeCells = computeFig2eNeighborMetrics([
    { type: "A", x: 0, y: 0, z: 0, contactSize: 10 },
    { type: "A", x: 14, y: 0, z: 0, contactSize: 10 },
    { type: "B", x: 100, y: 0, z: 0, contactSize: 10 }
  ], 1.5);
  if (Math.abs(threeCells.cells_with_neighbors_percent - 66.6666666667) > 1e-6) throw new Error("Two of three cells should be neighbor-positive in Fig. 2e mode.");

  if (Math.abs(computeDirectionalContactMetrics([
    { type: "A", x: 0, y: 0, z: 0, contactSize: 10 },
    { type: "A", x: 14, y: 0, z: 0, contactSize: 10 },
    { type: "B", x: 100, y: 0, z: 0, contactSize: 10 }
  ], 1.5).A_by_B) > 1e-9) throw new Error("A-A neighbors must count in Fig. 2e mode but not in A-by-B mode.");

  const sphereB = computeDirectionalContactMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 20, y: 0, z: 0, contactSize: 2, diameter: 2 }
  ], 1.5);
  if (sphereB.A_by_B !== 0) throw new Error("Small B sphere at x=20 should not contact A with radius 15.");

  const centerModeKeepsOriginalMatlabDefinition = computeDirectionalContactMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 20, y: 0, z: 0, contactSize: 20, diameter: 20 }
  ], 1.5, "center");
  if (centerModeKeepsOriginalMatlabDefinition.A_by_B !== 0) throw new Error("Center-distance mode must use the original MATLAB center-to-center threshold.");

  const surfaceModeIncludesBBody = computeDirectionalContactMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 20, y: 0, z: 0, contactSize: 20, diameter: 20 }
  ], 1.5, "surface");
  if (Math.abs(surfaceModeIncludesBBody.A_by_B - 100) > 1e-9) throw new Error("Shape-aware mode should let larger B bodies affect A-by-B contact.");

  const cylinderAlongX = computeDirectionalContactMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "cylinder", x: 20, y: 0, z: 0, contactSize: 50, diameter: 2, height: 50, orientation: { x: 1, y: 0, z: 0 } }
  ], 1.5, "surface");
  if (Math.abs(cylinderAlongX.A_by_B - 100) > 1e-9) throw new Error("Long B cylinder along X should contact A through its body.");

  const cylinderAlongY = computeDirectionalContactMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "cylinder", x: 20, y: 0, z: 0, contactSize: 50, diameter: 2, height: 50, orientation: { x: 0, y: 1, z: 0 } }
  ], 1.5, "surface");
  if (cylinderAlongY.A_by_B !== 0) throw new Error("B cylinder orientation should affect A-by-B contact.");

  const twoSpheres = [
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "A", shape: "sphere", x: 20, y: 0, z: 0, contactSize: 10, diameter: 10 }
  ];
  const centerDistance = computeDistanceMetrics(twoSpheres, "center");
  if (Math.abs(centerDistance.AA_mean_distance_um - 20) > 1e-9) throw new Error("Center distance between two sphere centers should be 20 um.");
  const surfaceGap = computeDistanceMetrics(twoSpheres, "surface");
  if (Math.abs(surfaceGap.AA_mean_distance_um - 10) > 1e-9) throw new Error("Surface gap between radius-5 spheres at center distance 20 should be 10 um.");

  const overlappingSpheres = [
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "A", shape: "sphere", x: 8, y: 0, z: 0, contactSize: 10, diameter: 10 }
  ];
  if (computeDistanceMetrics(overlappingSpheres, "surface").AA_mean_distance_um !== 0) throw new Error("Overlapping sphere surface gap should clamp to 0 um.");

  const noAAPair = computeDistanceMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 10, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 20, y: 0, z: 0, contactSize: 10, diameter: 10 }
  ], "center");
  if (noAAPair.AA_mean_distance_um !== null) throw new Error("AA distance should be null when only one A particle exists.");
  if (Math.abs(noAAPair.AB_mean_distance_um - 15) > 1e-9) throw new Error("A-B mean center distance should average 10 and 20 to 15 um.");

  const nearestAA = computeNearestDistanceMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "A", shape: "sphere", x: 10, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "A", shape: "sphere", x: 100, y: 0, z: 0, contactSize: 10, diameter: 10 }
  ], "center");
  const expectedNearestAA = (10 + 10 + 90) / 3;
  if (Math.abs(nearestAA.AA_nearest_distance_um - expectedNearestAA) > 1e-9) throw new Error("A-A nearest-neighbor mean should average per-A nearest distances.");

  const nearestAB = computeNearestDistanceMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 10, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 20, y: 0, z: 0, contactSize: 10, diameter: 10 }
  ], "center");
  if (Math.abs(nearestAB.AB_nearest_distance_um - 10) > 1e-9) throw new Error("A-B nearest-neighbor mean should use each A particle's nearest B.");

  const nearestSingleA = computeNearestDistanceMetrics([
    { type: "A", shape: "sphere", x: 0, y: 0, z: 0, contactSize: 10, diameter: 10 },
    { type: "B", shape: "sphere", x: 10, y: 0, z: 0, contactSize: 10, diameter: 10 }
  ], "center");
  if (nearestSingleA.AA_nearest_distance_um !== null) throw new Error("A-A nearest-neighbor mean should be null when only one A exists.");
`, context);

console.log("viewer.html contains required density, magnetic, shape, contact curve, and simulation hooks.");
