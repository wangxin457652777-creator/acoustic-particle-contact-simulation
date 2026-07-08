# Acoustic Particle Contact Simulation

一个面向声学驻波分层与磁控取向研究的开源仿真工作台，同时提供可安装的 Codex skill 和无需后端的浏览器网站。

An open-source simulation workspace for acoustic standing-wave layering and magnetic alignment, including an installable Codex skill and a backend-free browser application.

## 功能 / Features

- 四组对照：空白、仅磁场、仅驻波、磁场 + 驻波
- 可配置腔室、粒子形状与尺寸、声学频率、声速和节点层宽
- 密度扫描、接触率、最近邻距离与统计比较
- 交互式 3D 预览、历史记录和论文图导出
- Prism/Origin 表格和 ParaView VTP 输出
- Four experimental groups, configurable geometry and physics, density sweeps, contact metrics, 3D review, and publication-ready exports

## 在线使用 / Live Demo

GitHub Pages 部署后可直接访问：

`https://wangxin457652777-creator.github.io/acoustic-particle-contact-simulation/`

也可以下载仓库后直接打开 `index.html`，或启动本地静态服务器：

```powershell
python -m http.server 8765
```

然后访问 `http://127.0.0.1:8765/`。

## 安装 Codex Skill

Windows PowerShell：

```powershell
powershell -ExecutionPolicy Bypass -File .\install_personal_skill.ps1
```

安装后重启 Codex。skill 源文件位于 `skill/acoustic-particle-contact-simulation/`。

## 项目结构

```text
.
├── index.html                         # GitHub Pages 网站入口
├── web-tool/                          # 独立浏览器仿真器与验证脚本
├── skill/acoustic-particle-contact-simulation/
│   ├── SKILL.md
│   ├── references/
│   ├── scripts/
│   └── evals/
└── install_personal_skill.ps1
```

## 验证

```powershell
python skill/acoustic-particle-contact-simulation/scripts/validate_skill_package.py `
  skill/acoustic-particle-contact-simulation

python skill/acoustic-particle-contact-simulation/scripts/check_viewer_contract.py `
  index.html

node web-tool/verify-viewer.js
```

## 研究用途说明

本项目用于科研建模、参数探索和结果可视化。模型输出应结合实验数据、边界条件和独立验证进行解释，不应被视为临床或工程安全结论。

## License

[MIT](LICENSE)
