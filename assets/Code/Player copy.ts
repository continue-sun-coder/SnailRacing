import {
  _decorator,
  Component,
  Node,
  input,
  Input,
  Collider,
  Label,
  director,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("Player")
export class Player extends Component {
  // 控制文本组件，修改提示框的内容
  @property(Label)
  Tips_Label = null;
  // 导入提示框的父节点
  @property(Node)
  Tips_Node: Node = null;

  // 导入赛车自身节点
  // @property(Node)
  // Player_Node: Node = null;
  // 绑定时直接获取目标下的碰撞组件，而不需要控制节点，可以这么写，否则还是按上面的写法
  @property(Collider)
  Player_Collider: Collider = null;

  // 脚本中绑定节点/组件： @poperty(类型) 对象名：类型 = null
  @property(Node)
  // 绑定相机节点，让相机节点只跟随小车z轴移动
  C_Node: Node = null;

  @property // 可以使变量在编辑器界面编辑
  // 小车的速度
  Player_Speed: number = 50;
  // 小车是否左右移动
  Player_Move = { a: false, d: false };
  // Player_Collider: Collider = null; // 小车的碰撞组件

  Move: boolean = true; //小车移动开关

  protected onLoad(): void {
    // 监听玩家在键盘上的操作
    input.on(Input.EventType.KEY_DOWN, this.Key_Down, this);
    input.on(Input.EventType.KEY_UP, this.Key_Up, this);
    // 监听碰撞
    // this.Player_Collider = this.Player_Collider.getComponent(Collider);
    this.Player_Collider.on("onTriggerEnter", this.Start_Collider, this);
  }
  protected onDestroy(): void {
    input.off(Input.EventType.KEY_DOWN, this.Key_Down, this);
    input.off(Input.EventType.KEY_UP, this.Key_Up, this);
    this.Player_Collider.off("onTriggerEnter", this.Start_Collider, this);
  }

  // 小车左右移动回调函数 1
  Key_Down(key) {
    if (key.keyCode == 65) {
      this.Player_Move.a = true;
    } else if (key.keyCode == 68) {
      this.Player_Move.d = true;
    }
  }
  //小车左右移动的回调函数 2
  Key_Up(key) {
    if (key.keyCode == 65) {
      this.Player_Move.a = false;
    } else if (key.keyCode == 68) {
      this.Player_Move.d = false;
    }
  }

  // 开始碰撞的回调函数
  // C为默认参数，是碰撞相关信息
  Start_Collider(C) {
    this.Tips_Node.active = true; // 节点显示
    this.Move = false;
    const hitName = C.otherCollider.node.name;
    if (hitName === "Win") {
      this.Tips_Label.string = "成功！";
    } else {
      this.Tips_Label.string = "失败啦~";
    }
  }

  // 重新开始按钮的执行函数
  New_Game() {
    // 通过加载场景/切换场景实现
    director.loadScene("C1");
  }
  start() {}

  update(deltaTime: number) {
    // 如果碰撞，游戏结束，以下都不执行
    if (!this.Move) {
      return;
    }
    // 先获取该节点的位置，再修改位置
    // 有时会出现帧率变低的问题，速度会下降，这时候要进行帧时间补偿
    // deltaTime: 每一帧间隔的时间
    const P_pos = this.node.getPosition();
    // if (P_pos.z <= -740) {
    //   this.Move = false;
    //   console.log("成功");
    //   return;
    // }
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
