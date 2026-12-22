# 抖音兴趣卡小游戏制作手册

> 用 AI 助手做抖音兴趣卡小游戏的实战经验：做了 6 款，3 款已上线，3 款等提额。哪里做得不好、更新后怎样做好、代码怎么写，全写在这里。

全部公益免费，不收费。经验来自真实制作与审核过程，不含任何账号密码、邀请码。

## 我们的游戏（代号）

| 代号 | 名字 | 类型 | 状态 |
|---|---|---|---|
| 碎 | 《啪！碎个痛快》 | 点碎解压 | 已上线，V1.0.2 审核中 |
| 棋 | 《落子听风·五子棋》 | 人机五子棋 | 已上线 |
| 机 | 《雷霆战机·星穹突围》 | 拖动射击 | 已上线，新版待确认 |
| 屋 | 《云端叠叠屋》 | 叠房子 | 本地完成，等提额 |
| 玉 | 《樱桃小玉的日常》 | 角色互动 | 本地完成，等提额 |
| 职 | 《能考上职高吗？》 | 搞笑问答 | 本地完成，等提额 |

## 最重要的五条经验

1. **反馈比画面重要**：点下去那一瞬声音要脆、碎得炸裂；界面干净大方。
2. **监督验收**：做完必须截图看整卡/卡面/落地页，不好打回重改，验收通过才发布。
3. **火力不能碾压**：机从 ×100 改到封顶 ×2 + 多加成道具，怪物始终有威胁才好玩。
4. **封面发布前核对**：封面保存位置不对会导致发布页还是旧封面，发布后不能改。
5. **提额是硬限制**：账号项目数上限 2 提额到 5 预计 1-3 天，本地先做好排优先级。

## 文档

- [复盘：哪里做得不好](docs/retrospective.md)
- [更新后怎样做好](docs/how-to-improve.md)
- [代码怎么写](docs/code-guide.md)
- [音效与反馈](docs/audio-feedback.md)
- [刷怪与平衡](docs/spawning-balance.md)
- [审核与发布教训](docs/review-publish.md)
- [素材与许可证](docs/assets-licenses.md)

## 示例代码

- [examples/juice-feedback.ts](examples/juice-feedback.ts) — 同帧反馈叠加
- [examples/spawn-budget.ts](examples/spawn-budget.ts) — 生成预算+编队刷怪
- [examples/ttk-balance.ts](examples/ttk-balance.ts) — 按击杀时间算血量
- [examples/object-pool.ts](examples/object-pool.ts) — 对象池

## 许可证

MIT。素材请逐个核对许可证，见 docs/assets-licenses.md。
