class PlantDiagnosisApp {
    constructor() {
        this.currentSection = 'diagnosis';
        this.currentProblemType = 'leaves';
        this.currentPlantType = 'general';
        this.api = new PlantDiagnosisAPI(); // Usa la API simulada
        
        this.init();
    }
    
    init() {
        this.initNavigation();
        this.initEventListeners();
        this.loadDiseaseGuide();
        this.loadTreatmentGuide();
        this.loadDiagnosisHistory();
    }
    
    initNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const sections = document.querySelectorAll('.section');
        
        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetSection = button.dataset.section;
                
                // Actualizar botones de navegación
                navButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Mostrar sección correspondiente
                sections.forEach(section => section.classList.remove('active'));
                document.getElementById(targetSection).classList.add('active');
                
                this.currentSection = targetSection;
                
                // Cargar historial si es la sección de soluciones
                if (targetSection === 'solutions') {
                    this.loadDiagnosisHistory();
                }
            });
        });
    }
    
    initEventListeners() {
        // Selector de tipo de planta
        document.getElementById('plant-type').addEventListener('change', (e) => {
            this.currentPlantType = e.target.value;
        });
        
        // Botones de tipo de problema
        const problemButtons = document.querySelectorAll('.problem-btn');
        problemButtons.forEach(button => {
            button.addEventListener('click', () => {
                problemButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                this.currentProblemType = button.dataset.problem;
            });
        });
        
        // Modal
        const modal = document.getElementById('photo-modal');
        const closeModal = document.querySelector('.close-modal');
        const retakeButton = document.getElementById('retake-photo');
        
        closeModal.addEventListener('click', () => this.closeModal());
        retakeButton.addEventListener('click', () => this.closeModal());
        
        // Confirmar diagnóstico
        document.getElementById('confirm-diagnosis').addEventListener('click', () => {
            this.analyzePhoto();
            this.closeModal();
        });
        
        // Subir foto
        document.getElementById('upload-photo').addEventListener('click', () => {
            this.uploadPhoto();
        });
    }
    
    showModal(photoData) {
        const modal = document.getElementById('photo-modal');
        const modalPhoto = document.getElementById('modal-photo');
        
        modalPhoto.src = photoData;
        modal.classList.add('active');
    }
    
    closeModal() {
        const modal = document.getElementById('photo-modal');
        modal.classList.remove('active');
    }
    
    uploadPhoto() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    this.showModal(event.target.result);
                };
                reader.readAsDataURL(file);
            }
        };
        
        input.click();
    }
    
    async analyzePhoto() {
        const modalPhoto = document.getElementById('modal-photo');
        const resultsContainer = document.getElementById('diagnosis-results');
        
        try {
            // Mostrar estado de carga
            resultsContainer.innerHTML = `
                <div class="placeholder-message">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Analizando la imagen con inteligencia artificial...</p>
                    <p class="loading-text">Esto puede tomar unos segundos</p>
                </div>
            `;

            // Llamar a la API simulada
            const analysisResult = await this.api.analyzePlantImage(
                modalPhoto.src,
                this.currentPlantType,
                this.currentProblemType
            );

            // Mostrar resultados de la API simulada
            this.displayAPIDiagnosis(analysisResult, resultsContainer);

            // Guardar en historial
            await this.api.saveDiagnosis({
                plant_type: this.currentPlantType,
                problem_area: this.currentProblemType,
                diagnosis: analysisResult,
                image: modalPhoto.src,
                timestamp: new Date().toISOString()
            });

            // Actualizar historial
            this.loadDiagnosisHistory();

            this.showMessage('Diagnóstico completado correctamente', 'success');

        } catch (error) {
            console.error('Error en el análisis:', error);
            this.displayError(resultsContainer, error);
            this.showMessage('Error en el análisis. Intenta nuevamente.', 'error');
        }
    }

    displayAPIDiagnosis(analysisResult, container) {
        const { diagnosis, diseases, solutions } = analysisResult;
        
        let html = '';
        
        if (diagnosis.diagnosis === "healthy") {
            html = `
                <div class="problem-card info">
                    <div class="problem-header">
                        <div class="problem-title">
                            <i class="fas fa-check-circle"></i>
                            Planta Saludable
                        </div>
                        <div class="confidence">${Math.round(diagnosis.confidence * 100)}% de certeza</div>
                    </div>
                    <div class="problem-description">
                        ${diagnosis.message}
                    </div>
                    <div class="solution-steps">
                        <h4><i class="fas fa-lightbulb"></i> Recomendaciones:</h4>
                        <ul>
                            ${diagnosis.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
        } else if (diseases && diseases.length > 0) {
            diseases.forEach(disease => {
                const severity = disease.severity || 'warning';
                const severityIcon = {
                    critical: 'fas fa-exclamation-triangle',
                    warning: 'fas fa-exclamation-circle',
                    info: 'fas fa-info-circle'
                }[severity];
                
                html += `
                    <div class="problem-card ${severity}">
                        <div class="problem-header">
                            <div class="problem-title">
                                <i class="${severityIcon}"></i>
                                ${disease.name}
                            </div>
                            <div class="confidence">${Math.round(diagnosis.confidence * 100)}% de certeza</div>
                        </div>
                        <div class="problem-description">
                            ${disease.description}
                        </div>
                        <div class="disease-details">
                            <div class="detail-item">
                                <strong><i class="fas fa-bug"></i> Causas:</strong>
                                <span>${disease.causes.join(', ')}</span>
                            </div>
                            <div class="detail-item">
                                <strong><i class="fas fa-search"></i> Síntomas:</strong>
                                <span>${disease.symptoms.join(', ')}</span>
                            </div>
                        </div>
                        <div class="solution-steps">
                            <h4><i class="fas fa-lightbulb"></i> Tratamiento Recomendado:</h4>
                            <ol>
                                ${disease.treatment_steps.map(step => `<li>${step}</li>`).join('')}
                            </ol>
                        </div>
                        <div class="prevention-tips">
                            <h4><i class="fas fa-shield-alt"></i> Prevención:</h4>
                            <ul>
                                ${disease.prevention.map(tip => `<li>${tip}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `;
            });
        } else {
            html = `
                <div class="problem-card info">
                    <div class="problem-header">
                        <div class="problem-title">
                            <i class="fas fa-info-circle"></i>
                            Análisis Inconcluso
                        </div>
                    </div>
                    <div class="problem-description">
                        No se pudo determinar un diagnóstico claro. Intenta con una foto más nítida o desde otro ángulo.
                    </div>
                    <div class="solution-steps">
                        <h4><i class="fas fa-camera"></i> Consejos para mejores fotos:</h4>
                        <ul>
                            <li>Asegúrate de que la imagen esté bien enfocada</li>
                            <li>Toma la foto con buena luz natural</li>
                            <li>Encuadra solo la parte afectada de la planta</li>
                            <li>Evita sombras muy marcadas</li>
                        </ul>
                    </div>
                </div>
            `;
        }
        
        container.innerHTML = html;
    }

    displayError(container, error) {
        container.innerHTML = `
            <div class="problem-card critical">
                <div class="problem-header">
                    <div class="problem-title">
                        <i class="fas fa-exclamation-triangle"></i>
                        Error en el Análisis
                    </div>
                </div>
                <div class="problem-description">
                    Ocurrió un error al procesar la imagen. Por favor, intenta nuevamente.
                </div>
                <div class="solution-steps">
                    <h4><i class="fas fa-wrench"></i> Solución:</h4>
                    <ul>
                        <li>Verifica tu conexión a internet</li>
                        <li>Asegúrate de que la imagen sea clara</li>
                        <li>Intenta con otra foto</li>
                        <li>Si el problema persiste, contacta con soporte</li>
                    </ul>
                </div>
            </div>
        `;
    }
    
    async loadDiseaseGuide() {
        const guideContainer = document.getElementById('disease-guide');
        
        try {
            const response = await this.api.getAllDiseases();
            const diseases = response.diseases;
            
            let html = '';
            diseases.forEach(disease => {
                const severityIcon = {
                    critical: 'fas fa-exclamation-triangle',
                    warning: 'fas fa-exclamation-circle',
                    info: 'fas fa-info-circle'
                }[disease.severity];
                
                html += `
                    <div class="disease-card">
                        <h3><i class="${severityIcon}"></i> ${disease.name}</h3>
                        <div class="disease-meta">
                            <span class="disease-type">${this.getProblemAreaName(disease.type)}</span>
                            <span class="disease-severity ${disease.severity}">${this.getSeverityText(disease.severity)}</span>
                        </div>
                        <div class="disease-description">
                            ${disease.description}
                        </div>
                        <div class="disease-symptoms">
                            <h4><i class="fas fa-search"></i> Síntomas:</h4>
                            <ul>
                                ${disease.symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="disease-causes">
                            <h4><i class="fas fa-exclamation-triangle"></i> Causas:</h4>
                            <ul>
                                ${disease.causes.map(cause => `<li>${cause}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="disease-prevention">
                            <h4><i class="fas fa-shield-alt"></i> Prevención:</h4>
                            <ul>
                                ${disease.prevention.map(step => `<li>${step}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="disease-treatment">
                            <h4><i class="fas fa-stethoscope"></i> Tratamiento:</h4>
                            <ol>
                                ${disease.treatment_steps.map(step => `<li>${step}</li>`).join('')}
                            </ol>
                        </div>
                    </div>
                `;
            });
            
            guideContainer.innerHTML = html;
        } catch (error) {
            console.error('Error cargando guía de enfermedades:', error);
            guideContainer.innerHTML = `
                <div class="placeholder-message">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>Error al cargar la guía de enfermedades</p>
                    <button class="btn btn-primary" onclick="app.loadDiseaseGuide()">Reintentar</button>
                </div>
            `;
        }
    }
    
    async loadTreatmentGuide() {
        const treatmentContainer = document.getElementById('treatment-guide');
        
        try {
            const response = await this.api.getSolutions('general');
            const treatments = response.solutions;
            
            let html = '<h3><i class="fas fa-flask"></i> Tratamientos Específicos</h3><div class="tips-grid">';
            
            treatments.forEach(treatment => {
                const effectiveness = {
                    'high': 'Alta efectividad',
                    'medium': 'Efectividad media',
                    'low': 'Efectividad baja'
                }[treatment.effectiveness];
                
                const cost = {
                    'low': '💰 Bajo costo',
                    'medium': '💰💰 Costo medio',
                    'high': '💰💰💰 Alto costo'
                }[treatment.cost];
                
                html += `
                    <div class="tip-card">
                        <i class="fas fa-mortar-pestle"></i>
                        <h4>${treatment.name}</h4>
                        <p>${treatment.description}</p>
                        <div class="treatment-meta">
                            <span class="effectiveness">${effectiveness}</span>
                            <span class="cost">${cost}</span>
                        </div>
                        <div class="treatment-ingredients">
                            <strong>Ingredientes:</strong>
                            <p>${treatment.ingredients.join(', ')}</p>
                        </div>
                        <div class="treatment-steps">
                            <strong>Pasos de aplicación:</strong>
                            <ol>
                                ${treatment.steps.map(step => `<li>${step}</li>`).join('')}
                            </ol>
                        </div>
                    </div>
                `;
            });
            
            html += '</div>';
            treatmentContainer.innerHTML = html;
        } catch (error) {
            console.error('Error cargando tratamientos:', error);
            treatmentContainer.innerHTML = `
                <div class="placeholder-message">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>Error al cargar los tratamientos</p>
                    <button class="btn btn-primary" onclick="app.loadTreatmentGuide()">Reintentar</button>
                </div>
            `;
        }
    }
    
    async loadDiagnosisHistory() {
        const historyContainer = document.querySelector('.diagnosis-history');
        if (!historyContainer) {
            console.log('Contenedor de historial no encontrado');
            return;
        }
        
        try {
            const response = await this.api.getDiagnosisHistory();
            const history = response.history;
            
            if (history.length === 0) {
                historyContainer.innerHTML = `
                    <div class="placeholder-message">
                        <i class="fas fa-history"></i>
                        <p>No hay diagnósticos previos</p>
                        <p>Realiza tu primer análisis para ver el historial aquí</p>
                    </div>
                `;
                return;
            }
            
            let html = '';
            
            history.forEach(item => {
                const date = new Date(item.timestamp).toLocaleString();
                const primaryDisease = item.diagnosis.diseases && item.diagnosis.diseases[0] 
                    ? item.diagnosis.diseases[0].name 
                    : 'Planta saludable';
                
                const severity = item.diagnosis.diseases && item.diagnosis.diseases[0] 
                    ? item.diagnosis.diseases[0].severity 
                    : 'info';
                
                const severityColor = {
                    'critical': '#f44336',
                    'warning': '#ff9800',
                    'info': '#4CAF50'
                }[severity];
                
                html += `
                    <div class="history-item">
                        <div class="history-header">
                            <div class="history-date">
                                <i class="fas fa-calendar"></i> ${item.date || date}
                            </div>
                            <div class="history-confidence">
                                ${Math.round(item.diagnosis.diagnosis.confidence * 100)}% de confianza
                            </div>
                        </div>
                        <div class="history-info">
                            <div class="history-plant">
                                <i class="fas fa-seedling"></i>
                                <strong>Planta:</strong> ${this.getPlantName(item.plant_type)} | 
                                <strong>Área:</strong> ${this.getProblemAreaName(item.problem_area)}
                            </div>
                            <div class="history-diagnosis" style="color: ${severityColor}">
                                <i class="fas fa-diagnoses"></i> ${primaryDisease}
                            </div>
                        </div>
                        ${item.diagnosis.diseases && item.diagnosis.diseases[0] ? `
                        <div class="history-treatment">
                            <strong>Tratamiento recomendado:</strong>
                            <p>${item.diagnosis.diseases[0].treatment_steps.slice(0, 2).join(', ')}...</p>
                        </div>
                        ` : ''}
                    </div>
                `;
            });
            
            historyContainer.innerHTML = html;
        } catch (error) {
            console.error('Error cargando historial:', error);
            historyContainer.innerHTML = `
                <div class="placeholder-message">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>Error al cargar el historial de diagnósticos</p>
                    <button class="btn btn-primary" onclick="app.loadDiagnosisHistory()">Reintentar</button>
                </div>
            `;
        }
    }
    
    getPlantName(plantType) {
        const plantNames = {
            'general': 'Planta General',
            'tomato': 'Tomate',
            'pepper': 'Pimiento',
            'lettuce': 'Lechuga',
            'rose': 'Rosa',
            'cactus': 'Cactus',
            'herb': 'Hierbas'
        };
        return plantNames[plantType] || plantType;
    }
    
    getProblemAreaName(problemArea) {
        const areaNames = {
            'leaves': 'Hojas',
            'stem': 'Tallo',
            'fruits': 'Frutos',
            'roots': 'Raíces'
        };
        return areaNames[problemArea] || problemArea;
    }
    
    getSeverityText(severity) {
        const severityTexts = {
            'critical': 'Crítico',
            'warning': 'Advertencia',
            'info': 'Informativo'
        };
        return severityTexts[severity] || severity;
    }
    
    showMessage(message, type = 'info') {
        // Eliminar mensaje anterior si existe
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageElement = document.createElement('div');
        messageElement.className = `success-message ${type}`;
        messageElement.innerHTML = `<i class="fas fa-${this.getMessageIcon(type)}"></i> ${message}`;
        
        const currentSection = document.getElementById(this.currentSection);
        if (currentSection) {
            currentSection.insertBefore(messageElement, currentSection.firstChild);
        } else {
            document.body.insertBefore(messageElement, document.body.firstChild);
        }
        
        // Auto-eliminar después de 4 segundos
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 4000);
    }
    
    getMessageIcon(type) {
        const icons = {
            'info': 'info-circle',
            'success': 'check-circle',
            'warning': 'exclamation-triangle',
            'error': 'exclamation-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// Hacer la app globalmente accesible
let app;

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    app = new PlantDiagnosisApp();
    
    // Verificar si CameraManager está definido antes de inicializarlo
    if (typeof CameraManager !== 'undefined') {
        new CameraManager();
    } else {
        console.warn('CameraManager no está disponible. La funcionalidad de cámara podría no funcionar.');
    }
});

// Manejar errores globales
window.addEventListener('error', (event) => {
    console.error('Error global:', event.error);
    
    // Mostrar mensaje de error al usuario
    const errorMessage = document.createElement('div');
    errorMessage.className = 'success-message error';
    errorMessage.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        Ocurrió un error inesperado. Por favor, recarga la página.
    `;
    
    document.body.insertBefore(errorMessage, document.body.firstChild);
    
    setTimeout(() => {
        if (errorMessage.parentNode) {
            errorMessage.remove();
        }
    }, 5000);
});

// Agregar CSS dinámico para los nuevos estilos
const dynamicStyles = `
.success-message.error {
    background: #f44336 !important;
    color: white;
}

.success-message.warning {
    background: #ff9800 !important;
    color: white;
}

.success-message.success {
    background: #4CAF50 !important;
    color: white;
}

.success-message.info {
    background: #2196F3 !important;
    color: white;
}

.treatment-meta {
    display: flex;
    justify-content: space-between;
    margin: 10px 0;
    font-size: 0.9rem;
}

.effectiveness, .cost {
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
}

.effectiveness {
    background: #e8f5e8;
    color: #2e7d32;
}

.cost {
    background: #fff3e0;
    color: #ef6c00;
}

.treatment-ingredients {
    margin: 10px 0;
    padding: 10px;
    background: #f5f5f5;
    border-radius: 8px;
}

.treatment-ingredients strong {
    color: #666;
}

.treatment-steps {
    margin-top: 10px;
}

.treatment-steps ol {
    margin-left: 20px;
    margin-top: 5px;
}

.treatment-steps li {
    margin-bottom: 5px;
    font-size: 0.9rem;
}

.diagnosis-history-section {
    margin-top: 30px;
    padding: 20px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
}

.history-item {
    background: rgba(255, 255, 255, 0.9);
    border-radius: 10px;
    padding: 15px;
    margin-bottom: 15px;
    color: #333;
    border-left: 4px solid #4CAF50;
    transition: transform 0.2s ease;
}

.history-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    flex-wrap: wrap;
    gap: 10px;
}

.history-date {
    font-size: 0.9rem;
    color: #666;
    display: flex;
    align-items: center;
    gap: 5px;
}

.history-confidence {
    background: #e3f2fd;
    color: #1976d2;
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
}

.history-info {
    display: grid;
    gap: 8px;
    margin-bottom: 10px;
}

.history-plant {
    font-size: 0.9rem;
    color: #666;
    display: flex;
    align-items: center;
    gap: 5px;
}

.history-diagnosis {
    font-weight: 600;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    gap: 8px;
}

.history-treatment {
    padding: 10px;
    background: #f8f9fa;
    border-radius: 8px;
    border-left: 3px solid #ffc107;
}

.history-treatment strong {
    color: #666;
    font-size: 0.9rem;
}

.history-treatment p {
    margin: 5px 0 0 0;
    font-size: 0.9rem;
    color: #333;
}

.disease-meta {
    display: flex;
    gap: 10px;
    margin: 10px 0;
    flex-wrap: wrap;
}

.disease-type {
    background: #e3f2fd;
    color: #1976d2;
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
}

.disease-severity {
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
}

.disease-severity.critical {
    background: #ffebee;
    color: #c62828;
}

.disease-severity.warning {
    background: #fff3e0;
    color: #ef6c00;
}

.disease-severity.info {
    background: #e8f5e8;
    color: #2e7d32;
}

.disease-causes, .disease-treatment {
    margin: 15px 0;
}

.disease-causes h4, .disease-treatment h4 {
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.disease-causes h4 {
    color: #f44336;
}

.disease-treatment h4 {
    color: #2196F3;
}

.disease-treatment ol {
    margin-left: 20px;
}

.disease-treatment li {
    margin-bottom: 5px;
}

.disease-causes ul, .disease-symptoms ul, .disease-prevention ul {
    margin-left: 20px;
}

.disease-causes li, .disease-symptoms li, .disease-prevention li {
    margin-bottom: 5px;
}

.loading-text {
    font-size: 0.9rem;
    opacity: 0.8;
    margin-top: 10px;
}

.detail-item {
    display: flex;
    margin-bottom: 8px;
    align-items: flex-start;
}

.detail-item strong {
    min-width: 120px;
    color: var(--dark-green);
    display: flex;
    align-items: center;
    gap: 5px;
}

@media (max-width: 768px) {
    .history-header {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .detail-item {
        flex-direction: column;
        gap: 5px;
    }
    
    .detail-item strong {
        min-width: auto;
    }
    
    .treatment-meta {
        flex-direction: column;
        gap: 5px;
    }
}
`;

// Injectar los estilos dinámicos
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);