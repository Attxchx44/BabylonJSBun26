//import "@babylonjs/core/Debug/debugLayer";
//import "@babylonjs/inspector";
import { getHavok } from "./havok";
import {
  Scene,
  ArcRotateCamera,
  AssetsManager,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Engine,
  HavokPlugin,
  PhysicsAggregate,
  PhysicsShapeType,
  Color3,
  StandardMaterial,
  Texture,
  MeshAssetTask,
  TransformNode,
} from "@babylonjs/core";
import type { SceneData } from "./interfaces";

function createLight(scene: Scene) {
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;
  return light;
}

function createGround(scene: Scene) {
  const ground = MeshBuilder.CreateGround(
    "ground",
    { width: 16, height: 16 },
    scene,
  );
  const texture = new StandardMaterial("reflective", scene);
  texture.diffuseColor = new Color3(0, 280 / 14, 2 / 17);
  ground.material = texture;

  // Create a static box shape.
  let groundAggregate = new PhysicsAggregate(
    ground,
    PhysicsShapeType.BOX,
    { mass: 0 },
    scene,
  );
  return groundAggregate;
}

function createArcRotateCamera(scene: Scene) {
  let camAlpha = -Math.PI / 2,
    camBeta = Math.PI / 2.5,
    camDist = 20,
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

function createBox2(scene: Scene) {
  let box = MeshBuilder.CreateBox("box", { width: 1, height: 1 }, scene);
  box.position.x = -0.7;
  box.position.y = 5;
  box.position.z = 1;

  var texture = new StandardMaterial("reflective", scene);
  texture.diffuseTexture = new Texture(
    "./assets/nature/glTF/Bark_NormalTree.png",
    scene,
  );
  texture.diffuseColor = new Color3(1, 1, 1);
  box.material = texture;
  let box2Aggregate = new PhysicsAggregate(
    box,
    PhysicsShapeType.BOX,
    { mass: 0.2, restitution: 0.1, friction: 0.4 },
    scene,
  );
  box2Aggregate.body.setCollisionCallbackEnabled(true);
  return box2Aggregate;
}

function createBox3(scene: Scene) {
  let box = MeshBuilder.CreateBox("box3", { width: 0.8, height: 6 }, scene);
  box.position.x = 4.5;
  box.position.y = 0;
  box.position.z = 6;;

  var texture = new StandardMaterial("reflective", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box.material = texture;
  return box;
}

function createBox4(scene: Scene) {
  let box = MeshBuilder.CreateBox("box4", { width: 0.8, height: 6 }, scene);
  box.position.x = -4.5;
  box.position.y = 0;
  box.position.z = 6;;

  var texture = new StandardMaterial("reflective", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box.material = texture;
  return box;
}

function createBox5(scene: Scene) {
  let box = MeshBuilder.CreateBox("box5", { width: 10, height: 1.25 }, scene);
  box.position.x = 0;
  box.position.y = 3.5;
  box.position.z = 6;;

  var texture = new StandardMaterial("reflective", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box.material = texture;
  return box;
}


function addAssets(scene: Scene, sceneData: SceneData) {
  const assetsManager = new AssetsManager(scene);
  const farmer: MeshAssetTask = assetsManager.addMeshTask(
    "farmer task",
    "",
    "./assets/men/",
    "Farmer.gltf",
  );
  farmer.onSuccess = function (task) {
    const root = task.loadedMeshes[0];
    const farmerPivot = new TransformNode("farmer-pivot", scene);
    root!.parent = farmerPivot;
    sceneData.farmer = farmerPivot;
    sceneData.farmerIdleAnimation = task.loadedAnimationGroups.find(
      (animationGroup) => animationGroup.name === "Idle",
    );
    sceneData.farmerWalkAnimation = task.loadedAnimationGroups.find(
      (animationGroup) => animationGroup.name === "Walk",
    );
    sceneData.farmerIdleAnimation?.start(true);
  };

  assetsManager.onTaskErrorObservable.add(function (task) {
    console.log(
      "task failed",
      task.errorObject.message,
      task.errorObject.exception,
    );
  });
  return assetsManager;
}


export default async function createStartScene(engine: Engine) {
  const sceneData: SceneData = { scene: new Scene(engine) };

  const hk = await getHavok();
  sceneData.scene.enablePhysics(
    new Vector3(0, -9.81, 0),
    new HavokPlugin(true, hk),
  );

  //sceneData.scene.debugLayer.show();

  sceneData.light = createLight(sceneData.scene);
  sceneData.ground = createGround(sceneData.scene);
  sceneData.camera = createArcRotateCamera(sceneData.scene);
  sceneData.box2 = createBox2(sceneData.scene);
  sceneData.box3 = createBox3(sceneData.scene);
  sceneData.box4 = createBox4(sceneData.scene);
  sceneData.box5 = createBox5(sceneData.scene);
  const assetsManager = addAssets(sceneData.scene, sceneData);
  assetsManager.load();
  return sceneData;
}