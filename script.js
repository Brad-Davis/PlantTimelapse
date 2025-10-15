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
        this.transitionDuration = 200; // 2 seconds
        this.displayDuration = 200; // 3 seconds
        this.startTime = Date.now();
        this.totalDuration = 0;
        this.modelsLoaded = 0;
        this.totalModelsToLoad = 0;
        
        // Slider control properties
        this.currentModelBasePosition = { x: 0, y: 0, z: 0 };
        this.currentModelBaseRotation = { x: 0, y: 0, z: 0 };
        this.isSliderControlled = false;
        
        // add more models here
        this.modelPaths = [
            // {'path': 'models/-1.glb', 'rotation': {x: 0, y: 0, z: 0}, 'time': "2025-07-14 9:00:00"},
            // {'path': 'models/0.glb', 'rotation': {x: 0, y: 0, z: 0}, 'time': "2025-07-16 9:00:00"},
            {'path': 'models/1.glb', 'rotation': {x: 0, y: 0, z: 0}, 'time': "2025-07-16 17:00:00"},
            {'path': 'models/2.glb', 'rotation': {x: 0, y: 0, z: 0}, 'time': "2025-07-17 9:00:00"},
            {'path': 'models/3.glb', 'rotation': {x: 0, y: 140, z: 0}, 'time': "2025-07-17 17:00:00"},
            {'path': 'models/4.glb', 'rotation': {x: -90, y: 0, z: 100}, 'time': "2025-07-18 9:00:00"},
            {'path': 'models/5.glb', 'rotation': {x: -90, y: 0, z: 280}, 'time': "2025-07-18 17:00:00"},
            {'path': 'models/6.glb', 'rotation': {x: 90, y: 0, z: 0}, scale: 1.025, 'time': "2025-07-19 9:00:00"},
            {'path': 'models/7.glb', 'rotation': {x: 90, y: 0, z: 65}, 'scale': 1.05, 'time': "2025-07-19 17:00:00"},
            {'path': 'models/8.glb', 'rotation': {x: 93, y: -5, z: 125}, 'position': {x: -0.1, y: 0, z: -0.1}, 'scale': 1.07, 'time': "2025-07-20 9:00:00"},
            {'path': 'models/9.glb', 'rotation': {x: 90, y: -2, z: 115},  'position': {x: -0.1, y: 0.3, z: 0}, 'scale': 1.15, 'time': "2025-07-20 17:00:00"},
            {'path': 'models/10.glb', 'rotation': {x: 91, y: -3, z: 315}, 'position': {x: -0.1, y: 0.3, z: -0.2}, 'scale': 1.2, 'time': "2025-07-21 9:00:00"},
            {'path': 'models/11.glb', 'rotation': {x: 95, y: 0, z: -30}, 'position': {x: 0.1, y: 0.2, z: -0.2}, 'scale': 1.25, 'time': "2025-07-21 17:00:00"},
            {'path': 'models/12.glb', 'rotation': {x: 0, y: 120, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.35, 'time': "2025-07-22 9:00:00"},
            {'path': 'models/13.glb', 'rotation': {x: 0, y: -22, z: 5},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.37, 'time': "2025-07-22 17:00:00"},
            {'path': 'models/14.glb', 'rotation': {x: -5, y: 65, z: 5},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.4, 'time': "2025-07-23 9:00:00"},
            {'path': 'models/15.glb', 'rotation': {x: 10, y: 130, z: -10},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.43, 'time': "2025-07-23 17:00:00"},
            {'path': 'models/16.glb', 'rotation': {x: 10, y: -20, z: 7},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.45, 'time': "2025-07-24 9:00:00"},
            {'path': 'models/17.glb', 'rotation': {x: 0, y: 140, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.5, 'time': "2025-07-24 17:00:00"},
            {'path': 'models/18.glb', 'rotation': {x: 0, y: -75, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.52, 'time': "2025-07-25 9:00:00"},
            {'path': 'models/19.glb', 'rotation': {x: 0, y: -95, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.55, 'time': "2025-07-25 17:00:00"},
            {'path': 'models/20.glb', 'rotation': {x: 0, y: 10, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.57, 'time': "2025-07-26 9:00:00"},
            {'path': 'models/21.glb', 'rotation': {x: 3, y: 60, z: 0}, 'position': {x: -0.2, y: 0.2, z: -0.1}, scale: 1.6, 'time': "2025-07-26 17:00:00"},
            {'path': 'models/22.glb', 'rotation': {x: 5, y: 145, z: -5}, 'position': {x: -0.4, y: 0.2, z: -0.1}, scale: 1.6, 'time': "2025-07-27 9:00:00"},
            {'path': 'models/23.glb', 'rotation': {x: 0, y: -130, z: 0},'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.62, 'time': "2025-07-27 17:00:00"},
            {'path': 'models/24.glb', 'rotation': {x: 0, y: -155, z: 0}, 'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.64, 'time': "2025-07-28 9:00:00"}, //MISSING!?
            {'path': 'models/25.glb', 'rotation': {x: 0, y: -50, z: 0}, 'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.64, 'time': "2025-07-28 17:00:00"},
            {'path': 'models/26.glb', 'rotation': {x: 0, y: -40, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.6, 'time': "2025-07-29 9:00:00"},
            {'path': 'models/27.glb', 'rotation': {x: 0, y: 160, z: 0},  'position': {x: -0.3, y: 0.2, z: -0.1}, scale: 1.6, 'time': "2025-07-29 17:00:00"},
            {'path': 'models/28.glb', 'rotation': {x: 0, y: -140, z: 0},  'position': {x: -0.1, y: 0.2, z: -0.3}, scale: 1.6, 'time': "2025-07-30 9:00:00"},
            {'path': 'models/29.glb', 'rotation': {x: 0, y: -30, z: 0},  'position': {x: -0.2, y: 0.2, z: -0.2}, scale: 1.6, 'time': "2025-07-30 17:00:00"},
            {'path': 'models/30.glb', 'rotation': {x: 0, y: -115, z: 0},  'position': {x: -0.2, y: 0.2, z: -0.1}, scale: 1.6, 'time': "2025-07-30 18:30:00"},
            {'path': 'models/31.glb', 'rotation': {x: -30, y: -300, z: 35},  'position': {x: -0.1, y: -0.2, z: -0.1}, scale: 1.45, 'time': "2025-07-30 19:00:00"},
            {'path': 'models/32.glb', 'rotation': {x: 0, y: -30, z: 0},  'position': {x: 0, y: 0.1, z: -0.1}, scale: 1.6, 'time': "2025-07-31 8:00:00"},
            {'path': 'models/33.glb', 'rotation': {x: 0, y: -95, z: 0},  'position': {x: -0.2, y: 0.2, z: 0.1}, scale: 1.6, 'time': "2025-07-31 17:00:00"},
            {'path': 'models/34.glb', 'rotation': {x: 0, y: -20, z: 0},  'position': {x: -0.3, y: 0.2, z: -0.1}, scale: 1.6, 'time': "2025-08-01 9:30:00"},
            {'path': 'models/35.glb', 'rotation': {x: 0, y: -90, z: 0},  'position': {x: -0.1, y: 0.2, z: 0.1}, scale: 1.6, 'time': "2025-08-01 17:00:00"},
            {'path': 'models/36.glb', 'rotation': {x: 0, y: -55, z: 0},  'position': {x: 0.2, y: 0.4, z: 0.2}, scale: 1.1, 'time': "2025-08-02 9:00:00"},
            {'path': 'models/37.glb', 'rotation': {x: 0, y: -90, z: 0},  'position': {x: -0.2, y: 0.4, z: -0.1}, scale: 1.1, 'time': "2025-08-02 17:00:00"},
            {'path': 'models/38.glb', 'rotation': {x: 0, y: -80, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.1, 'time': "2025-08-03 9:00:00"},
            {'path': 'models/39.glb', 'rotation': {x: 0, y: -80, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.1, 'time': "2025-08-03 17:00:00"},
            {'path': 'models/40.glb', 'rotation': {x: 0, y: -80, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.1, 'time': "2025-08-04 9:00:00"},
            {'path': 'models/41.glb', 'rotation': {x: 0, y: -80, z: 0},  'position': {x: 0, y: 0.2, z: -0.1}, scale: 1.1, 'time': "2025-08-04 17:00:00"},
            
            // Add more model paths as needed:
            // 'models/1.glb',
            // 'models/4.glb',
            // etc.
        ];
        
        this.init();
        this.loadModels();
        this.setupEventListeners();
        this.scene.rotation.y = Math.PI / 2;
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
            model.scale.set(2, 2, 2.3);
            model.rotation.y = 0.2;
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
                    this.scaleAndPositionModel(model, index, path.rotation, path.scale, path.position);
                    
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
            );
        });
    }

    scaleAndPositionModel(model, index, rotation, scale, position = {x: 0, y: 0, z: 0} ) {
        // Get the initial bounding box to determine model size
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        
        // Scale model to fit within a reasonable size (adjust as needed)
        const maxSize = 3;
        const scaleSize = maxSize / Math.max(size.x, size.y, size.z);
        scale = scaleSize * (scale || 1);
        model.scale.setScalar(scale);

        // Smart auto-alignment for similar plant models (models 1-41)
        // Check if this is a plant model by looking at the path name
    
        this.autoAlignPlantModel(model, index);
       
            // Apply manual rotations for special models (like pot, etc.)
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
        
        // Recalculate bounding box after scaling and any rotations
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
        const scaledSize = scaledBox.getSize(new THREE.Vector3());
        
        // Center the model horizontally and place it on the ground
        model.position.set(
            -scaledCenter.x,  // Center horizontally on X axis
            -scaledBox.min.y, // Place bottom of model on ground (y=0)
            -scaledCenter.z   // Center horizontally on Z axis
        );

        if (position) {
            if (position.x !== undefined) {
                model.position.x += position.x;
            }
            if (position.y !== undefined) {
                model.position.y += position.y;
            }
            if (position.z !== undefined) {
                model.position.z += position.z;
            }
        }
        
        // console.log(`Model ${index + 1} positioned:`, model.position, `Size:`, scaledSize, `Auto-aligned:`, isPlantModel);
    }

    autoAlignPlantModel(model, index) {
        // Smart alignment logic for plant models
        // This assumes plant models are generally oriented similarly but may need minor adjustments
        
        // Get the model's current bounding box
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        
        // Determine the model's natural orientation by analyzing its dimensions
        // Plants are typically taller than they are wide
        const isVerticallyOriented = size.y > Math.max(size.x, size.z);
        const isHorizontallyOriented = size.x > size.y || size.z > size.y;
        
        // Reset rotations first
        model.rotation.set(0, 0, 0);
        
        // If the model appears to be lying down (width/depth > height), rotate it upright
        if (isHorizontallyOriented) {
            // Try rotating around X-axis to make it stand up
            if (size.x > size.y && size.x > size.z) {
                // Model is lying along X-axis, rotate around Z
                model.rotation.z = Math.PI / 2;
            } else if (size.z > size.y && size.z > size.x) {
                // Model is lying along Z-axis, rotate around X
                model.rotation.x = Math.PI / 2;
            }
        }
        
        // Fine-tune orientation based on model index patterns
        // This can help with models that have slight variations
        if (index >= 3 && index <= 5) {
            // Models 4-6 might need special handling based on your original rotations
            model.rotation.y = 0; // Keep Y rotation neutral for consistency
        }
        
        // Add a small random Y rotation for natural variation (optional)
        // Uncomment the next line if you want slight natural variation
        // model.rotation.y = (Math.random() - 0.5) * 0.2; // ±0.1 radians (~6 degrees)
        
        // console.log(`Auto-aligned model ${index + 1}: dimensions=${size.x.toFixed(2)}x${size.y.toFixed(2)}x${size.z.toFixed(2)}, vertical=${isVerticallyOriented}`);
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
            
            // Initialize base values and reset sliders for first model
            this.resetSlidersToZero();
            this.updateCurrentModelBaseValues();
            this.isSliderControlled = false;
            
            this.updateUI();
        }
    }

    setupEventListeners() {
        const playPauseBtn = document.getElementById('playPause');
        const stepBackBtn = document.getElementById('stepBack');
        const stepForwardBtn = document.getElementById('stepForward');
        const resetBtn = document.getElementById('reset');

        playPauseBtn.addEventListener('click', () => {
            this.isPlaying = !this.isPlaying;
            playPauseBtn.textContent = this.isPlaying ? 'Pause' : 'Play';
        });

        stepBackBtn.addEventListener('click', () => {
            this.stepBack();
        });

        stepForwardBtn.addEventListener('click', () => {
            this.stepForward();
        });

        resetBtn.addEventListener('click', () => {
            this.reset();
        });

        // Slider event listeners
        this.setupSliderControls();
    }

    setupSliderControls() {
        // Position sliders
        const posXSlider = document.getElementById('posX');
        const posYSlider = document.getElementById('posY');
        const posZSlider = document.getElementById('posZ');
        
        // Rotation sliders
        const rotXSlider = document.getElementById('rotX');
        const rotYSlider = document.getElementById('rotY');
        const rotZSlider = document.getElementById('rotZ');
        
        // Reset button
        const resetModelBtn = document.getElementById('resetModel');

        // Check if all controls are found
        if (!posXSlider || !posYSlider || !posZSlider || 
            !rotXSlider || !rotYSlider || !rotZSlider || 
            !resetModelBtn) {
            console.error('Some slider controls not found in DOM');
            return;
        }

        console.log('Slider controls initialized successfully');

        // Position slider handlers
        posXSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('posXValue').textContent = value.toFixed(1);
            this.updateModelPosition('x', value);
        });

        posYSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('posYValue').textContent = value.toFixed(1);
            this.updateModelPosition('y', value);
        });

        posZSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('posZValue').textContent = value.toFixed(1);
            this.updateModelPosition('z', value);
        });

        // Rotation slider handlers
        rotXSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('rotXValue').textContent = value;
            this.updateModelRotation('x', value);
        });

        rotYSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('rotYValue').textContent = value;
            this.updateModelRotation('y', value);
        });

        rotZSlider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('rotZValue').textContent = value;
            this.updateModelRotation('z', value);
        });

        // Reset model button
        resetModelBtn.addEventListener('click', () => {
            this.resetModelToDefaults();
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

    updateModelPosition(axis, value) {
        console.log('updateModelPosition', axis, value);
        if (!this.models || !this.models[this.currentModelIndex]) {
            console.warn('No current model available for position update');
            return;
        }
        
        const currentModel = this.models[this.currentModelIndex];
        console.log('currentModel', currentModel);
        
        if (!this.currentModelBasePosition) {
            console.warn('No base position available, updating base values first');
            this.updateCurrentModelBaseValues();
        }
        
        const basePosition = this.currentModelBasePosition;
        console.log('basePosition', basePosition);
        
        // Update the current model's position
        if (axis === 'x') {
            currentModel.position.x = basePosition.x + value;
        } else if (axis === 'y') {
            currentModel.position.y = basePosition.y + value;
        } else if (axis === 'z') {
            currentModel.position.z = basePosition.z + value;
        }
        
        console.log('Updated position:', currentModel.position);
        this.isSliderControlled = true;
    }

    updateModelRotation(axis, value) {
        console.log('updateModelRotation', axis, value);
        if (!this.models || !this.models[this.currentModelIndex]) {
            console.warn('No current model available for rotation update');
            return;
        }
        
        const currentModel = this.models[this.currentModelIndex];
        
        if (!this.currentModelBaseRotation) {
            console.warn('No base rotation available, updating base values first');
            this.updateCurrentModelBaseValues();
        }
        
        const baseRotation = this.currentModelBaseRotation;
        console.log('baseRotation', baseRotation);
        
        // Convert degrees to radians and update rotation
        const radians = value * Math.PI / 180;
        
        if (axis === 'x') {
            currentModel.rotation.x = baseRotation.x + radians;
        } else if (axis === 'y') {
            currentModel.rotation.y = baseRotation.y + radians;
        } else if (axis === 'z') {
            currentModel.rotation.z = baseRotation.z + radians;
        }
        
        console.log('Updated rotation:', currentModel.rotation);
        this.isSliderControlled = true;
    }

    resetModelToDefaults() {
        if (!this.models || !this.models[this.currentModelIndex]) return;
        
        const currentModel = this.models[this.currentModelIndex];
        
        // Reset to base position and rotation
        this.resetModelToBasePosition(currentModel);
        this.resetModelToBaseScale(currentModel);
        
        // Reset sliders to zero
        this.resetSlidersToZero();
        
        // Update base values
        this.updateCurrentModelBaseValues();
        
        this.isSliderControlled = false;
    }

    resetSlidersToZero() {
        // Reset position sliders
        document.getElementById('posX').value = 0;
        document.getElementById('posY').value = 0;
        document.getElementById('posZ').value = 0;
        document.getElementById('posXValue').textContent = '0';
        document.getElementById('posYValue').textContent = '0';
        document.getElementById('posZValue').textContent = '0';
        
        // Reset rotation sliders
        document.getElementById('rotX').value = 0;
        document.getElementById('rotY').value = 0;
        document.getElementById('rotZ').value = 0;
        document.getElementById('rotXValue').textContent = '0';
        document.getElementById('rotYValue').textContent = '0';
        document.getElementById('rotZValue').textContent = '0';
    }

    updateCurrentModelBaseValues() {
        if (!this.models || !this.models[this.currentModelIndex]) return;
        
        const currentModel = this.models[this.currentModelIndex];
        
        // Update base position from the model's current position
        // This captures the model's actual position after all positioning logic
        this.currentModelBasePosition = {
            x: currentModel.position.x,
            y: currentModel.position.y,
            z: currentModel.position.z
        };
        
        // Update base rotation from the model's current rotation
        this.currentModelBaseRotation = {
            x: currentModel.rotation.x,
            y: currentModel.rotation.y,
            z: currentModel.rotation.z
        };
        
        console.log('Updated base values for model', this.currentModelIndex, ':', {
            position: this.currentModelBasePosition,
            rotation: this.currentModelBaseRotation
        });
    }

    // Method to force refresh base values - useful for debugging
    refreshModelBaseValues() {
        if (!this.models || !this.models[this.currentModelIndex]) {
            console.warn('Cannot refresh base values - no current model');
            return;
        }
        
        console.log('Refreshing base values for current model...');
        this.updateCurrentModelBaseValues();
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
            
            this.setModelOpacity(toModel, 1); // Always fully visible, no fading
        }
    }

    // scaleFromGroundPoint(model, scaleValue) {
    //     if (!model || !model.userData.baseScale || !model.userData.basePosition || !model.userData.groundLevel) return;
        
    //     // Apply the scale
    //     model.scale.set(
    //         model.userData.baseScale.x * scaleValue,
    //         model.userData.baseScale.y * scaleValue,
    //         model.userData.baseScale.z * scaleValue
    //     );
        
    //     // Calculate position adjustment to keep the bottom at ground level
    //     // When scaling from center, we need to move the model down to keep the bottom fixed
    //     const originalGroundLevel = model.userData.groundLevel;
    //     const scaledHeight = model.userData.modelHeight * scaleValue;
    //     const heightDifference = (model.userData.modelHeight - scaledHeight) * 0.5;
        
    //     // Adjust position so the bottom stays at the original ground level
    //     model.position.set(
    //         model.userData.basePosition.x,
    //         model.userData.basePosition.y - heightDifference,
    //         model.userData.basePosition.z
    //     );
    // }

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
                    for (let i = 0; i < this.models.length; i++) {
                        if (this.models[i]) {
                            console.log('Removing model', this.models[i]);
                            this.scene.remove(this.models[i]);
                        }
                    }
                    console.log('Removing old model', this.models[this.currentModelIndex]);
                    // this.scene.remove(this.models[this.currentModelIndex]);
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
                    
                    // Reset sliders first
                    this.resetSlidersToZero();
                    
                    // Then capture the base values AFTER the model has been reset to its intended position
                    this.updateCurrentModelBaseValues();
                    this.isSliderControlled = false;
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
            
            // Reset sliders and update base values for first model
            this.resetSlidersToZero();
            this.updateCurrentModelBaseValues();
            this.isSliderControlled = false;
        }
        
        this.updateUI();
    }

    stepBack() {
        if (!this.models || this.models.length === 0) return;
        
        // Pause the animation when stepping back
        this.isPlaying = false;
        const playPauseBtn = document.getElementById('playPause');
        if (playPauseBtn) {
            playPauseBtn.textContent = 'Play';
        }
        
        // Calculate previous model index
        let previousModelIndex = this.currentModelIndex - 1;
        
        // If we're at the first model, wrap around to the last model
        if (previousModelIndex < 0) {
            previousModelIndex = this.models.length - 1;
        }
        
        // Remove current model from scene
        if (this.models[this.currentModelIndex]) {
            this.scene.remove(this.models[this.currentModelIndex]);
        }
        
        // Update current model index
        this.currentModelIndex = previousModelIndex;
        
        // Add previous model to scene
        if (this.models[this.currentModelIndex]) {
            this.scene.add(this.models[this.currentModelIndex]);
            this.resetModelToBasePosition(this.models[this.currentModelIndex]);
            this.resetModelToBaseScale(this.models[this.currentModelIndex]);
            this.setModelOpacity(this.models[this.currentModelIndex], 1);
            
            // Reset sliders and update base values for the new current model
            this.resetSlidersToZero();
            this.updateCurrentModelBaseValues();
            this.isSliderControlled = false;
        }
        
        // Reset the timer to prevent automatic progression
        this.startTime = Date.now();
        
        this.updateUI();
        this.update();
        
        console.log(`Stepped back to model ${this.currentModelIndex + 1}`);
    }

    stepForward() {
        if (!this.models || this.models.length === 0) return;
        
        // Pause the animation when stepping back
        this.isPlaying = false;
        const playPauseBtn = document.getElementById('playPause');
        if (playPauseBtn) {
            playPauseBtn.textContent = 'Play';
        }
        
        // Calculate previous model index
        let previousModelIndex = this.currentModelIndex + 1;
        
        // If we're at the last model, wrap around to the first model
        if (previousModelIndex >= this.models.length) {
            previousModelIndex = 0;
        }
        
        // Remove current model from scene
        if (this.models[this.currentModelIndex]) {
            this.scene.remove(this.models[this.currentModelIndex]);
        }
        
        // Update current model index
        this.currentModelIndex = previousModelIndex;
        
        // Add previous model to scene
        if (this.models[this.currentModelIndex]) {
            this.scene.add(this.models[this.currentModelIndex]);
            this.resetModelToBasePosition(this.models[this.currentModelIndex]);
            this.resetModelToBaseScale(this.models[this.currentModelIndex]);
            this.setModelOpacity(this.models[this.currentModelIndex], 1);
            
            // Reset sliders and update base values for the new current model
            this.resetSlidersToZero();
            this.updateCurrentModelBaseValues();
            this.isSliderControlled = false;
        }
        
        // Reset the timer to prevent automatic progression
        this.startTime = Date.now();
        
        this.update();
        this.updateUI();
        
        console.log(`Stepped back to model ${this.currentModelIndex + 1}`);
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
