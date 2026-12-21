---
title: 'LifeWeekly #18 — Weekly report for the 31st week of 2025'
date: 2025-08-02 16:28:39+08:00
draft: false
categories:
- Weekly
series:
- Weekly Report
series_order: 18
tags:
- weekly
summary: The 31st weekly report in 2025 (the 18th issue in total), recording this week’s experiences and thoughts
---
---

## 💡 Understand

The meaning of register is a classmate who graduated from the School of Computer Science. This word often appears in professional courses, but I have never understood what it is specifically and what it can be used for.

The only thing that is known is that it is an essential part of the CPU. I started watching the classic CSAPP course this week, and suddenly I understood it.

The course starts with the history of Intel's development and has now developed to the 15th generation of CPUs. I also upgraded my own computer from the 8th generation to the 13th generation, and the performance improvement was obvious, which further piqued my interest. I have searched for many concepts when purchasing a CPU before, such as AMD's large L3 cache. I took this opportunity to finally understand the specific implementation of cache.

Then let’s talk about the instruction set architecture:

- **Intel Series**:
  - `x86`: generally refers to Intel architecture
  - `IA32`: 32-bit version
  - `Itanium`: failed architecture (deactivated)
  - `x86-64`: the current mainstream 64-bit architecture

- **ARM**:
  The architecture used by almost all mobile phones has low power consumption and high efficiency.
  Apple's current M-series chips use the ARM architecture, while previous Intel chips used the x86-64 architecture.
- **RISC-V**:
  An emerging open source instruction set architecture suitable for education, research, and experimentation.

A register is just a general name (registers) that stores a memory address, similar to a pointer in C language. There are multiple registers in the CPU with different names and functions.

For example:

The original meaning of register `%rax` is Accumulator; the English source of register `%rbx` is Base (base address register) and can be used freely.

So what is the specific function of the register? Combined with the instructions to understand:

Assume that the address stored in the `%rbx` register is `0x1000`, and the corresponding data in the memory is: "Memory\[0x1000] = 42". When the following instruction is executed, the data stored in the address in `%rbx` is copied to `%rax`, then the value of `%rax` becomes 42:

```Assembly
movq (%rbx), %rax   →  rax = 42
```

The analogy to C language is more intuitive:

```C
int rbx = 42;
rax = rbx;
return rax;
```

In this way, it is easy to understand the compilation process of C language source code:

C (source code) → assembler (text) → relocatable object program (binary `.o` file) → finally generate an executable file through the linker (linker).

At this point, I finally understand the meaning and function of the register.

## 🎧 Heard

[E195 Dialogue with the Half-Buddha Immortal: Nothing is difficult in the world, as long as you are willing to give up (Earth online🎮Atypical customs clearance secrets)](https://www.xiaoyuzhoufm.com/episode/687085cb93fd2d72b8a01875)

If you give up because you can't do it, it's not because you don't work hard, but because your efforts are meaningless.

## 🧠Thinking

Observe a person not by what he says, but by what he does. In the past, Banfo was updated very frequently on station B, indicating that he was at least once a volume king. Now that you may have freedom of wealth, you can relax and talk about your views on life. Of course, there is no need to take it too seriously. What he provides is a way of relief, which may allow those who are trapped in anxiety and self-doubt to take a breather and give themselves more possibilities.
