import { _decorator, Component, Node, input, Input } from "cc";
const { ccclass, property } = _decorator;

@ccclass("Player")
export class Player extends Component {
  @property // 可以使变量在编辑器界面编辑
  // 小车的速度
  Player_Speed: number = 50;
  // 小车是否左右移动
  Player_Move = { a: false, d: false };

  // 监听玩家在键盘上的操作
  protected onLoad(): void {
    input.on(Input.EventType.KEY_DOWN, this.Key_Down, this);
    input.on(Input.EventType.KEY_UP, this.Key_Up, this);
  }
  protected onDestroy(): void {
    input.off(Input.EventType.KEY_DOWN, this.Key_Down, this);
    input.off(Input.EventType.KEY_UP, this.Key_Up, this);
  }

  Key_Down(key) {
    if (key.keyCode == 65) {
      this.Player_Move.a = true;
    } else if (key.keyCode == 68) {
      this.Player_Move.d = true;
    }
  }

  Key_Up(key) {
    if (key.keyCode == 65) {
      this.Player_Move.a = false;
    } else if (key.keyCode == 68) {
      this.Player_Move.d = false;
    }
  }

  start() {}

  update(deltaTime: number) {
    // 先获取该节点的位置，再修改位置
    // 有时会出现帧率变低的问题，速度会下降，这时候要进行帧时间补偿
    // deltaTime: 每一帧间隔的时间
    const pos = this.node.getPosition();
    if (this.Player_Move.a && !this.Player_Move.d) {
      // 玩家只按下了'A'，向左移动
      pos.x = pos.x - deltaTime * this.Player_Speed;
    } else if (this.Player_Move.d && !this.Player_Move.a) {
      pos.x = pos.x + deltaTime * this.Player_Speed;
    }
    const z = pos.z - deltaTime * this.Player_Speed;
    this.node.setPosition(pos.x, pos.y, z);
  }
}
