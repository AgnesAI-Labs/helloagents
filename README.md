# HelloAGENTS 工作流技能包（AGH 社区插件）

本包把 HelloAGENTS 的技能层移植到 AGH：14 个按任务激活的质量技能、`qa-review` 质量闸门，以及一组命令式工作流入口技能。

## 包含内容

| 技能 | 作用 |
|------|------|
| `helloagents` | 路由与工作流阶段规则、项目知识库、状态协同 |
| `helloagents-meta` | 技能系统规范（frontmatter 字段与显隐规则） |
| `hello-ui` / `hello-api` / `hello-security` / `hello-test` | 界面、接口、安全、测试专项规范 |
| `hello-errors` / `hello-perf` / `hello-data` / `hello-arch` | 错误处理、性能、数据、架构专项规范 |
| `hello-debug` / `hello-subagent` / `hello-write` / `hello-reflect` | 调试、子代理协作、文档、经验沉淀 |
| `qa-review` | 统一质量审查与交付证据闭环 |
| `helloagents-ask` / `auto` / `plan` / `build` / `prd` / `loop` | 澄清、自动推进、规划、实现、PRD、长任务入口 |
| `helloagents-init` / `qa` / `test` / `commit` / `clean` / `help` | 项目初始化、质量闭环、测试、提交、清理、帮助 |

## 与源包的差异

源包除技能外还带一个 CLI，用来把规则、钩子和插件投影写进其他 AI CLI（Claude Code、Gemini CLI、Grok Build、Cursor、Codex CLI）。这套安装器只服务于那些宿主的文件布局，在 AGH 内没有对应物，因此本包只保留可移植的技能语料：技能正文按原样注册（去掉 YAML frontmatter），激活策略沿用源包——质量技能可按任务类型隐式激活，命令式技能为显式入口。

## 使用

安装后在会话中按任务阶段触发，例如质量闭环使用 `qa-review`，界面工作使用 `hello-ui`；命令式入口技能在正文中说明了触发方式与执行顺序。

## 许可

Apache-2.0，见 `LICENSE`。
