import {
  Scene,
  Mesh,
  HemisphericLight,
  PointLight,
  SpotLight,
  DirectionalLight,
  Camera,
  ShadowGenerator,
} from "@babylonjs/core";

import {
  AdvancedDynamicTexture,
  Button,
} from "@babylonjs/gui";

export interface SceneData {
  scene: Scene;
  box?: Mesh;
  cylinder?: Mesh;
  sphere?: Mesh;
  torus?: Mesh;
  tube?: Mesh;
  light?: HemisphericLight;
  lightBulb?: PointLight;
  lightDirectional?: DirectionalLight;
  lightSpot?: SpotLight;
  lightHemispheric?: HemisphericLight;
  ground?: Mesh;
  camera?: Camera;
  shadowGenerator?: ShadowGenerator;
}

export interface GuiData {
      scene: Scene;
      advancedTexture?: AdvancedDynamicTexture;
      button1?: Button;
      button2?: Button;
      button3?: Button;
      button4?: Button;
      button5?: Button;
      camera?: Camera;
}