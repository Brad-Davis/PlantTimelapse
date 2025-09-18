class PlantTimelapse {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.loader = null;
        this.models = [];
        this.currentModelIndex = 0;
        this.isPlaying = true;
        this.transitionDuration = 1000; // 2 seconds
        this.displayDuration = 1000; // 3 seconds
        this.startTime = Date.now();
        this.totalDuration = 0;
        this.modelsLoaded = 0;
        this.totalModelsToLoad = 0;
        
        // add more models here
        this.modelPaths = [
            {'path': 'models/1.glb', 'rotation': {x: 0, y: 20, z: 0}},
            {'path': 'models/2.glb', 'rotation': {x: 0, y: 0, z: 0}},
            {'path': 'models/3.glb', 'rotation': {x: 0, y: 145, z: 0}},
            {'path': 'models/4.glb', 'rotation': {x: -90, y: 0, z: 100}, 'time': "2025-07-18 9:00:00"},
            {'path': 'models/5.glb', 'rotation': {x: -90, y: 0, z: 280}, 'time': "2025-07-18 17:00:00"},
            {'path': 'models/6.glb', 'rotation': {x: 90, y: 0, z: 0}, scale: 1.025, 'time': "2025-07-19 9:00:00"},
            {'path': 'models/7.glb', 'rotation': {x: 90, y: 0, z: 65}, 'scale': 1.05, 'time': "2025-07-19 17:00:00"},
            {'path': 'models/8.glb', 'rotation': {x: 90, y: -5, z: 105}, 'scale': 1.07, 'time': "2025-07-20 9:00:00"},
            {'path': 'models/9.glb', 'rotation': {x: 90, y: 0, z: 105}, 'scale': 1.2, 'time': "2025-07-20 17:00:00"},
            {'path': 'models/10.glb', 'rotation': {x: 90, y: 0, z: 315}, 'scale': 1.25, 'time': "2025-07-21 9:00:00"},
            {'path': 'models/11.glb', 'rotation': {x: 95, y: 0, z: -30}, scale: 1.3, 'time': "2025-07-21 17:00:00"},

            
            // Add more model paths as needed:
            // 'models/1.glb',
            // 'models/4.glb',
            // etc.
        ];
        
        this.init();
        this.loadModels();
        this.setupEventListeners();
        this.animate();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a0a);

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            75, 
            window.innerWidth / window.innerHeight, 
            0.1, 
            1000
        );
        this.camera.position.set(0, 2, 8);
        this.camera.lookAt(0, 0, 0);

        // Renderer setup
        const canvas = document.getElementById('canvas');
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas, 
            antialias: true,
            alpha: true 
        });
        this.renderer.logarithmicDepthBuffer = true;
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Enhanced Lighting setup
        // Ambient light - provides overall illumination
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);

        // Main directional light (sun-like) - primary light source
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
        directionalLight.position.set(5, 10, 5);
        directionalLight.castShadow = true;
        // directionalLight.shadow.mapSize.width = 2048;
        // directionalLight.shadow.mapSize.height = 2048;
        // directionalLight.shadow.camera.near = 0.5;
        // directionalLight.shadow.camera.far = 50;
        // directionalLight.shadow.camera.left = -10;
        // directionalLight.shadow.camera.right = 10;
        // directionalLight.shadow.camera.top = 10;
        // directionalLight.shadow.camera.bottom = -10;
        this.scene.add(directionalLight);

        // Key light - bright white light from front-left
        const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
        keyLight.position.set(-3, 8, 6);
        // keyLight.castShadow = true;
        // keyLight.shadow.mapSize.width = 1024;
        // keyLight.shadow.mapSize.height = 1024;
        this.scene.add(keyLight);

        // Fill light - softer light from the opposite side
        const fillLight = new THREE.DirectionalLight(0x87ceeb, 0.5);
        fillLight.position.set(3, 6, -4);
        this.scene.add(fillLight);

        // Rim light - creates edge lighting for better definition
        const rimLight = new THREE.DirectionalLight(0xffd700, 0.6);
        rimLight.position.set(0, 4, -8);
        this.scene.add(rimLight);

        // Point lights for additional ambiance
        const pointLight1 = new THREE.PointLight(0x64b5f6, 0.8, 20);
        pointLight1.position.set(-5, 5, -5);
        // pointLight1.castShadow = true;
        // pointLight1.shadow.mapSize.width = 512;
        // pointLight1.shadow.mapSize.height = 512;
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xff6b6b, 0.6, 15);
        pointLight2.position.set(4, 3, 4);
        this.scene.add(pointLight2);

        const pointLight3 = new THREE.PointLight(0x98fb98, 0.5, 12);
        pointLight3.position.set(-3, 2, 6);
        this.scene.add(pointLight3);

        // Hemisphere light for natural outdoor lighting
        const hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x8b4513, 0.6);
        hemisphereLight.position.set(0, 20, 0);
        this.scene.add(hemisphereLight);

        // Spot light for dramatic effect
        const spotLight = new THREE.SpotLight(0xffffff, 1.5, 30, Math.PI / 6, 0.3, 2);
        spotLight.position.set(0, 12, 0);
        spotLight.target.position.set(0, 0, 0);
        // spotLight.castShadow = true;
        // spotLight.shadow.mapSize.width = 1024;
        // spotLight.shadow.mapSize.height = 1024;
        // spotLight.shadow.camera.near = 1;
        // spotLight.shadow.camera.far = 30;
        this.scene.add(spotLight);
        this.scene.add(spotLight.target);

        // Initialize GLTF loader
        this.loader = new THREE.GLTFLoader();

        // Initialize OrbitControls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true; // Smooth camera movements
        this.controls.dampingFactor = 0.05;
        this.controls.screenSpacePanning = false;
        this.controls.minDistance = 3;
        this.controls.maxDistance = 20;
        this.controls.maxPolarAngle = Math.PI / 2; // Limit vertical rotation to prevent going below ground

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    loadModels() {
        this.totalModelsToLoad = this.modelPaths.length;
        
        // Add ground plane
        const groundGeometry = new THREE.PlaneGeometry(20, 20);
        const groundMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x3E2723,
            transparent: true,
            opacity: 0.8
        });

        this.loader.load('models/pot.glb', (gltf) => {
            const model = gltf.scene;
            model.name = `Pot`;
            model.scale.set(2.3, 2.3, 2.5);
            model.position.y = 2.6;
            this.scene.add(model);
        });

        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -3;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Load each model
        this.modelPaths.forEach((path, index) => {
            this.loader.load(
                path.path,
                (gltf) => {
                    const model = gltf.scene;
                    model.name = `Model ${index + 1}`;
                    
                    // Enable shadows for all meshes in the model
                    model.traverse((child) => {
                        if (child.isMesh) {
                            child.castShadow = true;
                            child.receiveShadow = true;
                            
                            // Make materials transparent for fading
                            if (child.material) {
                                child.material.transparent = true;
                                child.material.opacity = 1;
                            }
                        }
                    });
                    
                    // Scale and position the model appropriately
                    this.scaleAndPositionModel(model, index, path.rotation, path.scale);
                    
                    // Store base position and scale for transitions
                    model.userData.basePosition = {
                        x: model.position.x,
                        y: model.position.y,
                        z: model.position.z
                    };
                    model.userData.baseScale = {
                        x: model.scale.x,
                        y: model.scale.y,
                        z: model.scale.z
                    };
                    
                    // Store the model's bounding box for ground-level scaling
                    const boundingBox = new THREE.Box3().setFromObject(model);
                    model.userData.groundLevel = boundingBox.min.y;
                    model.userData.modelHeight = boundingBox.max.y - boundingBox.min.y;
                    
                    // Store the model
                    this.models[index] = model;
                    this.modelsLoaded++;
                    
                    console.log(`Loaded model ${index + 1}/${this.totalModelsToLoad}: ${path}`);
                    
                    // Check if all models are loaded
                    if (this.modelsLoaded === this.totalModelsToLoad) {
                        this.onAllModelsLoaded();
                    }
                },
                (progress) => {
                    // Loading progress
                    const percent = (progress.loaded / progress.total) * 100;
                    console.log(`Loading ${path}: ${percent.toFixed(2)}%`);
                },
                (error) => {
                    console.error(`Error loading model ${path}:`, error);
                    // Create a fallback simple geometry
                    this.createFallbackModel(index);
                }
            );
        });
    }

    scaleAndPositionModel(model, index, rotation, scale) {
        // Get the bounding box to determine model size
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        
        // Scale model to fit within a reasonable size (adjust as needed)
        const maxSize = 3;
        const scaleSize = maxSize / Math.max(size.x, size.y, size.z);
        scale = scaleSize * (scale || 1);
        model.scale.setScalar(scale);

        // Apply rotations if provided
        if (rotation) {
            if (rotation.x !== undefined) {
                model.rotation.x = rotation.x * Math.PI / 180;
            }
            if (rotation.y !== undefined) {
                model.rotation.y = rotation.y * Math.PI / 180;
            }
            if (rotation.z !== undefined) {
                model.rotation.z = rotation.z * Math.PI / 180;
            }
        }

        // Recalculate bounding box after scaling and rotation
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
        const scaledSize = scaledBox.getSize(new THREE.Vector3());
        
        // Center the model horizontally and place it on the ground
        model.position.set(
            -scaledCenter.x,  // Center horizontally on X axis
            -scaledBox.min.y, // Place bottom of model on ground (y=0)
            -scaledCenter.z   // Center horizontally on Z axis
        );
        
        console.log(`Model ${index + 1} positioned:`, model.position, `Size:`, scaledSize, `Rotation:`, rotation);
    }

    createFallbackModel(index) {
        // Create a simple fallback geometry if model loading fails
        const geometry = new THREE.SphereGeometry(1, 16, 12);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0x00ff00,
            transparent: true,
            opacity: 1
        });
        const fallback = new THREE.Mesh(geometry, material);
        fallback.name = `Fallback Model ${index + 1}`;
        fallback.castShadow = true;
        fallback.position.y = 1;
        
        this.models[index] = fallback;
        this.modelsLoaded++;
        
        if (this.modelsLoaded === this.totalModelsToLoad) {
            this.onAllModelsLoaded();
        }
    }

    onAllModelsLoaded() {
        console.log('All models loaded successfully!');
        
        // Hide loading screen and show controls
        const loadingEl = document.getElementById('loading');
        const controlsEl = document.getElementById('controls');
        if (loadingEl) loadingEl.style.display = 'none';
        if (controlsEl) controlsEl.style.display = 'flex';
        
        // Calculate total duration
        this.totalDuration = this.models.length * (this.displayDuration + this.transitionDuration);
        
        // Add first model to scene
        if (this.models.length > 0) {
            this.scene.add(this.models[0]);
            this.updateUI();
        }
    }

    setupEventListeners() {
        const playPauseBtn = document.getElementById('playPause');
        const resetBtn = document.getElementById('reset');

        playPauseBtn.addEventListener('click', () => {
            this.isPlaying = !this.isPlaying;
            playPauseBtn.textContent = this.isPlaying ? 'Pause' : 'Play';
        });

        resetBtn.addEventListener('click', () => {
            this.reset();
        });
    }

    updateUI() {
        const modelNameEl = document.getElementById('modelName');
        const progressEl = document.getElementById('progress');
        
        if (modelNameEl && this.models && this.models[this.currentModelIndex]) {
            const currentModelPath = this.modelPaths[this.currentModelIndex];
            let displayName = this.models[this.currentModelIndex].name || `Model ${this.currentModelIndex + 1}`;
            
            // If the model has a timestamp, include it in the display
            if (currentModelPath && currentModelPath.time) {
                const date = new Date(currentModelPath.time);
                const formattedDate = date.toLocaleDateString();
                const formattedTime = date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                displayName = `${displayName} - ${formattedDate} ${formattedTime}`;
            }
            
            modelNameEl.textContent = displayName;
        }
        
        if (progressEl && this.totalDuration > 0) {
            const elapsed = Date.now() - this.startTime;
            const progress = Math.min((elapsed / this.totalDuration) * 100, 100);
            progressEl.textContent = `${Math.round(progress)}%`;
        }
    }

    setModelOpacity(model, opacity) {
        if (!model) return;
        
        model.traverse((child) => {
            if (child.isMesh && child.material) {
                child.material.transparent = true;
                if (Array.isArray(child.material)) {
                    child.material.forEach(mat => {
                        mat.transparent = true;
                        mat.opacity = opacity;
                    });
                } else {
                    child.material.opacity = opacity;
                }
            }
        });
    }

    crossfadeModels(fromModel, toModel, progress) {
        if (!fromModel || !toModel) return;
        
        // Store base scales if not already stored
        if (!fromModel.userData.baseScale) {
            fromModel.userData.baseScale = {
                x: fromModel.scale.x,
                y: fromModel.scale.y,
                z: fromModel.scale.z
            };
        }
        if (!toModel.userData.baseScale) {
            toModel.userData.baseScale = {
                x: toModel.scale.x,
                y: toModel.scale.y,
                z: toModel.scale.z
            };
        }
        
        // Clean sequential approach - no opacity fading to avoid glitches
        const switchPoint = 0.5; // Switch exactly at halfway point
        
        if (progress < switchPoint) {
            // First half: Show old model, remove new model from scene
            this.scene.remove(toModel);
            if (!this.scene.children.includes(fromModel)) {
                this.scene.add(fromModel);
            }
            
            // Keep old model at full size and opacity
            this.resetModelToBasePosition(fromModel);
            this.resetModelToBaseScale(fromModel);
            this.setModelOpacity(fromModel, 1);
            
        } else {
            // Second half: Show new model growing, remove old model from scene
            this.scene.remove(fromModel);
            if (!this.scene.children.includes(toModel)) {
                this.scene.add(toModel);
            }
            
            // New model grows from small to full size
            const growthProgress = (progress - switchPoint) / (1 - switchPoint);
            const scaleProgress = this.easeInOutCubic(growthProgress);
            const minScale = 0.1;
            const currentScale = minScale + (1 - minScale) * scaleProgress;
            
            this.scaleFromGroundPoint(toModel, currentScale);
            this.setModelOpacity(toModel, 1); // Always fully visible, no fading
        }
    }

    scaleFromGroundPoint(model, scaleValue) {
        if (!model || !model.userData.baseScale || !model.userData.basePosition || !model.userData.groundLevel) return;
        
        // Apply the scale
        model.scale.set(
            model.userData.baseScale.x * scaleValue,
            model.userData.baseScale.y * scaleValue,
            model.userData.baseScale.z * scaleValue
        );
        
        // Calculate position adjustment to keep the bottom at ground level
        // When scaling from center, we need to move the model down to keep the bottom fixed
        const originalGroundLevel = model.userData.groundLevel;
        const scaledHeight = model.userData.modelHeight * scaleValue;
        const heightDifference = (model.userData.modelHeight - scaledHeight) * 0.5;
        
        // Adjust position so the bottom stays at the original ground level
        model.position.set(
            model.userData.basePosition.x,
            model.userData.basePosition.y - heightDifference,
            model.userData.basePosition.z
        );
    }

    easeInOutCubic(t) {
        // Smooth easing function for more natural scaling
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    applyModelOffset(model, offset) {
        if (!model || !model.userData.basePosition) {
            // Store base position if not already stored
            if (model && !model.userData.basePosition) {
                model.userData.basePosition = {
                    x: model.position.x,
                    y: model.position.y,
                    z: model.position.z
                };
            }
        }
        
        if (model && model.userData.basePosition) {
            model.position.set(
                model.userData.basePosition.x + (offset.x || 0),
                model.userData.basePosition.y + (offset.y || 0),
                model.userData.basePosition.z + (offset.z || 0)
            );
        }
    }

    resetModelToBasePosition(model) {
        if (model && model.userData.basePosition) {
            model.position.set(
                model.userData.basePosition.x,
                model.userData.basePosition.y,
                model.userData.basePosition.z
            );
        }
    }

    resetModelToBaseScale(model) {
        if (model && model.userData.baseScale) {
            model.scale.set(
                model.userData.baseScale.x,
                model.userData.baseScale.y,
                model.userData.baseScale.z
            );
        }
    }

    fadeTransition(fromModel, toModel, progress) {
        // Handle loaded 3D models (which are Groups/Scenes)
        if (fromModel) {
            fromModel.traverse((child) => {
                if (child.isMesh && child.material) {
                    child.material.transparent = true;
                    if (Array.isArray(child.material)) {
                        child.material.forEach(mat => {
                            mat.transparent = true;
                            mat.opacity = 1 - progress;
                        });
                    } else {
                        child.material.opacity = 1 - progress;
                    }
                }
            });
        }
        
        if (toModel) {
            toModel.traverse((child) => {
                if (child.isMesh && child.material) {
                    child.material.transparent = true;
                    if (Array.isArray(child.material)) {
                        child.material.forEach(mat => {
                            mat.transparent = true;
                            mat.opacity = progress;
                        });
                    } else {
                        child.material.opacity = progress;
                    }
                }
            });
        }
    }

    update() {
        if (!this.isPlaying || !this.models || this.models.length === 0) return;

        const elapsed = Date.now() - this.startTime;
        const cycleTime = this.displayDuration + this.transitionDuration;
        const currentCycle = Math.floor(elapsed / cycleTime);
        const timeInCycle = elapsed % cycleTime;

        if (currentCycle >= this.models.length) {
            // Restart the cycle
            this.reset();
            return;
        }

        const newModelIndex = currentCycle;
        
        if (timeInCycle < this.displayDuration) {
            // Display phase - show current model fully
            if (newModelIndex !== this.currentModelIndex) {
                // Remove old model
                if (this.models[this.currentModelIndex]) {
                    this.scene.remove(this.models[this.currentModelIndex]);
                }
                
                // Add new model
                this.currentModelIndex = newModelIndex;
                if (this.models[this.currentModelIndex]) {
                    this.scene.add(this.models[this.currentModelIndex]);
                }
                
                // Ensure full opacity, reset position and scale
                if (this.models[this.currentModelIndex]) {
                    this.resetModelToBasePosition(this.models[this.currentModelIndex]);
                    this.resetModelToBaseScale(this.models[this.currentModelIndex]);
                    this.setModelOpacity(this.models[this.currentModelIndex], 1);
                }
            }
        } else {
            // Transition phase - smooth crossfade with spatial separation
            const transitionProgress = (timeInCycle - this.displayDuration) / this.transitionDuration;
            const nextModelIndex = (currentCycle + 1) % this.models.length;
            
            // Ensure both models are in the scene
            if (this.models[this.currentModelIndex] && !this.scene.children.includes(this.models[this.currentModelIndex])) {
                this.scene.add(this.models[this.currentModelIndex]);
            }
            if (this.models[nextModelIndex] && !this.scene.children.includes(this.models[nextModelIndex])) {
                this.scene.add(this.models[nextModelIndex]);
            }
            
            // Apply crossfade with slight spatial separation
            this.crossfadeModels(
                this.models[this.currentModelIndex],
                this.models[nextModelIndex],
                transitionProgress
            );
        }

        // Add gentle rotation to current model
        // if (this.models[this.currentModelIndex]) {
        //     this.models[this.currentModelIndex].rotation.y += 0.005;
        // }

        this.updateUI();
    }

    reset() {
        if (!this.models || this.models.length === 0) return;
        
        this.startTime = Date.now();
        this.currentModelIndex = 0;
        
        // Remove all models from scene
        this.models.forEach(model => {
            if (model) {
                this.scene.remove(model);
            }
        });
        
        // Add first model back
        if (this.models[0]) {
            this.scene.add(this.models[0]);
            this.resetModelToBasePosition(this.models[0]);
            this.resetModelToBaseScale(this.models[0]);
            this.setModelOpacity(this.models[0], 1);
        }
        
        this.updateUI();
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Update controls for smooth damping
        this.controls.update();
        
        this.update();
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize the application when the page loads
window.addEventListener('load', () => {
    new PlantTimelapse();
});
