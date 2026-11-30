import {
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Mesh,
  Engine,
  Texture,
  StandardMaterial,
  Color3,
} from "@babylonjs/core";

import { type SceneData } from "../interfaces";

function createBox(scene: Scene) {
  let box = MeshBuilder.CreateBox("box", { size: 1 }, scene);
  box.position.y = 2;
  box.position.y = 2;

var texture = new StandardMaterial("reflective", scene);
texture.ambientTexture = new Texture("./assets/roof.jpg", scene);
  texture.diffuseColor = new Color3(200, 75, 25);
  box.material = texture;

  return box;
}

function createBox2(scene: Scene) {
  let box = MeshBuilder.CreateBox("box", { size: 1 }, scene);
  box.position.y = 4;
  box.position.y = 4;
  return box;
}

function createLight(scene: Scene) {
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;
  return light;
}



function createGround(scene: Scene) {
  let ground = MeshBuilder.CreateGround(
    "ground",
    { width: 10, height: 12 },
    scene,
  );
  return ground;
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
  let box = createBox(sceneData.scene);
  let box2 = createBox2(sceneData.scene);


  
  sceneData.light = createLight(sceneData.scene);


  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}