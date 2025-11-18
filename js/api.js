// API simulada para página estática
class PlantDiagnosisAPI {
    constructor() {
        this.database = new PlantDatabase();
        this.analysisDelay = 1500; // Simular delay de análisis
    }

    // Simular llamada a API real
    async analyzePlantImage(imageData, plantType, problemType) {
        return new Promise((resolve) => {
            // Simular procesamiento de imagen
            setTimeout(() => {
                const analysisResult = this.database.analyzeImagePattern(
                    imageData, plantType, problemType
                );

                if (analysisResult.diagnosis === "healthy") {
                    resolve({
                        status: "success",
                        diagnosis: analysisResult,
                        diseases: [],
                        solutions: []
                    });
                } else {
                    const disease = this.database.getDiseaseById(analysisResult.primary_disease);
                    resolve({
                        status: "success",
                        diagnosis: analysisResult,
                        diseases: [disease],
                        solutions: [this.database.getSolutionById("fungal_treatment")]
                    });
                }
            }, this.analysisDelay);
        });
    }

    async getDiseaseInfo(diseaseId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const disease = this.database.getDiseaseById(diseaseId);
                resolve({
                    status: "success",
                    disease: disease
                });
            }, 300);
        });
    }

    async getAllDiseases() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    status: "success",
                    diseases: this.database.getAllDiseases()
                });
            }, 500);
        });
    }

    async getSolutions(problemType) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const solutions = Object.values(this.database.solutions);
                resolve({
                    status: "success",
                    solutions: solutions
                });
            }, 400);
        });
    }

    async saveDiagnosis(diagnosisData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                this.database.saveToHistory(diagnosisData);
                resolve({
                    status: "success",
                    message: "Diagnóstico guardado correctamente"
                });
            }, 200);
        });
    }

    async getDiagnosisHistory() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    status: "success",
                    history: this.database.getDiagnosisHistory()
                });
            }, 300);
        });
    }
}