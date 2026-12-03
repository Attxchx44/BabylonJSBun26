import type { SceneData } from "./interfaces";

import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  Color3,
  HemisphericLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  MeshBuilder,
  Mesh,
  PBRMaterial,
  RectAreaLight,
  StandardMaterial,
  ShadowGenerator,
  TransformNode
} from "@babylonjs/core";

function createBox(scene: Scene) {
  let box = MeshBuilder.CreateBox("box", { size: 1 }, scene);
  box.position.y = 0.3;
  box.position.y = 0.501
  return box;

}
function createBox2(scene: Scene) {
  let box = MeshBuilder.CreateBox("box2", { size: 1 }, scene);
  box.position.y = 10.501;
  box.position.y = 10.501
  box.position.x = 2.5;
  return box;
}

function createHemisphericLight(scene: Scene) {
  const light: HemisphericLight = new HemisphericLight(
    "light",
    new Vector3(0, 1, 0),
    scene,
  );
  light.intensity = 0.3;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  light.groundColor = new Color3(0, 1, 0);
  return light;
}

function createDirectionalLight(scene: Scene) {
  const light = new DirectionalLight("light", new Vector3(0.5, -0.5, 0.2), scene);
  light.position = new Vector3(20, 40, 10);
  light.intensity = 0.7;
  light.diffuse = new Color3(0.6, 0, 0);
  light.specular = new Color3(0, 0.7, 0.3);
  return light;
}

function createPointLight(scene: Scene ){
    const light = new PointLight("light", new Vector3(-2.5, 0.2, 0.5),scene);
    light.intensity = 0.5;
    light.diffuse = new Color3(0.5, 1, 1);
    light.specular = new Color3(0.8, 1, 1);
    return light;
}

function createSpotLight(scene: Scene ){
    const light = new SpotLight("light", new Vector3(2, 1, -3), 
        new Vector3(0, -2, 3), Math.PI / 3, 20, scene);
    light.intensity = 1.0;
    light.diffuse = new Color3(1, 0, 0);
    light.specular = new Color3(0, 1, 0);
    return light;
}


function createShadows(light: DirectionalLight, sphere: Mesh, sphere2: Mesh, sphere3: Mesh, box: Mesh, box2: Mesh, box3: Mesh){
    const shadower = new ShadowGenerator(1024, light);
    const sm : any = shadower.getShadowMap();
    sm.renderList.push(sphere, sphere2, sphere3, box, box2, box3);

    shadower.setDarkness(0.2);
    shadower.useBlurExponentialShadowMap = true;
    shadower.blurScale = 4;
    shadower.blurBoxOffset = 1;
    shadower.useKernelBlur = true;
    shadower.blurKernel = 64;
    shadower.bias = 0;
    return shadower;
}

function createSphere(scene: Scene) {
  let sphere = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: 2, segments: 32 },
    scene,
  );
  sphere.position.y = 1.5;

  const sphereMat = new PBRMaterial("sphereMat", scene);
  sphereMat.metallic = 0.0;
  sphereMat.roughness = 0.2;
  sphereMat.albedoColor = Color3.White();

  sphere.material = sphereMat;
  return sphere;
}

function createSphere2(scene: Scene) {
  let sphere = MeshBuilder.CreateSphere(
    "sphere2",
    { diameter: 2, segments: 32 },
    scene,
  );
  sphere.position.y = 1.5;
  sphere.position.x = 2.5;

  const sphereMat = new PBRMaterial("sphereMat", scene);
  sphereMat.metallic = 0.0;
  sphereMat.roughness = 0.2;
  sphereMat.albedoColor = Color3.White();

  sphere.material = sphereMat;
  return sphere;
}

function createGround(scene: Scene){
    let ground = MeshBuilder.CreateGround("ground", { width: 12, height: 6 }, scene);
    const groundMaterial = new PBRMaterial("groundMaterial", scene);
    groundMaterial.backFaceCulling = false;
    groundMaterial.roughness = 0.8;
    ground.material = groundMaterial;
    ground.receiveShadows = true;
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
  let scene = new Scene(engine);
  let box = createBox(scene);
  let box2 = createBox2(scene);
  let box3 = box2.clone("box3");
  box3.position.x = -2.5;
  let lightBulb = createPointLight(scene);
  let lightDirectional = createDirectionalLight(scene);
  let lightSpot = createSpotLight(scene);
  let lightHemispheric = createHemisphericLight(scene);
  let sphere = createSphere(scene);
  let sphere2 = createSphere2(scene);
  let sphere3 = sphere2.clone("sphere3");
  sphere3.position.x = -2.5;
  let ground = createGround(scene);
  let camera = createArcRotateCamera(scene);
  let shadowGenerator = createShadows(lightDirectional, sphere, sphere2, sphere3, box, box2, box3);

   let that: SceneData = {
    scene,
    box,
    box2,
    box3,
    lightBulb,
    lightDirectional,
    lightSpot,
    lightHemispheric,
    sphere,
    sphere2,
    sphere3,
    ground,
    camera,
    shadowGenerator,
  };
  return that;
}