---
id: "mcp-firewall"
title: "MCP Firewall"
href: "https://github.com/atullchaurasia/mcp-firewall"
dates: "Nov 2026 - Present"
active: true
order: 1
status: "In development"
category: "AI & research"
description: "A proxy between an AI agent and its MCP servers that tracks untrusted data and allows, asks about or blocks every tool call."
technologies:
  - "Python"
  - "MCP"
links:
  - label: "Source"
    url: "https://github.com/atullchaurasia/mcp-firewall"
    icon: "github"
---

## Overview

MCP Firewall defends AI agents against prompt injection. To the agent it looks like one ordinary MCP server. Behind it, it connects to the real servers and checks every tool call on the way through. It is in early development.

## The problem

An agent that reads emails, web pages or tickets also reads whatever an attacker put in them. Hidden instructions can leak private data or trigger actions nobody asked for. Strong defenses exist, but many need changes to the agent or the model.

## How it works

- **Labels** each tool by risk: untrusted output, private output, or an action that can't be undone.
- **Tracks** where data came from as it enters the agent's context.
- **Decides** on every call: allow it, ask a person, or block it.
- **Scans and pins** tool descriptions, so a server can't quietly change a tool after you approved it.
- **Logs** each decision for audit.

## The question behind it

This is also my M.Tech thesis work: how much of that protection can a drop-in proxy provide without touching the agent or the model?
