import {
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Engine,
  StandardMaterial,
  Texture,
  Color3,
} from "@babylonjs/core";

import { type SceneData } from "../interfaces";


function createLight(scene: Scene) {
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;
  return light;
}


function createGround(scene: Scene) {
  let ground = MeshBuilder.CreateGround(
    "ground",
    { width: 6, height: 6 },
    scene,
  );
  return ground;
}

function createPlane(scene: Scene) {
  let plane = MeshBuilder.CreatePlane(
    "plane",
    { width: 1.5, height: 3 },
    scene,
  );
  plane.position.y = 0;
  plane.position.x = -1;
  plane.position.z = 2;
  return plane;
}

function createPlane2(scene: Scene) {
  let plane = MeshBuilder.CreatePlane(
    "plane",
    { width: 1.5, height: 3 },
    scene,
  );
  plane.position.y = 0;
  plane.position.x = 1;
  plane.position.z = 2;
  return plane;
}


function createArcRotateCamera(scene: Scene) {
  let camAlpha = -Math.PI / 2,
    camBeta = Math.PI / 2.5,
    camDist = 10,
    camTarget = new Vector3(0, 0, 0);
  let camera = new ArcRotateCamera(
    "camera1",
    camAlpha,
    camBeta,
    camDist,
    camTarget,
    scene,
  );
  camera.attachControl(true);
  return camera;
}

export default function createStartScene(engine: Engine) {
  let sceneData: SceneData = { scene: new Scene(engine) };

  sceneData.plane = createPlane(sceneData.scene);
  sceneData.plane2 = createPlane2(sceneData.scene);

  sceneData.light = createLight(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}