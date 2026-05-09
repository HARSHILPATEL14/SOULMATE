import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Float, useGLTF, ContactShadows, PresentationControls, Stage } from "@react-three/drei"
import { Suspense } from "react"
import { Loader2 } from "lucide-react"

const DEFAULT_MODEL = "/models/sneaker_shoe.glb"

function ShoeModel({ model }: { model: string }) {
    const { scene } = useGLTF(model)

    return (
        <primitive
            object={scene.clone()}
            scale={1.4}
            rotation={[0, Math.PI, 0]}
            position={[0, -1, 0]}
        />
    )
}

function LoadingFallback() {
    return (
        <mesh>
            <boxGeometry args={[1, 0.5, 1.5]} />
            <meshStandardMaterial color="#6366f1" wireframe />
        </mesh>
    )
}

export default function ShoeExperience({ model }: { model?: string }) {
    const modelPath = model || DEFAULT_MODEL

    return (
        <div style={{ height: "100%", width: "100%", background: "#0f172a", position: "relative" }}>
            <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[5, 10, 5]} intensity={2} angle={0.25} penumbra={1} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0001} />
                <pointLight position={[-5, -5, -5]} intensity={0.5} color="#f97316" />
                
                <Environment preset="city" blur={0.8} />

                <Suspense fallback={<LoadingFallback />}>
                    <PresentationControls
                        global
                        zoom={0.8}
                        rotation={[0, -Math.PI / 4, 0]}
                        polar={[-Math.PI / 4, Math.PI / 4]}
                        azimuth={[-Math.PI / 4, Math.PI / 4]}
                        config={{ mass: 2, tension: 400, friction: 26 }}
                        snap={{ mass: 4, tension: 1500, friction: 100 }}
                    >
                        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                            <ShoeModel key={modelPath} model={modelPath} />
                        </Float>
                    </PresentationControls>
                    
                    <ContactShadows 
                        position={[0, -1.8, 0]} 
                        opacity={0.8} 
                        scale={10} 
                        blur={2} 
                        far={4} 
                        resolution={1024} 
                        color="#000000" 
                    />
                </Suspense>

                <OrbitControls
                    enableZoom={true}
                    enablePan={false}
                    minPolarAngle={Math.PI / 3}
                    maxPolarAngle={Math.PI / 2 + 0.1}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>

            {/* Overlay gradient */}
            <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "60px",
                background: "linear-gradient(transparent, #0f172a)",
                pointerEvents: "none",
            }} />
        </div>
    )
}