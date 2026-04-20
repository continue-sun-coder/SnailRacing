import { _decorator, Component, Node } from "cc";
const { ccclass, property } = _decorator;

@ccclass("Player")
export class Player extends Component {
  // 先获取该节点的位置，再修改位置

  start() {}

  update(deltaTime: number) {
    const pos = this.node.getPosition();
    this.node.setPosition(pos.x, pos.y, pos.z - 1);
  }
}
