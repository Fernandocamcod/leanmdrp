// Base de datos de enfermedades de plantas - VERSIÓN CON TOXICIDAD Y RIESGOS
class PlantDatabase {
    constructor() {
        this.plants = this.initializePlants();
        this.diseases = this.initializeDiseases();
        this.diagnosisHistory = this.getStoredHistory();
    }

    // Inicializar base de datos de plantas con información de toxicidad
    initializePlants() {
        return {
            'general': {
                name: 'Planta General',
                type: 'ornamental',
                edible: false,
                toxic: true,
                toxicity_level: 'desconocido',
                health_risks: ['No se recomienda el consumo', 'Puede causar reacciones alérgicas'],
                safe_handling: ['Usar guantes al manipular', 'Lavar manos después del contacto'],
                category: 'varios',
                care_level: 'moderado'
            },
            'tomato': {
                name: 'Tomate',
                type: 'hortaliza',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Lavar bien antes de consumir'],
                notes: 'Solo el fruto maduro es comestible. Las hojas y tallos contienen solanina y son tóxicos.',
                toxic_parts: ['hojas', 'tallos', 'fruto verde'],
                safe_parts: ['fruto maduro'],
                category: 'fruto',
                care_level: 'medio',
                nutritional_value: 'Alto en vitamina C, licopeno'
            },
            'pepper': {
                name: 'Pimiento',
                type: 'hortaliza',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Lavar bien antes de consumir'],
                notes: 'Toda la planta es segura para consumo humano',
                safe_parts: ['fruto', 'hojas (en algunas variedades)'],
                category: 'fruto',
                care_level: 'medio',
                nutritional_value: 'Alto en vitamina C, vitamina A'
            },
            'lettuce': {
                name: 'Lechuga',
                type: 'hortaliza',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Desinfectar con agua y vinagre', 'Lavar hoja por hoja'],
                notes: 'Completamente segura para consumo',
                safe_parts: ['hojas', 'tallo'],
                category: 'hoja',
                care_level: 'fácil',
                nutritional_value: 'Bajo en calorías, rica en fibra'
            },
            'rose': {
                name: 'Rosa',
                type: 'ornamental',
                edible: false,
                toxic: true,
                toxicity_level: 'bajo',
                health_risks: ['Malestar gastrointestinal', 'Diarrea leve'],
                safe_handling: ['Usar guantes para podar', 'Evitar contacto con ojos'],
                notes: 'Los pétalos son usados en gastronomía pero con precaución. No consumir sin saber la variedad.',
                toxic_parts: ['tallos con espinas', 'hojas en grandes cantidades'],
                category: 'flor',
                care_level: 'medio'
            },
            'cactus': {
                name: 'Cactus',
                type: 'suculenta',
                edible: false,
                toxic: true,
                toxicity_level: 'medio-alto',
                health_risks: ['Irritación gastrointestinal', 'Vómitos', 'Diarrea', 'Dermatitis'],
                safe_handling: ['Usar guantes gruesos', 'Manejar con cuidado las espinas'],
                emergency_measures: ['Lavar zona afectada', 'Buscar atención médica si se ingiere'],
                notes: 'Algunas especies como el nopal son comestibles, pero la mayoría son tóxicas.',
                toxic_parts: ['toda la planta', 'espinas', 'savia'],
                category: 'desértica',
                care_level: 'fácil'
            },
            'herb': {
                name: 'Hierbas Aromáticas',
                type: 'aromática',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Lavar antes de usar'],
                notes: 'Seguras para consumo en cantidades culinarias normales',
                safe_parts: ['hojas', 'tallos tiernos'],
                category: 'hoja',
                care_level: 'fácil',
                nutritional_value: 'Ricas en aceites esenciales'
            },
            'strawberry': {
                name: 'Fresa',
                type: 'frutal',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Lavar bien para eliminar pesticidas'],
                notes: 'Fruto completamente seguro. Las hojas en infusiones son seguras en moderación.',
                safe_parts: ['fruto', 'hojas (en infusiones)'],
                category: 'fruto',
                care_level: 'medio',
                nutritional_value: 'Alto en vitamina C, antioxidantes'
            },
            'basil': {
                name: 'Albahaca',
                type: 'aromática',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Lavar antes de usar'],
                notes: 'Segura para consumo. Usada ampliamente en cocina mediterránea.',
                safe_parts: ['hojas', 'flores', 'tallos tiernos'],
                category: 'hoja',
                care_level: 'fácil',
                nutritional_value: 'Rica en vitaminas A, K, antioxidantes'
            },
            'mint': {
                name: 'Menta',
                type: 'aromática',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Lavar antes de usar'],
                notes: 'Muy segura para consumo. Usada en infusiones, cocina y cócteles.',
                safe_parts: ['hojas', 'tallos tiernos'],
                category: 'hoja',
                care_level: 'fácil',
                nutritional_value: 'Rica en mentol, vitaminas A, C'
            },
            'spinach': {
                name: 'Espinaca',
                type: 'hortaliza',
                edible: true,
                toxic: false,
                toxicity_level: 'no-tóxico',
                health_risks: [],
                safe_handling: ['Lavar bien para eliminar tierra', 'Cocinar para reducir oxalatos'],
                notes: 'Contiene oxalatos que pueden afectar en grandes cantidades. Cocinar reduce este riesgo.',
                safe_parts: ['hojas', 'tallos tiernos'],
                category: 'hoja',
                care_level: 'fácil',
                nutritional_value: 'Alto en hierro, calcio, vitaminas A, C'
            },
            'potato': {
                name: 'Papa',
                type: 'hortaliza',
                edible: true,
                toxic: true,
                toxicity_level: 'medio',
                health_risks: ['Dolor abdominal', 'Náuseas', 'Vómitos', 'Dolor de cabeza'],
                safe_handling: ['No consumir partes verdes', 'Pelar bien', 'Cocinar completamente'],
                emergency_measures: ['Buscar atención médica si se consumen partes verdes'],
                notes: 'Los tubérculos son seguros, pero las partes verdes contienen solanina que es tóxica.',
                toxic_parts: ['hojas', 'tallos', 'brotes', 'piel verde'],
                safe_parts: ['tubérculo sin brotes ni partes verdes'],
                category: 'tubérculo',
                care_level: 'medio'
            },
            'rhubarb': {
                name: 'Ruibarbo',
                type: 'hortaliza',
                edible: true,
                toxic: true,
                toxicity_level: 'alto',
                health_risks: ['Envenenamiento por ácido oxálico', 'Daño renal', 'Convulsiones'],
                safe_handling: ['SOLO consumir los tallos', 'Nunca consumir las hojas'],
                emergency_measures: ['LLAMAR A CENTRO DE TOXICOLOGÍA INMEDIATAMENTE'],
                notes: 'Las hojas son extremadamente tóxicas. Solo los tallos son comestibles y deben cocinarse.',
                toxic_parts: ['hojas (MUY TÓXICAS)'],
                safe_parts: ['tallos (cocinados)'],
                category: 'tallo',
                care_level: 'medio'
            },
            'nightshade': {
                name: 'Hierba Mora',
                type: 'silvestre',
                edible: false,
                toxic: true,
                toxicity_level: 'muy-alto',
                health_risks: ['Alucinaciones', 'Paro cardíaco', 'Muerte'],
                safe_handling: ['EVITAR COMPLETAMENTE', 'Usar guantes para remover'],
                emergency_measures: ['LLAMAR URGENCIAS INMEDIATAMENTE'],
                notes: 'PLANTA MUY PELIGROSA. No consumir bajo ninguna circunstancia.',
                toxic_parts: ['toda la planta', 'bayas', 'raíces'],
                category: 'tóxica',
                care_level: 'ninguno'
            }
        };
    }

    // Obtener información de toxicidad de una planta
    getToxicityInfo(plantType) {
        const plant = this.getPlantInfo(plantType);
        
        return {
            name: plant.name,
            edible: plant.edible,
            toxic: plant.toxic,
            toxicity_level: plant.toxicity_level,
            health_risks: plant.health_risks || [],
            safe_handling: plant.safe_handling || [],
            emergency_measures: plant.emergency_measures || [],
            notes: plant.notes || '',
            toxic_parts: plant.toxic_parts || [],
            safe_parts: plant.safe_parts || []
        };
    }

    // Verificar si una planta enferma es peligrosa para consumo
    checkConsumptionSafety(plantType, diseaseName) {
        const plant = this.getPlantInfo(plantType);
        const disease = this.getDiseaseByName(diseaseName);
        
        let safety = {
            safe_to_consume: false,
            warning_level: 'high',
            message: '',
            recommendations: []
        };

        // Si la planta es tóxica de por sí
        if (plant.toxic && !plant.edible) {
            safety.safe_to_consume = false;
            safety.warning_level = 'high';
            safety.message = `🚫 ${plant.name} NO ES COMESTIBLE y puede ser tóxica`;
            safety.recommendations = [
                'No consumir bajo ninguna circunstancia',
                ...plant.health_risks,
                ...plant.safe_handling
            ];
            return safety;
        }

        // Si la planta es comestible pero tiene partes tóxicas
        if (plant.edible && plant.toxic_parts && plant.toxic_parts.length > 0) {
            safety.recommendations.push(`Consumir solo: ${plant.safe_parts.join(', ')}`);
            safety.recommendations.push(`Evitar: ${plant.toxic_parts.join(', ')}`);
        }

        // Evaluar riesgo según la enfermedad
        if (disease) {
            switch(disease.type) {
                case 'fungal':
                    safety.safe_to_consume = false;
                    safety.warning_level = 'high';
                    safety.message = '⚠️ NO CONSUMIR - Infección por hongos';
                    safety.recommendations.push('Los hongos pueden producir micotoxinas peligrosas');
                    safety.recommendations.push('Destruir las partes afectadas');
                    break;
                    
                case 'bacterial':
                    safety.safe_to_consume = false;
                    safety.warning_level = 'high';
                    safety.message = '⚠️ NO CONSUMIR - Infección bacteriana';
                    safety.recommendations.push('Las bacterias patógenas pueden contaminar la planta');
                    safety.recommendations.push('Cocinar no siempre elimina el riesgo');
                    break;
                    
                case 'pest':
                    safety.safe_to_consume = true;
                    safety.warning_level = 'medium';
                    safety.message = '🍃 Puede consumirse con precauciones';
                    safety.recommendations.push('Lavar muy bien para eliminar plagas');
                    safety.recommendations.push('Inspeccionar cada parte antes de consumir');
                    safety.recommendations.push('Remover las partes muy afectadas');
                    break;
                    
                case 'nutrient':
                    safety.safe_to_consume = true;
                    safety.warning_level = 'low';
                    safety.message = '✅ Segura para consumo';
                    safety.recommendations.push('La calidad nutricional puede estar reducida');
                    safety.recommendations.push('Aplicar tratamiento para mejorar la planta');
                    break;
                    
                default:
                    safety.safe_to_consume = plant.edible;
                    safety.warning_level = plant.edible ? 'low' : 'high';
                    safety.message = plant.edible ? 
                        '✅ Segura para consumo' : 
                        '🚫 No comestible';
            }
        } else {
            safety.safe_to_consume = plant.edible;
            safety.warning_level = plant.edible ? 'low' : 'high';
            safety.message = plant.edible ? 
                '✅ Segura para consumo' : 
                '🚫 No comestible';
        }

        return safety;
    }

    // Generar advertencias de toxicidad para mostrar en resultados
    generateToxicityWarnings(plantType, diseaseName) {
        const safety = this.checkConsumptionSafety(plantType, diseaseName);
        const plant = this.getPlantInfo(plantType);
        
        let warningHTML = '';
        
        if (safety.warning_level === 'high') {
            warningHTML = `
                <div class="toxicity-warning high" style="background: #ffebee; border: 2px solid #f44336; border-radius: 8px; padding: 1rem; margin: 1rem 0;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <i class="fas fa-exclamation-triangle" style="color: #f44336; font-size: 1.2rem;"></i>
                        <h4 style="color: #f44336; margin: 0;">ADVERTENCIA DE SEGURIDAD</h4>
                    </div>
                    <p style="color: #d32f2f; margin: 0.5rem 0; font-weight: bold;">${safety.message}</p>
                    <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                        ${safety.recommendations.map(rec => `<li style="margin: 0.25rem 0;">${rec}</li>`).join('')}
                    </ul>
                    ${plant.emergency_measures && plant.emergency_measures.length > 0 ? `
                        <div style="background: #fff3e0; padding: 0.75rem; border-radius: 4px; margin-top: 0.5rem;">
                            <strong style="color: #e65100;">Medidas de Emergencia:</strong>
                            <ul style="margin: 0.25rem 0; padding-left: 1.5rem;">
                                ${plant.emergency_measures.map(measure => `<li style="margin: 0.25rem 0;">${measure}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (safety.warning_level === 'medium') {
            warningHTML = `
                <div class="toxicity-warning medium" style="background: #fff3e0; border: 2px solid #ff9800; border-radius: 8px; padding: 1rem; margin: 1rem 0;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <i class="fas fa-exclamation-circle" style="color: #ff9800; font-size: 1.2rem;"></i>
                        <h4 style="color: #ff9800; margin: 0;">PRECAUCIÓN</h4>
                    </div>
                    <p style="color: #e65100; margin: 0.5rem 0; font-weight: bold;">${safety.message}</p>
                    <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                        ${safety.recommendations.map(rec => `<li style="margin: 0.25rem 0;">${rec}</li>`).join('')}
                    </ul>
                </div>
            `;
        } else {
            warningHTML = `
                <div class="toxicity-warning low" style="background: #e8f5e9; border: 2px solid #4caf50; border-radius: 8px; padding: 1rem; margin: 1rem 0;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <i class="fas fa-check-circle" style="color: #4caf50; font-size: 1.2rem;"></i>
                        <h4 style="color: #4caf50; margin: 0;">SEGURA PARA CONSUMO</h4>
                    </div>
                    <p style="color: #2e7d32; margin: 0.5rem 0;">${safety.message}</p>
                    ${safety.recommendations.length > 0 ? `
                        <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                            ${safety.recommendations.map(rec => `<li style="margin: 0.25rem 0;">${rec}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            `;
        }

        return warningHTML;
    }

    // Métodos existentes (se mantienen igual)
    getPlantInfo(plantType) {
        return this.plants[plantType] || this.plants['general'];
    }

    getAllPlants() {
        return this.plants;
    }

    getEdiblePlants() {
        return Object.entries(this.plants)
            .filter(([key, plant]) => plant.edible)
            .reduce((obj, [key, plant]) => {
                obj[key] = plant;
                return obj;
            }, {});
    }

    getNonEdiblePlants() {
        return Object.entries(this.plants)
            .filter(([key, plant]) => !plant.edible)
            .reduce((obj, [key, plant]) => {
                obj[key] = plant;
                return obj;
            }, {});
    }

    // ... (el resto de los métodos se mantienen igual)
    initializeDiseases() {
        return [
            // ... (las enfermedades se mantienen igual que antes)
        ];
    }

    // ... (otros métodos se mantienen igual)
}

// Instancia global de la base de datos
const plantDB = new PlantDatabase();