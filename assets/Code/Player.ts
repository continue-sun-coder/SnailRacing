import { _decorator, Component, Node, input, Input } from "cc";
const { ccclass, property } = _decorator;

@ccclass("Player")
export class Player extends Component {
  // 脚本中绑定节点/组件： @poperty(类型) 对象名：类型 = null
  @property(Node)
  // 绑定相机节点，让相机节点只跟随小车z轴移动
  C_Node: Node = null;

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
    const P_pos = this.node.getPosition();
    const C_pos = this.C_Node.getPosition();
    const Speed = deltaTime * this.Player_Speed;

    // 小车左右移动
    if (this.Player_Move.a && !this.Player_Move.d) {
      // 玩家只按下了'A'，向左移动
      P_pos.x = P_pos.x - Speed;
    } else if (this.Player_Move.d && !this.Player_Move.a) {
      P_pos.x = P_pos.x + Speed;
    }

    // 限制小车左右移动距离，防止穿越墙体
    // if (P_pos.x >= 42) {
    //   P_pos.x = 42;
    // } else if (P_pos.x <= -42) {
    //   P_pos.x = -42;
    // }
    P_pos.x = Math.max(Math.min(P_pos.x, 42), -42);

    // 小车直行
    this.node.setPosition(P_pos.x, P_pos.y, P_pos.z - Speed);
    // 相机直行
    this.C_Node.setPosition(C_pos.x, C_pos.y, C_pos.z - Speed);
  }
}
