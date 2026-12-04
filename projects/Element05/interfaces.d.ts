import {
  Scene,
  Mesh,
  HemisphericLight,
  Camera,
} from "@babylonjs/core";

import {
  AdvancedDynamicTexture,
  Button,
} from "@babylonjs/gui";

export interface SceneData {
      scene:     Scene;
      light?:    HemisphericLight;
      ground?:   Mesh;
      cylinder?: Mesh;
      sphere?:   Mesh;
      box?:      Mesh;
      box1?:     Mesh;
      box2?:     Mesh;
      box3?:     Mesh;
      box4?:     Mesh;
      box5?:     Mesh;
      box6?:     Mesh;
      box7?:     Mesh;
      box8?:     Mesh;
      box9?:     Mesh;
      box10?:    Mesh;
      box11?:    Mesh;
      box12?:    Mesh;
      box13?:    Mesh;
      box14?:    Mesh;
      box15?:    Mesh;
      box16?:    Mesh;
      box17?:    Mesh;
      box18?:    Mesh;
      box19?:    Mesh;
      box20?:    Mesh;
      box21?:    Mesh;
      box22?:    Mesh;
      box23?:    Mesh;
      box24?:    Mesh;
      box25?:    Mesh;
      torus?:    Mesh;
      tube?:     Mesh; 
      camera?:   Camera;
      plane?:     Mesh;
      plane2?:     Mesh;
      plane3?:     Mesh;
}

export interface GuiData {
      scene: Scene;
      advancedTexture?: AdvancedDynamicTexture;
      button1?: Button;
      button2?: Button;
      camera?: Camera;
}