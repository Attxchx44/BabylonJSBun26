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
    { width: 25, height: 15 },
      scene,
  );
  var texture = new StandardMaterial("reflective", scene);
  texture.diffuseColor = new Color3(13, 99 / 234, 157 / 12);
  ground.material = texture;
  return ground;
}

function createTexturedBox(
  scene: Scene,
  name: string,
  x: number,
  y: number,
  textureName: string,
) {
  const box = MeshBuilder.CreateBox(name, { width: 1, height: 1 }, scene);
  box.position.x = x;
  box.position.y = y;
  box.position.z = 1;

  const texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture(`./assets/${textureName}.png`, scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box.material = texture;
  return box;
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
  const textureNames = ["stone", "coal", "diamond", "redstone", "stone"];
  const boxData = sceneData as SceneData & Record<string, unknown>;
  let boxNumber = 1;

  for (let row = 0; row < 5; row++) {
    for (let column = 0; column < 5; column++) {
      const textureName = textureNames[column]!;
      boxData[`box${boxNumber}`] = createTexturedBox(
        sceneData.scene,
        `box${boxNumber}`,
        -1 + column,
        0.5 + row,
        textureName,
      );
      boxNumber++;
    }
  }
  sceneData.light = createLight(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}