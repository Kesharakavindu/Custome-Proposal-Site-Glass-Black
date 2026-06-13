// --- 3D Glass Sparkles Script by Keshara ---

const container = document.getElementById('animation-container');
const scene = new THREE.Scene();

// Card size matching dimensions
const width = 300;  
const height = 300;

const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
camera.position.z = 5.5;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.8; // Brightness boosted
container.appendChild(renderer.domElement);

// --- Studio High-Glow Lighting Setup ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const topLight = new THREE.DirectionalLight(0xffffff, 2.0);
topLight.position.set(0, 5, 3);
scene.add(topLight);

// Stronger Point Lights to make glass shine inside dark frosted card
const dynamicLight1 = new THREE.PointLight(0x9d4ede, 15, 12);
dynamicLight1.position.set(-3, 3, 2);
scene.add(dynamicLight1);

const dynamicLight2 = new THREE.PointLight(0x4895ef, 10, 12);
dynamicLight2.position.set(3, -3, 2);
scene.add(dynamicLight2);

// --- ✨ Emoji Geometry Function ---
function createSparkleGeometry(size, thickness) {
    const shape = new THREE.Shape();
    shape.moveTo(0, size);
    shape.quadraticCurveTo(0, 0, size, 0);
    shape.quadraticCurveTo(0, 0, 0, -size);
    shape.quadraticCurveTo(0, 0, -size, 0);
    shape.quadraticCurveTo(0, 0, 0, size);

    const extrudeSettings = {
        steps: 1,
        depth: thickness,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 5
    };

    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
}

// --- High-Contrast Crystal Glass Material ---
const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.65,              // Card background ekata hanguwan nathi wenna opacity wadi kala
    roughness: 0.02,            
    metalness: 0.25,             
    transmission: 0.55,         // Transparency controlled for premium dynamic pop
    ior: 2.4,                   // High Diamond Refraction Index
    thickness: 0.8,             
    specularIntensity: 5.0,     // Sharp edges reflection set to max
    clearcoat: 1.0,             
    clearcoatRoughness: 0.01,
    side: THREE.DoubleSide
});

// --- Generating Stars ---
const star1 = new THREE.Mesh(createSparkleGeometry(1, 0.22), glassMaterial);
star1.position.set(0, 0.2, 0);

const star2 = new THREE.Mesh(createSparkleGeometry(0.5, 0.12), glassMaterial);
star2.position.set(-1.2, -0.6, 0.4);

const star3 = new THREE.Mesh(createSparkleGeometry(0.35, 0.09), glassMaterial);
star3.position.set(1.0, 0.8, -0.2);

scene.add(star1, star2, star3);

// --- Gemini Color Spectrum ---
const colors = [
    new THREE.Color(0x4895ef), 
    new THREE.Color(0x7209b7), 
    new THREE.Color(0xf72585), 
    new THREE.Color(0x3f37c9)
];

let colorIndex = 0;
let nextColorIndex = 1;
let t = 0;

const clock = new THREE.Clock();

// --- Loop Animation Logic ---
function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Rotations (Ekama athata karakawima)
    star1.rotation.y = elapsedTime * 0.5;
    star2.rotation.y = elapsedTime * 0.8;
    star3.rotation.y = elapsedTime * 1.1;

    star2.rotation.z = 0.2;
    star3.rotation.z = -0.4;

    // Loading Hover Floating Bounce Effect
    star1.position.y = 0.2 + Math.sin(elapsedTime * 1.5) * 0.05;
    star2.position.y = -0.6 + Math.sin(elapsedTime * 1.5) * 0.05;
    star3.position.y = 0.8 + Math.sin(elapsedTime * 1.5) * 0.05;

    // Cyclic Color Lerp Shift
    t += 0.005;
    if (t >= 1) {
        t = 0;
        colorIndex = (colorIndex + 1) % colors.length;
        nextColorIndex = (nextColorIndex + 1) % colors.length;
    }
    
    const currentColor = colors[colorIndex].clone().lerp(colors[nextColorIndex], t);
    glassMaterial.color.copy(currentColor);
    dynamicLight1.color.copy(currentColor);

    renderer.render(scene, camera);
}

animate();