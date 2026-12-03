import { Vector3, Quaternion } from "@babylonjs/core";

import type { SceneData } from "./interfaces" ;

// rotate box
let boxAngle: number = 0.3;
let boxSpeed: number = 0.01;
let box2Angle: number = 0.3;
let box2Speed: number = 0.01;
let box3Angle: number = 0.3;
let box3Speed: number = 0.01;

// move light in ellipse and cycle luma
let lightAngle: number = 0;
let lightSpeed: number = 0.005;
const lightXpos: number = 1;
const lightZpos: number = 5;

// vertical oscilation of meshes
let verticalSpeed: number = 0.006;
let verticalAngle: number = 0;
let verticalRangeY: number = 0.3;
let boxPositionY: number = 4;
let box2PositionY: number = 1;
let spherePositionY: number = 1.5;
let sphere2PositionY: number = 4;

export function createRunScene(runScene: SceneData) {
  runScene.scene.onAfterRenderObservable.add(() => {
    // rotate box
    const axis: Vector3 = new Vector3(0, 0, 1).normalize();
    const quat: Quaternion = Quaternion.RotationAxis(
      axis,
      boxAngle * 2 * Math.PI
    );
    runScene.box.rotationQuaternion = quat;
    boxAngle += boxSpeed;
    boxAngle %= 1;

    // rotate box2
    const axis2: Vector3 = new Vector3(0, 0, 1).normalize();
    const quat2: Quaternion = Quaternion.RotationAxis(
      axis2,
      box2Angle * 2 * Math.PI
    );
    runScene.box2.rotationQuaternion = quat2;
    box2Angle += box2Speed;
    box2Angle %= 1;

    // rotate box3
    const axis3: Vector3 = new Vector3(0, 0, 1).normalize();
    const quat3: Quaternion = Quaternion.RotationAxis(
      axis3,
      box3Angle * 2 * Math.PI
    );
    runScene.box3.rotationQuaternion = quat3;
    box3Angle += box3Speed;
    box3Angle %= 1;

    // move light in ellipse  and cycle luma
    runScene.lightSpot.position = new Vector3(
      lightXpos + 8 * Math.sin(lightAngle * 2 * Math.PI),
      20,
      lightZpos + 10 * Math.cos(lightAngle * 2 * Math.PI)
    );
    runScene.lightSpot.intensity = 0.7 * Math.sin(lightAngle * 2 * Math.PI);
    lightAngle += lightSpeed;
    lightAngle %= 1;

    // vertical oscilation of meshes
    runScene.box.position.y =
      boxPositionY + verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.box2.position.y =
      box2PositionY + verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.box3.position.y =
      box2PositionY + verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.sphere.position.y =
      spherePositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.sphere2.position.y =
      sphere2PositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    runScene.sphere3.position.y =
      sphere2PositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    verticalAngle += verticalSpeed;
    verticalAngle %= 1;
  });
}