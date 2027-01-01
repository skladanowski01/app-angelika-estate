import * as THREE from 'three';
import type { EstateRoomId } from '@/lib/types';

export interface FloorGroupRef {
  readonly group: THREE.Group;
  readonly baseY: number;
  readonly materials: THREE.LineBasicMaterial[];
  readonly fillMaterials: THREE.MeshBasicMaterial[];
}

export interface Villa3DScene {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly roof: FloorGroupRef;
  readonly level01: FloorGroupRef;
  readonly level00: FloorGroupRef;
  readonly levelNeg1: FloorGroupRef;
  readonly setActiveRoom: (roomId: EstateRoomId | null) => void;
  readonly dispose: () => void;
}

const COLOR_BG = 0x0e1110;
const COLOR_LINE_MUTED = 0x4d5444;
const COLOR_LINE_ACTIVE = 0xcfd661;
const COLOR_FILL_DARK = 0x131715;
const COLOR_FILL_ACTIVE = 0x262c1c;

export function createVilla3DScene(aspect: number): Villa3DScene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLOR_BG);
  scene.fog = new THREE.FogExp2(COLOR_BG, 0.022);

  const camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 120);
  camera.position.set(16, 14, 16);
  camera.lookAt(0, 1.5, 0);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  // Rejestr materiałów dla podświetlanych obiektów (mebli) per usługa
  const roomHighlights: Record<
    EstateRoomId,
    { lines: THREE.LineBasicMaterial[]; fills: THREE.MeshBasicMaterial[] }
  > = {
    'private-estates': { lines: [], fills: [] },
    'luxury-hospitality': { lines: [], fills: [] },
    'private-catering': { lines: [], fills: [] },
    'post-construction': { lines: [], fills: [] },
    'bespoke-concierge': { lines: [], fills: [] },
  };

  // Pomocnik tworzący bryłę architektoniczną: ciemne wypełnienie + ostre krawędzie blueprintu
  const addBox = (
    parent: THREE.Group,
    floorRef: {
      materials: THREE.LineBasicMaterial[];
      fillMaterials: THREE.MeshBasicMaterial[];
    },
    size: [number, number, number],
    pos: [number, number, number],
    highlightFor?: EstateRoomId
  ) => {
    const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
    const edgesGeo = new THREE.EdgesGeometry(geo);
    geometries.push(geo, edgesGeo);

    const fillMat = new THREE.MeshBasicMaterial({
      color: COLOR_FILL_DARK,
      transparent: true,
      opacity: 0.88,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const lineMat = new THREE.LineBasicMaterial({
      color: COLOR_LINE_MUTED,
      transparent: true,
      opacity: 0.9,
    });
    materials.push(fillMat, lineMat);

    floorRef.fillMaterials.push(fillMat);
    floorRef.materials.push(lineMat);

    if (highlightFor) {
      roomHighlights[highlightFor].lines.push(lineMat);
      roomHighlights[highlightFor].fills.push(fillMat);
    }

    const mesh = new THREE.Mesh(geo, fillMat);
    mesh.position.set(pos[0], pos[1], pos[2]);

    const edges = new THREE.LineSegments(edgesGeo, lineMat);
    mesh.add(edges);
    parent.add(mesh);
  };

  // Delikatna siatka architektoniczna pod całą posiadłością
  const grid = new THREE.GridHelper(34, 34, 0x2a3026, 0x181c19);
  grid.position.y = -3.2;
  scene.add(grid);

  const createFloor = (baseY: number): FloorGroupRef => {
    const group = new THREE.Group();
    group.position.y = baseY;
    scene.add(group);
    return { group, baseY, materials: [], fillMaterials: [] };
  };

  // =========================================================================
  // 1. PODZIEMIE (LEVEL -1): Garaż z autem + Detailing + Biuro Concierge
  // =========================================================================
  const levelNeg1 = createFloor(-3);
  addBox(levelNeg1.group, levelNeg1, [11, 0.2, 8], [0, 0, 0]); // Płyta podłogowa
  addBox(levelNeg1.group, levelNeg1, [11, 2.2, 0.2], [0, 1.2, -3.9]); // Ściana tylna
  addBox(levelNeg1.group, levelNeg1, [0.2, 2.2, 8], [-5.4, 1.2, 0]); // Ściana lewa
  addBox(levelNeg1.group, levelNeg1, [0.2, 2.2, 8], [0.4, 1.2, 0]); // Ściana działowa

  // Strefa 04: Garaż & Detailing (auto + stacja parowa Kärcher)
  addBox(levelNeg1.group, levelNeg1, [3.2, 0.75, 1.5], [-2.5, 0.55, 0.6], 'post-construction'); // Nadwozie auta
  addBox(levelNeg1.group, levelNeg1, [1.6, 0.45, 1.3], [-2.4, 1.1, 0.6], 'post-construction'); // Kabina auta
  addBox(levelNeg1.group, levelNeg1, [0.7, 1.1, 0.7], [-4.5, 0.65, -2.6], 'post-construction'); // Stacja parowa

  // Strefa 05: Concierge & Zarządzanie Personelem (biurko, szafa, strefa spotkań)
  addBox(levelNeg1.group, levelNeg1, [2.2, 0.75, 1.0], [3.0, 0.5, -1.2], 'bespoke-concierge'); // Biurko
  addBox(levelNeg1.group, levelNeg1, [0.6, 0.9, 0.6], [3.0, 0.55, -2.3], 'bespoke-concierge'); // Fotel
  addBox(levelNeg1.group, levelNeg1, [2.8, 1.8, 0.5], [3.0, 1.0, -3.4], 'bespoke-concierge'); // Regał / sejfy

  // =========================================================================
  // 2. PARTER (LEVEL 00): Salon, Basen, Jadalnia & Prywatny Catering
  // =========================================================================
  const level00 = createFloor(0);
  addBox(level00.group, level00, [13, 0.25, 9.5], [0, 0, 0]); // Płyta parteru + taras
  addBox(level00.group, level00, [12, 2.7, 0.22], [0, 1.45, -4.4]); // Ściana tylna
  addBox(level00.group, level00, [0.22, 2.7, 8.8], [-5.9, 1.45, 0]); // Ściana lewa
  addBox(level00.group, level00, [0.22, 2.7, 6.0], [0.8, 1.45, -1.3]); // Działowa salon/jadalnia

  // Basen przy tarasie
  addBox(level00.group, level00, [4.2, 0.12, 2.2], [-3.4, 0.18, 3.2]);

  // Strefa 01: Salon & Recepcja (sofy, stolik kawowy, biblioteka, schody)
  addBox(level00.group, level00, [2.8, 0.65, 1.0], [-2.8, 0.45, -1.8], 'private-estates'); // Sofa główna
  addBox(level00.group, level00, [1.0, 0.65, 2.2], [-4.5, 0.45, -0.2], 'private-estates'); // Sofa boczna
  addBox(level00.group, level00, [1.5, 0.35, 1.0], [-2.8, 0.3, -0.2], 'private-estates'); // Stolik kawowy
  addBox(level00.group, level00, [3.2, 2.2, 0.45], [-2.6, 1.25, -4.0], 'private-estates'); // Biblioteka

  // Schody na piętro
  for (let i = 0; i < 6; i++) {
    addBox(level00.group, level00, [1.4, 0.22, 0.42], [-0.2, 0.25 + i * 0.38, -1.4 - i * 0.42]);
  }

  // Strefa 03: Jadalnia & Prywatny Catering (długi stół bankietowy + wyspa szefa kuchni)
  addBox(level00.group, level00, [3.6, 0.78, 1.4], [3.5, 0.52, 0.4], 'private-catering'); // Stół bankietowy
  addBox(level00.group, level00, [2.6, 0.9, 0.9], [3.6, 0.58, -2.5], 'private-catering'); // Wyspa cateringowa
  addBox(level00.group, level00, [0.5, 2.2, 2.4], [5.8, 1.25, -2.2], 'private-catering'); // Winiarnia

  // =========================================================================
  // 3. PIĘTRO (LEVEL 01): Master Suite, Garderoba & Łazienka
  // =========================================================================
  const level01 = createFloor(3.2);
  addBox(level01.group, level01, [11.6, 0.22, 8.2], [0, 0, -0.5]); // Płyta piętra
  addBox(level01.group, level01, [11.6, 2.5, 0.22], [0, 1.35, -4.4]); // Ściana tylna
  addBox(level01.group, level01, [0.22, 2.5, 8.0], [-5.7, 1.35, -0.5]); // Ściana lewa
  addBox(level01.group, level01, [0.22, 2.5, 5.2], [0.2, 1.35, -1.8]); // Ściana działowa

  // Strefa 02: Master Suite & Garderoba (łóżko king-size, wyspa garderobiana, wanna)
  addBox(level01.group, level01, [2.4, 0.65, 2.6], [-3.2, 0.45, -1.8], 'luxury-hospitality'); // Łóżko king-size
  addBox(level01.group, level01, [1.8, 0.85, 1.1], [2.8, 0.55, -0.2], 'luxury-hospitality'); // Wyspa garderoby
  addBox(level01.group, level01, [3.6, 2.1, 0.55], [2.8, 1.15, -3.9], 'luxury-hospitality'); // Szafy walk-in
  addBox(level01.group, level01, [1.7, 0.6, 0.9], [4.2, 0.42, 1.8], 'luxury-hospitality'); // Wanna wolnostojąca

  // =========================================================================
  // 4. DACH (ROOF): Modernistyczny dach odlatujący w górę przy starcie scrolla
  // =========================================================================
  const roof = createFloor(6.0);
  addBox(roof.group, roof, [12.4, 0.35, 9.0], [0, 0, -0.5]); // Płyta dachowa z okapem
  addBox(roof.group, roof, [9.2, 0.45, 6.2], [0, 0.4, -0.5]); // Górny taras / świetlik

  const setActiveRoom = (roomId: EstateRoomId | null) => {
    (Object.keys(roomHighlights) as EstateRoomId[]).forEach((key) => {
      const isSelected = key === roomId;
      roomHighlights[key].lines.forEach((mat) => {
        mat.color.setHex(isSelected ? COLOR_LINE_ACTIVE : COLOR_LINE_MUTED);
      });
      roomHighlights[key].fills.forEach((mat) => {
        mat.color.setHex(isSelected ? COLOR_FILL_ACTIVE : COLOR_FILL_DARK);
      });
    });
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return {
    scene,
    camera,
    roof,
    level01,
    level00,
    levelNeg1,
    setActiveRoom,
    dispose,
  };
}
