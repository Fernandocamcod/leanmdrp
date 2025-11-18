class CameraManager {
    constructor() {
        this.video = document.getElementById('video');
        this.canvas = document.getElementById('canvas');
        this.startButton = document.getElementById('start-camera');
        this.takePhotoButton = document.getElementById('take-photo');
        this.stopButton = document.getElementById('stop-camera');
        
        this.stream = null;
        this.isCameraActive = false;
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        this.startButton.addEventListener('click', () => this.startCamera());
        this.takePhotoButton.addEventListener('click', () => this.takePhoto());
        this.stopButton.addEventListener('click', () => this.stopCamera());
    }
    
    async startCamera() {
        try {
            this.setLoadingState(true);
            
            // Detener cámara anterior si existe
            if (this.stream) {
                this.stopCamera();
            }
            
            // Solicitar acceso a la cámara
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'environment',
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                },
                audio: false
            });
            
            // Conectar el stream al elemento video
            this.video.srcObject = this.stream;
            
            this.video.onloadedmetadata = () => {
                this.video.play();
                this.isCameraActive = true;
                this.updateButtons();
                this.setLoadingState(false);
                this.showMessage('Cámara activada. Encuadra la parte afectada de la planta.');
            };
            
        } catch (error) {
            console.error('Error al acceder a la cámara:', error);
            this.setLoadingState(false);
            this.showMessage('Error: No se pudo acceder a la cámara. Asegúrate de permitir el acceso.');
        }
    }
    
    takePhoto() {
        if (!this.isCameraActive) return;
        
        const context = this.canvas.getContext('2d');
        
        // Configurar el canvas con las dimensiones del video
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;
        
        // Dibujar el frame actual del video en el canvas
        context.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
        
        // Convertir a URL de datos
        const photoData = this.canvas.toDataURL('image/jpeg');
        
        // Mostrar modal de confirmación
        if (typeof app !== 'undefined') {
            app.showModal(photoData);
        }
        
        this.showMessage('Foto capturada correctamente');
    }
    
    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
            this.video.srcObject = null;
            this.isCameraActive = false;
            this.updateButtons();
            this.showMessage('Cámara detenida');
        }
    }
    
    updateButtons() {
        this.startButton.disabled = this.isCameraActive;
        this.takePhotoButton.disabled = !this.isCameraActive;
        this.stopButton.disabled = !this.isCameraActive;
    }
    
    setLoadingState(loading) {
        if (loading) {
            document.body.classList.add('loading');
        } else {
            document.body.classList.remove('loading');
        }
    }
    
    showMessage(message) {
        // Eliminar mensaje anterior si existe
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageElement = document.createElement('div');
        messageElement.className = 'success-message';
        messageElement.innerHTML = `<i class="fas fa-info-circle"></i> ${message}`;
        
        document.querySelector('.camera-section').insertBefore(
            messageElement, 
            document.querySelector('.camera-controls')
        );
        
        // Auto-eliminar después de 3 segundos
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 3000);
    }
}