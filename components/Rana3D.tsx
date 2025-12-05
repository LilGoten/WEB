import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Stage, PresentationControls, Html, useProgress } from '@react-three/drei';
import * as THREE from 'three';

// --- COLORES ---
const MAT_ROJO = new THREE.MeshStandardMaterial({ color: '#ef4444' });
const MAT_NEGRO = new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.1, metalness: 0.8 });
const MAT_VERDE = new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.3 });
const MAT_AMARILLO = new THREE.MeshStandardMaterial({ color: '#facc15' });

// Componente de carga para saber si está bajando el archivo
function Loader() {
  const { progress } = useProgress();
  return <Html center><span style={{ color: 'white', background: 'black', padding: '5px' }}>{progress.toFixed(0)}% cargado</span></Html>;
}

function Model(props: any) {
  // Cargamos la ESCENA completa, no por partes sueltas
  const { scene } = useGLTF('/rana.glb') as any;

  // EFECTO DE PINTURA AUTOMÁTICA
  useEffect(() => {
    // Recorremos cada centímetro del modelo
    scene.traverse((child: any) => {
      if (child.isMesh) {
        // Log para que veas los nombres reales en la consola (F12)
        console.log("Encontré malla:", child.name);

        // Asignamos materiales según el nombre (búsqueda flexible)
        const nombre = child.name.toLowerCase();
        
        if (nombre.includes('ojo')) {
            child.material = MAT_NEGRO;
        } else if (nombre.includes('lengua')) {
            child.material = MAT_ROJO;
        } else if (nombre.includes('cuerpo') || nombre.includes('patas')) {
            // Si es el cuerpo principal (verde) o la panza/patas (amarillo)
            if (nombre.includes('001') || nombre.includes('patas')) {
                child.material = MAT_AMARILLO;
            } else {
                child.material = MAT_VERDE;
            }
        }
      }
    });
  }, [scene]);

  return <primitive object={scene} {...props} />;
}

export default function Rana3D() {
  return (
    <div className="h-full w-full relative">
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 50 }}>
        
        {/* Loader por si el archivo pesa mucho */}
        <React.Suspense fallback={<Loader />}>
            
            <PresentationControls speed={1.5} global zoom={0.8} polar={[-0.1, Math.PI / 4]}>
                
                {/* STAGE: Centra y enfoca automáticamente */}
                <Stage environment="city" intensity={0.6} adjustCamera={1.2}>
                    <Model />
                </Stage>

            </PresentationControls>

        </React.Suspense>

      </Canvas>
    </div>
  );
}

useGLTF.preload('/rana.glb');