import {
  Scene,
  Mesh,
  HemisphericLight,
  Camera,
  PhysicsAggregate,
  AnimationGroup,
  TransformNode,
} from "@babylonjs/core";

export interface SceneData {
      scene: Scene;
      light?: HemisphericLight;
      ground?: PhysicsAggregate;
      camera?: Camera;
      box2?: PhysicsAggregate;
      box3?: Mesh;
      box4?: Mesh;
      box5?: Mesh;
      farmer?: TransformNode;
      farmerIdleAnimation?: AnimationGroup;
      farmerWalkAnimation?: AnimationGroup;
}