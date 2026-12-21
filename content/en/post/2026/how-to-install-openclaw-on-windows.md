---
title: How to install OpenClaw on Windows (WSL2)
date: 2026-03-13 00:00:00+08:00
draft: true
tags:
- OpenClaw
- Windows
- Install
categories:
- Tech
series:
- Blog
description: A quick guide to installing and configuring OpenClaw on Windows.
featured: false
toc: true
summary: This guide will take you through a WSL2 environment to quickly install and configure OpenClaw and troubleshoot common proxy issues. Applies to WSL environments on Windows 11 and newer.
---
## 1. Environment preparation

[Official Document](https://docs.openclaw.ai/platforms/windows)

### Step A: Install WSL2 and basic dependencies
First install WSL2 in Windows. If it is not installed yet, in **Windows PowerShell (Admin)** execute:

```powershell
wsl --install
```

OpenClaw relies on the Node.js environment to run. After entering the Ubuntu terminal, it is recommended to update the environment and install Node.js:

**Execute in Ubuntu Terminal:**

```bash
sudo apt update && sudo apt upgrade -y
# Installing Node.js with nvm is recommended
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install --lts
```

### Step B: Network settings (critical)
**Note:** Mirrored Mode only supports **Windows 11 (22H2 and above)** and the WSL version must be greater than or equal to 2.0.0.

#### Solution 1: Mirror network mode (recommended, Win11 only)
In order to allow OpenClaw to smoothly access the model API, it is recommended to enable WSL's **mirror network mode**:
1. Search and open the **"WSL"** application settings in the Windows Start menu.
2. Check the following options:
   - **Networking Mode**: Select **Mirrored**.
   - **Auto Proxy**: Check **On**.
   - **DNS Proxy**: Check **On**.

Finally, execute `wsl --shutdown` in Windows PowerShell to restart WSL for the configuration to take effect.

## 2. Download and install OpenClaw

### Priority recommendation: one-click script installation
If you have already configured the network environment, you can usually use the official script directly.

**Execute in Ubuntu Terminal:**

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

### Alternative: Solve extremely slow or failed installation
If the `curl` download script is extremely slow, or the script runs and gets stuck at the `npm install` stage, you can try to install it manually:

1. **Configure domestic mirror source**:

   ```bash
   npm config set registry https://registry.npmmirror.com
   ```

2. **Install globally through npm/pnpm**:

   ```bash
   npm install -g openclaw@latest
   ```

3. **Git installation (for developers)**:
   Directly `git clone` the official repository and run `pnpm run build`.

## 3. Verify installation (launch Dashboard)

After the installation is complete, it is recommended not to configure communication tools first, but to directly start Dashboard to verify whether the core services are normal:

**Execute in Ubuntu Terminal:**

```bash
openclaw dashboard
```

After execution, an intranet URL with a verification token (such as `http://127.0.0.1:18789/...`) will be returned. Open this address in the browser. If you can see the management interface normally, the basic installation is successful.

## 4. Configure OpenClaw (Onboard)

After verifying that the basic functions are normal, you can run the configuration guide to access the model API and communication tools:

**Execute in Ubuntu Terminal:**

```bash
openclaw onboard
```

### Configuration suggestions
- **Scene matching**: It is recommended that the communication tool and the large model be in the same network scenario (for example: overseas large models are equipped with Discord/Lark; mainland models are equipped with Feishu).
- **Overseas tool optimization**: If you use Discord, Telegram and other tools, be sure to turn on **TUN mode** in the proxy tool to ensure real-time communication.
- **Model Selection**: Refer to [Model Rating Website](https://artificialanalysis.ai/leaderboards/models) to select a suitable model.
