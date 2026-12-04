import {
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Engine,
  Color3,
  Texture,
  StandardMaterial,
} from "@babylonjs/core";

import { type SceneData } from "../interfaces";

function createBox1(scene: Scene) {
  let box = MeshBuilder.CreateBox("box1", { size: 1 }, scene);
  box.position.y = 0.5;
  box.position.x = -2;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox2(scene: Scene) {
  let box = MeshBuilder.CreateBox("box2", { size: 1 }, scene);
  box.position.y = 1.5;
  box.position.x = -1;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox3(scene: Scene) {
  let box = MeshBuilder.CreateBox("box3", { size: 1 }, scene);
  box.position.y = 2.5
  box.position.x = 0;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox4(scene: Scene) {
  let box = MeshBuilder.CreateBox("box4", { size: 1 }, scene);
  box.position.y = 3.5;
  box.position.x = 1;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox5(scene: Scene) {
  let box = MeshBuilder.CreateBox("box5", { size: 1 }, scene);
  box.position.y = 4.5;
  box.position.x = 2;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox6(scene: Scene) {
  let box = MeshBuilder.CreateBox("box6", { size: 1 }, scene);
  box.position.y = 5.5;
  box.position.x = 3;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox7(scene: Scene) {
  let box = MeshBuilder.CreateBox("box7", { size: 1 }, scene);
  box.position.y = 6.5;
  box.position.x = 4;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox8(scene: Scene) {
  let box = MeshBuilder.CreateBox("box8", { size: 1 }, scene);
  box.position.y = 7.5;
  box.position.x = 5;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox9(scene: Scene) {
  let box = MeshBuilder.CreateBox("box9", { size: 1 }, scene);
  box.position.y = 8.5;
  box.position.x = 6;
  var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(1, 0, 0);
    box.material = texture;
  return box;
}

function createBox10(scene: Scene) {
  let box = MeshBuilder.CreateBox("box10", { size: 1 }, scene);
  box.position.y = 9.5;
  box.position.x = 7;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox11(scene: Scene) {
  let box = MeshBuilder.CreateBox("box11", { size: 1 }, scene);
  box.position.y = 9.5;
  box.position.x = 8;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox12(scene: Scene) {
  let box = MeshBuilder.CreateBox("box12", { size: 1 }, scene);
  box.position.y = 8.5;
  box.position.x = 8;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox13(scene: Scene) {
  let box = MeshBuilder.CreateBox("box13", { size: 1 }, scene);
  box.position.y = 8.5;
  box.position.x = 9;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox14(scene: Scene) {
  let box = MeshBuilder.CreateBox("box14", { size: 1 }, scene);
  box.position.y = 7.5;
  box.position.x = 9;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox15(scene: Scene) {
  let box = MeshBuilder.CreateBox("box15", { size: 1 }, scene);
  box.position.y = 6.5;
  box.position.x = 9;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox16(scene: Scene) {
  let box = MeshBuilder.CreateBox("box16", { size: 1 }, scene);
  box.position.y = 5.5;
  box.position.x = 9;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox17(scene: Scene) {
  let box = MeshBuilder.CreateBox("box17", { size: 1 }, scene);
  box.position.y = 10.5;
  box.position.x = 7;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox18(scene: Scene) {
  let box = MeshBuilder.CreateBox("box18", { size: 1 }, scene);
  box.position.y = 10.5;
  box.position.x = 6;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox19(scene: Scene) {
  let box = MeshBuilder.CreateBox("box19", { size: 1 }, scene);
  box.position.y = 11.5;
  box.position.x = 6;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox20(scene: Scene) {
  let box = MeshBuilder.CreateBox("box20", { size: 1 }, scene);
  box.position.y = 11.5;
  box.position.x = 5;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
  return box;
}
function createBox21(scene: Scene) {
  let box = MeshBuilder.CreateBox("box21", { size: 1 }, scene);
  box.position.y = 11.5;
  box.position.x = 4;
   var texture = new StandardMaterial("reflective", scene);
    texture.diffuseColor = new Color3(0, 150, 42);
    box.material = texture;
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
    { width: 25, height: 15 },
      scene,
  );
  var texture = new StandardMaterial("reflective", scene);
  texture.diffuseColor = new Color3(90, 255 / 255, 155 / 255);
  ground.material = texture;
  return ground;
}

function createPlane(scene: Scene) {
  let plane = MeshBuilder.CreatePlane(
    "plane",
    { width: 30, height: 30 },
    scene
  );
  plane.position.y = 0;
  plane.position.x = 0;
  plane.position.z = 4;
  
  var texture = new StandardMaterial("reflective", scene);
  texture.diffuseColor = new Color3(90, 255 / 255, 155 / 255);
  plane.material = texture;
  return plane;
}

function createArcRotateCamera(scene: Scene) {
  let camAlpha = -Math.PI / 2,
    camBeta = Math.PI / 2.5,
    camDist = 30,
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

  sceneData.box1 = createBox1(sceneData.scene);
  sceneData.box2 = createBox2(sceneData.scene);
  sceneData.box3 = createBox3(sceneData.scene);
  sceneData.box4 = createBox4(sceneData.scene);
  sceneData.box5 = createBox5(sceneData.scene);
  sceneData.box6 = createBox6(sceneData.scene);
  sceneData.box7 = createBox7(sceneData.scene);
  sceneData.box8 = createBox8(sceneData.scene);
  sceneData.box9 = createBox9(sceneData.scene);
  sceneData.box10 = createBox10(sceneData.scene);
  sceneData.box11 = createBox11(sceneData.scene);
  sceneData.box12 = createBox12(sceneData.scene);
  sceneData.box13 = createBox13(sceneData.scene);
  sceneData.box14 = createBox14(sceneData.scene);
  sceneData.box15 = createBox15(sceneData.scene);
  sceneData.box16 = createBox16(sceneData.scene);
  sceneData.box17 = createBox17(sceneData.scene);
  sceneData.box18 = createBox18(sceneData.scene);
  sceneData.box19 = createBox19(sceneData.scene);
  sceneData.box20 = createBox20(sceneData.scene);
  sceneData.box21 = createBox21(sceneData.scene);
  sceneData.plane = createPlane(sceneData.scene);
  sceneData.light = createLight(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  return sceneData;
}